# Meridian passenger avatars · v1

The first-time player can choose a look and go straight to Finish, or start with an unadorned model and work through Body, Face, Hair and Style. The owner holds the offline studio and editable kit. This document describes the interface for a later private integration. The game and existing crew remain unchanged.

## Player path

1. Offer **From scratch**, **Surprise me** and six editable starting looks. Starting from scratch removes hair, accessories and the dress uniform. It keeps a body and a plain lounge outfit. A preset replaces appearance as a unit. Individual choices change one field. Players can undo a preset change.
2. Use the same animation hierarchy for both frames. Let the player adjust height, build, skin, features, hair, facial hair, eyewear, ear accessories and clothing without choosing a role. Offer direct colour entry through the native picker as well as swatches.
3. Frame the head during Face and Hair. Switch to the full body for clothing and movement. Drag to turn, pinch or scroll to zoom and reset to recover framing. Left and right arrow keys turn the focused model. A reduced-motion preference starts the preview paused.
4. Require a display name to save. Offer **Save as a new avatar** after saving so an alternate outfit need not replace the original. Let the player reopen from **My avatars**, or load a portable JSON profile. Keep appearance independent of ticket, room, tour and inventory state.

## Appearance contract

Accept a JSON object with exactly the data the game needs. The reader constructs a fresh object from known fields. Reject a wrong version, missing fields, wrong types, invalid values and oversized files before replacing a working model. Drop unrecognised fields. Limit import files to 16,384 bytes. Normalize names to NFC, remove control and bidi override characters, collapse whitespace and limit to 26 code points. Render as text.

| Field | Accepted values |
| --- | --- |
| schema, version, name, traits | frii.meridian.avatar, integer 1, nonempty display name, appearance object |
| frame | f, m |
| cm and build | integer 150–202, multiplier 0.85–1.15 |
| face, brow | oval / soft / angular / long, arch / straight / bold |
| eyeSize, nose, smile, freckles | 0.86–1.14, 0.85–1.15, 0–1, Boolean |
| hair | bare, crop, wave, curls, bob, bun, braids |
| beard | none, moustache, goatee, full |
| glasses and ear | none / round / square / visor, none / stud / hoop / comms |
| outfit | voyager, pilot, lounge, gala |
| skin, eyes, hairColor, main, accent, metal, glow | Six-digit RGB hex string prefixed with # |
| backdrop | orbit, lagoon, amber, violet, jade, midnight |

Keep up to 36 named looks locally under `frii.meridian.studio.v1`. Local storage is origin-specific and file handling varies by browser. The editable JSON is the portable copy. The studio can download a 1024-square portrait, a 1440 × 808 passenger card or an animated binary glTF file. These serve different purposes. Only the JSON feeds the editor. A card or a GLB cannot establish identity or prove ownership.

## Appearance module in the private kit

The bundled ES module accepts the host's Three.js namespace and a dedicated visual mount. It does not create another renderer or attach any input listeners. Use the existing game clock and keep an independent gameplay root. The example assumes the parent is in ship feet.

```js
import {attachMeridianAppearance} from './meridian-appearance.mjs'
const avatar = attachMeridianAppearance(THREE, playerVisual, {feet:true})
avatar.apply(savedAppearanceJSON)
avatar.step(deltaSeconds, 'walk')
avatar.visible(false)
avatar.dispose()
```

Use feet false in a metre scene. Valid motion names are idle, wave and walk. Call step once per frame and change back to idle after one wave when a single gesture is desired. The visibility switch affects the whole visual, which is useful for first person. A mirror may use a separate instance. The module validates a candidate before replacing the old actor and exposes a cleaned copy through profileJSON(). Dispose it when the guest leaves. This adapter passed isolated tests of both unit conventions, pose changes, rejection without losing the old actor, removal of unrecognised fields, visibility, replacement and cleanup. A ship playtest is still pending.

## Private integration sequence

1. Recheck the current ship head and recovery process. The workshop baseline was [cc14261](https://github.com/REDCANDLEKILLER1/frii-arena-visitor/commit/cc14261a5961e640aab2a848047f3a6df53503ae). Preserve the sealed game and the earlier avatar experiment. Build in a separate worktree using the owner-held source. Do not place playable files or character assets in the public patch.
2. Present the editor at first check-in with a fast guest path. In a ship preview, open it from an in-world mirror. Keep one input owner, release pointer capture on entry and restore pose, input, audio and camera on cancel. Returning passengers should resume their last allowed position. Never rerun arrival or grant bridge, VIP or creative access just because the look changed.
3. Parse and validate a profile, then build a candidate presentation child offstage. Attach it only after a successful build. Keep collision, movement authority and room state on the existing player root. Hide the local head in first person and restore it in third person and mirrors. Retain the existing model on failure. Dispose old geometry and materials when no longer shared.
4. The actor faces +Z, Y up, boots at zero and root scale already converts authored millimetres to metres. Multiply by 1 / 0.3048 once at the ship parent for feet. Height is nominal without hair. Preserve the same gameplay capsule until door, seat, lift and standing clearance have been checked across the full height range.
5. Drive Idle, Wave and Walk from the existing movement clock. Walk is in place. The clips contain 13 transform channels and last 4.8, 3.4 and 2.15 seconds respectively. This is a hierarchy of rigid pieces. Humanoid skin weights, VRM retargeting, seated poses, running, lipsync and lower-detail crowd models need separate work.
6. For multiplayer, validate the same finite ranges and enums on the server. Replicate compact validated traits and an independent revision per authenticated player. Resolve any paid style through server inventory. Keep role, access, seats and tour permissions on their own trusted path. Never accept user asset URLs or GLBs as an online profile. Cache geometry by trait set and use simpler distant actors before stress testing.

## Acceptance evidence and next checks

The offline editor passed Chromium 138 software WebGL checks for both entry paths, edits, undo and redo, turn, pinch, motion, reloading, duplicate and removal, file exports, clean-context import, storage denial and malformed input. No HTTP requests or page errors appeared in the test. Tap targets were checked at 320 × 568, 360 × 740, 390 × 844, 667 × 375, 844 × 390, 768 × 1024 and 1280 × 800 CSS pixels. These are emulated sizes.

All six preset exports passed structural checks at 65,722–76,398 triangles. Custom combinations can exceed that range. All 18 clip endpoints matched. A browser GLB reload compared eight sampled poses per clip against the live transform hierarchy. Blender 4.3.2 imported Voyager and played the Wave arm motion. These checks do not establish physical phone performance or multiplayer capacity.

Before ship use, check a real phone, memory after repeated edits, close-up accessories, walking contact, sitting, lift thresholds, boarding, the arena checkpoint, saved room recovery, refusal at restricted doors and camera clipping at both height extremes. Profile visible actors at increasing counts and keep the existing guest renderer as a fallback. No deployment is included.
