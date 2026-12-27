# Meridian passenger motion bank 02

Studio VII · 27 December 2026 · Private workshop test. These integration notes extend [Studio VI](avatar-studio-vi.md). Appearance recipes still use schema v5. The game, accounts and access controls are unchanged.

## Playback contract

All 48 earlier action IDs remain available. Four additions bring the bank to 52 actions in seven groups, with 20 loops, 32 one-shots and 86 cue markers. Use the current manifest to resolve names and durations. Every new passenger GLB embeds all 52 clips. Import an older editable appearance into VII and re-export it to update a previous guest. Existing binaries retain the bank that produced them.

| ID | Playback | Host responsibility |
| --- | --- | --- |
| dance | Complete 245-interval XRPMan All Night Dance loop from the supplied performance | Reserve lateral clearance for the side steps. Keep the player mount fixed. |
| defeat | Match loss on one knee | Choose when to leave the pose. It carries no death state. |
| fall | Backward knockdown | On completion, start down at phase zero. |
| down | Supine breathing loop | Wait for an authorised recovery. |
| getup | Rise from the back and return to the standing origin | On completion, play idle. |
| die | Forward collapse and terminal closed-eye hold | Clamp at the last frame. A separate game event must authorise respawn. |

Use a single presentation clock. Motion markers have no game authority. Validate states on the host and check space before a fall. Preserve the local offsets through the recovery. New clips bind body rotation as well as translation, plus 18 articulated rotations and a paired eyelid track. Read all 21 channels when importing. The stage assumes level ground. The support solver uses the meshes of the current costume. Elbows, headwear and armour can affect the final resting pose.

## Local evidence

- Export and binary preflight covered 16 starter avatars plus 84 outfits, 5,200 clips and 451,400 sampled times. The Signature download and independently generated GLB were byte-identical.
- A second GLB reader compared eight limb directions at all 246 source frames across all 100 exports. The largest difference was 0.0058 degrees. This measures segment direction, which stays comparable across different limb lengths.
- Blender 4.3.2 and browser Three.js reloaded eight examples. Browser checks sampled 3,744 poses and 14,912 between-key contacts, with 5.786 mm worst absolute ground deviation. Forty body setups passed endpoint and held-death checks. The editor passed seven viewport layouts and three tested heights.
- Outstanding checks include physical phones, walls, slopes, outfit-specific clipping, game state and network replication. The character is a rigid articulated passenger. The original performance file and the private kit remain outside this repository.
