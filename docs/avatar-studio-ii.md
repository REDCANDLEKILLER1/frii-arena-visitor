# Passenger appearance v2 · integration notes

27 December 2026. Offline editor review against the existing game baseline cc14261a5961e640aab2a848047f3a6df53503ae. No integration or changes to the game entry point are included. Keep the earlier editor for exact v1 visuals. The owner holds the two builds separately.

## Compatibility

The JSON schema stays `frii.meridian.avatar`. Version 2 retains all 22 earlier choices and adds four fields. The importer upgrades v1 in memory. Keep the old file or local shelf intact and save a new copy after preview. Earlier readers may reject v2.

| Trait | Range | Value for v1 imports |
| --- | --- | --- |
| origin | coast, delta, dawn or atlas | atlas |
| jaw | 0 to 1 | 0.5 |
| cheek | 0 to 1 | 0.5 |
| maturity | 0 to 1 | 0.25 |

Origin refers to a blend of facial geometry, independent of colour and clothing. Both frames support all grooming and outfits. The legacy bun and braids options render a ponytail and a single braid. The visible change comes from the underlying head, body proportions, texture maps and hair geometry. Matching trait values will look different across editions.

The private package includes fitted CC0 [MakeHuman system assets](https://download.makehumancommunity.org/mpfb/faq/build_other_chargen.html), attribution, build instructions, tests and unbundled workshop sources. This document contains no character data.

## Placement and playback

Use the appearance module on a dedicated child of the player. Preload maps once, validate the recipe and attach the new child after a successful build. Preserve the player controller, collision capsule and camera. The preview uses Y up, +Z forward and zero at boot contact. The actor is in metres. The feet option converts to ship units at the parent mount once.

| Motion | Loop duration | Use |
| --- | --- | --- |
| idle | 4.80 s | Standing breathing and blinking |
| wave | 3.40 s | Switch back to idle after a greeting |
| walk | 2.15 s | In-place gait with world movement controlled by the host |
| sit | 5.20 s | Seated movement with chair owned by the host |

The runtime supports `step(deltaSeconds, 'sit', amount)`. Animate amount from 0 to 1 over 0.9 seconds, hold at 1 and reverse before resuming idle. The exported GLB has a seated loop and two eyelid shapes. The chair and transitions remain in the workshop. The body uses transform nodes. A weighted humanoid rig and animation retargeting are separate work.

Require a valid seat reservation, a free stand-up position and a compatible facing direction before moving the player. Read the chair surface and back plane in local space. Check the boot contact, knees, hands and coat at the shortest and tallest settings. The adjustable preview chair cannot prove compatibility with a fixed seat.

## Validation and release boundaries

Six offline preset exports passed structural validation, all 24 loop checks and Blender 4.3.2 reimport. The browser reloaded them and compared 216 samples of transforms, blink weights, eyelid positions and floor contact. The six meshes range from 40,364 to 47,964 triangles each. Use the v2 preflight in the matching private kit for animated morph weights.

Before enabling the editor on the ship, playtest on a physical phone and profile decoded texture memory. Introduce shared resources and distant meshes before testing crowds. Hair follows the head and may clip the collar in some poses. For multiplayer, validate appearance independently from role, ticket, inventory and seat claims. Accept a compact recipe rather than a user-supplied model or executable.

An owner-approved private test room is the next integration point. Preserve the existing guest path until player movement, sitting, first person, third person, mirrors and returning guests pass there.
