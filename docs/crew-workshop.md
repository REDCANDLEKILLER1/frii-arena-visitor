# Meridian crew and avatar workshop

**State on 2026-12-27** · The baseline is [The Living Ship](https://github.com/REDCANDLEKILLER1/frii-arena-visitor/commit/cc14261a5961e640aab2a848047f3a6df53503ae). This is a developer handoff. The workshop runs offline and independently. There are no new ship controls, AI connections or live avatar changes in this patch.

## Start a clean session

1. Read the current README, compare the project head with the baseline and inspect any newer release before editing. Use a separate worktree and a new branch. Do not overwrite a newer build from a local copy.
2. Use the README recovery procedure with the owner’s invitation in a hidden prompt, outside this checkout. Never put invitations in shell history, arguments, browser screenshots, commits or logs. The public entry files are access gates. Treat both previously retired URLs as closed.
3. In the restored private folder, use `(cd src && python3 build.py)`, `node verify-river.mjs` and `sha256sum index.html`. The baseline index digest is `3e19bc7fb715b6d5e69476eeee4cdcd37f4a132c8b0c5f3fa9a710e0b87a6823`. The water test checks conservation and levels at several pump settings. It does not test navigation or rendering. Serve the restored directory on loopback only.
4. For cast work alone, use the owner-held **Meridian-Crew-Kit.zip** in a different private directory. Its README gives the asset inventory, source generators, dependencies and offline test instructions. Keep the kit, character art, model files, portraits, audio and assembled previews out of this public tree. Without the kit, the checker still works with a local self-contained asset.
5. Establish a baseline recording in the same device, orientation, quality mode, viewpoint and route before a visual change. Keep notes on the first frame after a load, frame time during motion and memory after several returns.

## What lives where

The following anchors describe the recovered baseline. Search for names as line numbers change.

| Source | Anchor | What it owns |
| --- | --- | --- |
| src/build.py | parts, resource34 | Bundles local garden modules and resources into the template. Edit inputs and rebuild. |
| src/scene.js | crew34, officer, actor.step | Patrol, observer range, visibility, steering and simplified bodies. World positions in feet. Lobby officers Mira and Lio, bridge watch Vale. |
| src/scene.js | porter14, Aster, skiffs | Existing welcome host in the Observatory and two inspection drones in engineering. Keep their clocks and interaction roots. |
| src/template.html | updateCrew34, freeCrew34, offerCrew34 | Input ownership, in-range directions, destination actions. A mesh must not own navigation permission. |
| visitors.js | visitors34 | Garden paths, including lower detail versions. Check both the full garden and bridge sightglass. |
| river.mjs | loop, cells, step | Shared water state. Guests observe it. Only the existing fixed-step loop writes time. |

### Inspect a candidate before loading it

Run from this checkout with Python 3.10 or later. Paths below refer to a **private sibling directory**.

```sh
python3 tools/inspect_cast.py ../crew/friida.glb ../crew/porter.glb ../crew/rover.glb
python3 tools/inspect_cast.py --json ../crew/*.glb > ../crew/observed.json
```

The checker reads files without running them. It reports the bytes, SHA-256, rendered triangles, node and joint counts, clip duration, channel count and endpoint mismatches. Check the exit code as well as JSON. It targets embedded GLB 2, indexed triangles, dense accessors and transform animation. External assets, sparse accessors, required extensions and unsupported channels are out of scope. A closed pose says nothing about matching velocities or contact. Inspect both sides of every seam in motion.

### First integration pass, still proposed

- Keep gameplay on the existing root and add an optional presentation child. The preview convention is metres, Y up, front +Z. Scale once by 1 / 0.3048 when targeting ship feet. Scale the root of a skinned model once, never each bone. A floating character’s floor origin includes hover clearance.
- Load on approach, share mesh and texture resources, and keep one animation mixer per visible or speaking character. Use a skeleton-aware clone for skinned actors. Stop audio and invalidate pending work on exit. Keep the current actor if loading fails, and retain a low-detail model for distant guests and the sightglass.
- Try the host at a fixed greeting position away from the lift threshold. Verify the second pair of hands, eye contact at guest height, full wave clearance, gaze and volume response. A greeting loop has no locomotion. A walking officer needs an appropriate gait or hover controller before replacement.
- The baseline hides officers at 98 ft and uses a 10.5 ft interaction radius with a facing test. Preserve the original checks, controller ownership and accessible alternatives. Test from both sides of a closed door. Range alone cannot establish room access.
- Create portraits locally from the model and chosen pose. A profile image never grants an in-game identity, paid trait, ticket, cabin or role. Preserve existing account and avatar experiments independently.

### Grand Tour and voice design, pending approval

Distinguish creative travel from first-time guest routes. Keep creative shortcuts available to builders. A tour should teach calling a lift, choosing a destination inside, finding the garden, observing the water circuit and reaching a public arena seat through the checkpoint. Carry progress between stops. A spoken request for the bridge cannot bypass a locked stop. Enforce permissions again at the destination, including deep links, invitations, resume and multiplayer requests.

Use already-approved recordings and captions for common prompts. Individual questions require a separate authenticated service with isolated conversation state, cancellation and a bounded queue. The client accepts speech, captions and a small list of suggestions. Existing gameplay code decides which routes are legal. Keep secrets and model endpoints off the client. Preserve private room audio boundaries. Offer ordinary directions on timeout. Test one guest before parallel sessions and measure time to first audio, competing workload, cancellations and cross-session isolation.

## Review gates

- Compare portrait, short landscape and desktop at the same stops. Check two touches, release, backgrounding, audio interruption and re-entry. Test on real hardware before making performance claims.
- Check approach, doors, seating, lift boarding and cancellation, command glass, the lobby-to-Canopy round trip, the arena gate, room save and restoration. Verify no route is unlocked by an asset fallback.
- Review changed paths and public files. Ship only through the approved private packaging and owner review process. Document the exact tested revision, metrics, open issues and rollback revision. No playable files belong in a workshop PR.
