# Meridian training hall and motion bank 03

Avatar Studio VIII · 27 December 2026 · Standalone workshop. This extends [Studio VII](avatar-studio-vii.md). The private browser build, character models, source archive and art stay outside this repository. No production route, service worker, login or player-state change is included.

## Player review

Open the single offline HTML on a WebGL browser. The first scene is the third-person hall. Use the left stick or WASD, drag to orbit, and pinch or scroll to zoom. Run is a toggle on touch and Shift on the keyboard. Choose a station from Map to walk there. Manual input takes back control. E or the nearby action performs the interaction. B opens Moves. Avatar opens the editor. Training room returns with the edited appearance.

| Station | What to test |
| --- | --- |
| Court | Take the ball, select Free throw, shoot and wait for the rebound. Try a shot beyond 6.74 m. The arc is assisted. |
| Pool | Dive from the edge, tread at rest, swim, then exit at a side. |
| Obstacle lane | Jump, vault and climb over the three barriers from either side. |
| Partner | Approach for a greeting. Try high five, fist bump, handshake and hug with differently sized avatars. |
| Cargo and console | Transfer a case between docks. Inspect the basket and delivery counters at the holographic desk. |
| Lounge | Test sofa, bench, stool and lean rail. Stand or step away and walk manually. |

The room is 24 × 28 m. Local axes are +Y up, actor forward +Z, spawn facing −Z. Three.js camera and player mounts stay separate. The guide follows a quarter-metre grid with collision padding, segment checks and a look-ahead limit. The room supplies world travel, scored assisted shots, water level, props, gesture alignment, camera and local station state. Generic clips preview poses independently of equipment. See TRAINING.md in the private kit for all dimensions.

## Runtime

- Appearance schema remains v5. Import a saved recipe to upgrade an older export. The manifest is meridian.moves.3 with 76 actions in ten groups, 29 loops, 47 one-shots and 134 timed cues. GLBs embed all 76 actions. The four face weights cover the two eyelids, smile and jaw.
- The 24 additions cover personality, pairs, objects and training. All original IDs and timings survived. Carry adjusts arm and hand tracks to line up with the box. The other 51 clips retained their original transforms and blink values across all tested bodies.
- createMeridianBank(THREE) shares immutable motion definitions and texture caches per renderer namespace. Use one attach per player visual mount, independent clocks, and one dispose per attachment. The final disposal clears the shared cache. The compatibility entry point still works. The workshop uses the same underlying factory for both actors.
- In a future ship test, convert metres to feet once. Bind only movement IDs and timestamps approved by the game. Server ownership of interaction, seats and score remains future work. Do not grant access or authority from the cosmetic profile.

## Acceptance

- Verified local HTML input, movement selection, action prompts, equipment, editing and exports in Chromium with software graphics. Seven layouts included 390 × 844 and 667 × 375. Scripted station trials replay elapsed time and skip repeated GPU redraws. The independent planner test passed 242 station paths at 30 and 60 Hz, 48 cargo transfers and 120 dismounts.
- 100 GLBs, 7,600 clips and 731,800 sampled poses passed. Three.js and Blender each reloaded eight examples. Browser playback covered 5,472 reimported poses and 37,152 off-key support samples. Maximum observed ground deviation was 9.627 mm. The editor export matched the standalone XMΣMΣ GLB. The 376-member source archive restored and reproduced the HTML and runtime module byte for byte.
- This is a local practice partner with an authored rig. Physical phones, arbitrary outfit intersections, crowds, multiplayer sync, live access and production performance remain unverified. The silent recording uses a fixed clock. It does not measure frame rate on a phone.
