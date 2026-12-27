#!/usr/bin/env python3
"""Offline GLB 2 cast preflight. One BIN, dense accessors, triangle meshes,
rigid or skinned TRS animation. Intentionally narrower than a glTF validator.
Endpoint matches check poses only, not velocities or the artistic seam.
"""
import argparse
import hashlib
import json
import math
from pathlib import Path
import struct
import sys


def check(ok, msg):
    if not ok:
        raise ValueError(msg)


def ref(items, key, kind):
    check(type(key) is int and 0 <= key < len(items), f"bad {kind} reference {key!r}")
    return items[key]


def inspect(path):
    raw = path.read_bytes()
    magic, ver, total, size, tag = struct.unpack_from("<4sIII4s", raw)
    check((magic, ver, total, tag) == (b"glTF", 2, len(raw), b"JSON") and size % 4 == 0,
          "bad GLB header, size or JSON chunk")
    g = json.loads(raw[20:20 + size].decode("utf8"))
    n, tag = struct.unpack_from("<I4s", raw, 20 + size)
    data = memoryview(raw)[28 + size:]
    check(tag == b"BIN\0" and len(data) == n and n % 4 == 0, "expected one complete BIN chunk")
    check(g["asset"]["version"] == "2.0" and not g.get("extensionsRequired"), "unsupported version or extension")
    buf, = g["buffers"]
    check("uri" not in buf and 0 <= n - buf["byteLength"] <= 3, "expected one embedded buffer")
    views, nodes = g["bufferViews"], g["nodes"]
    meshes, skins, materials = g["meshes"], g.get("skins", []), g.get("materials", [])
    for v in views:
        off, length = v.get("byteOffset", 0), v["byteLength"]
        check(v["buffer"] == 0 and off >= 0 and length > 0 and off + length <= buf["byteLength"],
              "bufferView outside BIN")
    for im in g.get("images", []):
        check("uri" not in im, "external images are not supported")
        ref(views, im["bufferView"], "image bufferView")
    textures = g.get("textures", [])
    for tex in textures:
        ref(g.get("images", []), tex["source"], "image")
        if "sampler" in tex:
            ref(g.get("samplers", []), tex["sampler"], "sampler")
    for mat in materials:
        for props in [mat, mat.get("pbrMetallicRoughness", {})]:
            for key, value in props.items():
                if key.endswith("Texture"):
                    ref(textures, value["index"], "texture")

    readers = []
    for a in g["accessors"]:
        check("sparse" not in a, "sparse accessors are not supported")
        v = ref(views, a["bufferView"], "accessor bufferView")
        dim = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4, "MAT4": 16}[a["type"]]
        fmt = {5120: "b", 5121: "B", 5122: "h", 5123: "H", 5125: "I", 5126: "f"}[a["componentType"]]
        unpack = struct.Struct(f"<{dim}{fmt}")
        off, count = a.get("byteOffset", 0), a["count"]
        step = v.get("byteStride", unpack.size)
        check(step >= unpack.size and count > 0 and off >= 0 and
              off + step * (count - 1) + unpack.size <= v["byteLength"], "invalid accessor bounds")
        readers.append((unpack, v.get("byteOffset", 0) + off, step, count))

    def values(idx):
        unpack, off, step, count = ref(readers, idx, "accessor")
        for pos in range(off, off + step * count, step):
            row = unpack.unpack_from(data, pos)
            check(all(map(math.isfinite, row)), "non-finite sample")
            yield row

    def acc(idx):
        return ref(g["accessors"], idx, "accessor")

    tri = []
    for m in meshes:
        total = 0
        for p in m["primitives"]:
            check(p.get("mode", 4) == 4 and not p.get("targets"), "expected triangles without morphs")
            if "material" in p:
                ref(materials, p["material"], "material")
            attrs = p["attributes"]
            count = acc(attrs["POSITION"])["count"]
            check(all(acc(k)["count"] == count for k in attrs.values()), "attribute counts disagree")
            size = count
            if "indices" in p:
                idx = p["indices"]
                check(acc(idx)["type"] == "SCALAR" and acc(idx)["componentType"] in (5121, 5123, 5125),
                      "bad triangle indices")
                size = acc(idx)["count"]
                check(all(i < count for i, in values(idx)), "vertex index out of bounds")
            check(size % 3 == 0, "incomplete triangle")
            total += size // 3
        tri.append(total)

    for skin in skins:
        for j in skin["joints"]:
            ref(nodes, j, "joint")
        if "skeleton" in skin:
            ref(nodes, skin["skeleton"], "skeleton")
        if "inverseBindMatrices" in skin:
            a = acc(skin["inverseBindMatrices"])
            check(a["type"] == "MAT4" and a["count"] >= len(skin["joints"]), "missing bind matrices")
    parents = set()
    for node in nodes:
        if "mesh" in node:
            ref(meshes, node["mesh"], "mesh")
        if "skin" in node:
            skin = ref(skins, node["skin"], "skin")
            for p in meshes[node["mesh"]]["primitives"]:
                idx = p["attributes"]["JOINTS_0"]
                check(all(0 <= min(row) <= max(row) < len(skin["joints"]) for row in values(idx)),
                      "bad skin joint indices")
        for c in node.get("children", []):
            ref(nodes, c, "child")
            check(c not in parents, "repeated child node")
            parents.add(c)

    def walk(roots):
        stack, visited = list(roots), set()
        while stack:
            idx = stack.pop()
            node = ref(nodes, idx, "node")
            check(idx not in visited, "repeated root or cyclic graph")
            visited.add(idx)
            stack.extend(node.get("children", []))
        return visited

    check(len(walk(set(range(len(nodes))) - parents)) == len(nodes), "cyclic graph")
    for scene in g["scenes"]:
        check(not parents.intersection(scene["nodes"]), "bad scene roots")
        walk(scene["nodes"])
    active = walk(ref(g["scenes"], g.get("scene", 0), "scene")["nodes"])
    shown = sum(tri[nodes[i]["mesh"]] for i in active if "mesh" in nodes[i])

    clips = []
    for anim in g.get("animations", []):
        targets, nonmatching, end = set(), 0, 0
        for c in anim["channels"]:
            t = c["target"]
            target = (t["node"], t["path"])
            ref(nodes, target[0], "animation node")
            check(target not in targets, "duplicate animation channel")
            targets.add(target)
            rotation = target[1] == "rotation"
            check(rotation or target[1] in ("translation", "scale"), "expected a TRS channel")
            s = ref(anim["samplers"], c["sampler"], "animation sampler")
            check(s.get("interpolation", "LINEAR") in ("STEP", "LINEAR"), "expected step or linear keys")
            times = [x for x, in values(s["input"])]
            check(times[0] >= 0 and all(x < y for x, y in zip(times, times[1:])), "invalid key times")
            end = max(end, times[-1])
            poses = list(values(s["output"]))
            check(len(poses) == len(times) and len(poses[0]) == (4 if rotation else 3), "invalid pose count or width")
            if rotation:
                check(all(abs(math.hypot(*q) - 1) < 1e-3 for q in poses), "non-unit rotation")
            a, b = poses[0], poses[-1]
            delta = math.dist(a, b)
            if rotation:
                delta = min(delta, math.dist(a, [-x for x in b]))  # q and -q encode the same rotation
            nonmatching += int(delta > 1e-4)
        check(targets, "empty animation")
        clips.append(dict(name=anim.get("name", ""), seconds=round(end, 4), channels=len(targets),
                          unmatched_endpoints=nonmatching))
    return dict(file=path.name, bytes=len(raw), sha256=hashlib.sha256(raw).hexdigest(), nodes=len(nodes),
                triangles=shown, joints=len({j for skin in skins for j in skin["joints"]}), clips=clips)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("models", nargs="+", type=Path)
    cli.add_argument("--json", action="store_true")
    args = cli.parse_args()
    results = []
    for path in args.models:
        try:
            r = inspect(path)
        except (OSError, ValueError, KeyError, TypeError, IndexError, AttributeError, struct.error) as e:
            r = dict(file=path.name, error=str(e))
        results.append(r)
        if args.json:
            continue
        if "error" in r:
            print(path.name, "FAIL", r["error"], file=sys.stderr)
            continue
        print("{file}  {bytes} bytes  {triangles} triangles  {nodes} nodes  {joints} joints".format(**r))
        print("  SHA256", r["sha256"])
        for clip in r["clips"]:
            print("  {name}  {seconds}s  {channels} channels  {unmatched_endpoints} differing endpoints".format(**clip))
    if args.json:
        print(json.dumps(results, indent=2))
    return int(any("error" in r for r in results))


if __name__ == "__main__":
    sys.exit(main())
