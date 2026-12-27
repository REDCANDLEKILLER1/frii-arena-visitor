# Avatar Studio VIII.2 · Athletic Club

27 December 2026 · Review notes for the private [VIII.1](avatar-studio-viii-1.md) follow-up. The standalone HTML and source kit stay private. No change to ship routing, access, saved avatars or deployment.

## Playtest

1. Map → Basketball → Take ball → Court. Choose a practice spot. Press Shoot as the white line crosses mint. Compare direct, bank, short, long and contested shots. The original court footprint is unchanged. The white arc matches the scoring radius.
2. Set a defender to CPU or Two players. The second player shares the device and controls the block with a tap or K. Watch the animated hands, which must reach the rising ball.
3. Choose Dunk to try the randomized two-handed, tomahawk, windmill and 360 finishes. Perfect dunks and centred long releases trigger slow motion. Off glass, close misses and a toggle for the camera effect are available.
4. Use Jump or Space by the obstacles. Map → Swing bar and High ledge add grips, swing, release, pull-up and dismount to the existing lane.
5. Map → Sparring engages automatic guard. Wait for the dummy to strike and punch on the counter cue. Press during the incoming strike to check vulnerability.

## Integration notes

The kit has a separate renderer-independent ball solver with fixed steps at 360 Hz, a local defender controller, animated glove and hand contact, generated equipment textures, original effects, room logic and reproducible checks. See SPORTS.md in the kit. All 76 authored motions are preserved. Equipment and character-specific procedural movement live in the room. A future networked gallery needs server-owned possession, input timing and contact decisions. Slow motion should be a local replay in that environment.

## Evidence

The browser suite covered seven viewport sizes, two simultaneous touches, equipment, misses and highlights. Route checks passed 392 paths. The physics tests included 2,580 on-target releases, off-target outcomes and 201 frame-step comparisons. Rig checks covered 34 contested shots, 2,020 dunk poses, 750 hanging poses and 120 sparring contacts. Archive restore checked 397 listed files and rebuilt the HTML and runtime module byte-for-byte. Physical handset, multiplayer server and ship integration testing remain open.
