# Meridian · Avatar Studio VI

27 December 2026 · Integration notes for the standalone passenger workshop. This update documents the shared motion bank. It leaves the game and its access controls unchanged.

## Compatibility

The editor retains the 41-field v5 appearance format described in [Studio V](avatar-studio-v.md). Import v1–v5 appearance JSON and export again to bring old passengers forward. Existing binary models keep their original clips. The bank targets the shared passenger hierarchy. Crew, bots and imported rigs need explicit mapping.

Every new passenger export embeds the same 48 action names. Each action has 18 rotation channels, a body translation and two eyelid weights on one channel. The poses adapt to proportions and footwear. These are animated rigid parts. The active workshop includes a manifest and timing reference for the runtime and GLB, plus 64 cue points. The manifest is the reference for GLB players that strip animation extras.

| Set | Runtime action IDs |
| --- | --- |
| Travel | idle, walk, backpedal, jog, run, sprint, strafeleft, straferight |
| Agility | jump, longjump, crouch, sneak, dodgeleft, dodgeright, climb, balance |
| Sports | ready, dribble, shoot, pass, catch, throw, kick, volley |
| Social | wave, nod, shakehead, bow, salute, clap, cheer, dance |
| Ship | sitdown, sit, standup, console, pilot, scan, reach, carry |
| Arena | guard, jab, cross, block, hurt, stagger, defeat, victory |

## Host contract

- Use one visual mount on the existing player. Face +Z with Y up. Convert metres to ship feet once. Keep world travel, seat reservations, collision and game authority on the host.
- Start an action on a change, then advance the same clock each frame. Read the loop flag for the 19 loops. Route completion for the 29 one-shots. For example, reserve a seat, align, play sitdown, then sit or pilot, then standup and idle.
- Use the events crossed this frame for presentation. A shot includes takeoff, release and landing. Resolve authoritative ball possession and game outcomes separately. Track props through updated hand or foot matrices and reacquire the references on appearance replacement.
- The animated vertical lift in a jump must be reconciled with game physics. Directional travel is in place. Use stride metadata and body scale to tune cadence, with no duplicate displacement.
- Validate appearance independently of player rights. Test an isolated scene before wiring the editor to the ship. Preserve a fallback model, and avoid creating a full fitting-room model for every distant passenger.

## Scope of local checks

All 16 starting avatars and 84 wardrobe examples exported, with 48 clips and 2,920 sampled times per model. Eight examples were reloaded in Three.js and Blender 4.3.2. The browser checked 3,456 poses and 1,152 between-key support samples with a maximum observed ground error of 2.662 mm. The studio tests included seven viewport layouts, three heights, timeline controls, clothing changes, imports and a matching GLB download. The kit restores and rebuilds both HTML and the host module byte for byte.

Remaining checks include a physical phone, fixed ship seats, extreme clothing overlaps, prop contacts, in-game timing and multiple players. No gameplay outcome, server integration or production rollout is part of this draft.
