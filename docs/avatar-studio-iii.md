# Meridian passenger appearance v3

27 December 2026. This is a technical note for the owner-held avatar workshop. It extends [version 2](avatar-studio-ii.md). The game baseline is cc14261a5961e640aab2a848047f3a6df53503ae. This draft leaves the game, host characters, public entry points and access rules untouched.

## Player experience

Start replaces a complete look. Body selects a shape without changing height, face or clothes. Style can borrow an outfit, including the intended shoes, headwear and eyewear, without changing identity or proportions. The six shapes are editable starting points. Both frames can use every style. In the standing body view, use a constant camera span at fixed viewport dimensions and a common floor. Adjusting stature while seated returns the guest to standing. Preserve that behaviour in any future fitting room so the player's height remains apparent.

## Versioned recipe

Use `frii.meridian.avatar`, version 3. Read legacy inputs into a fresh allowlisted object. Apply the v1 face defaults first for v1, then apply the following defaults to v1 and v2. Reject unknown versions or missing required data in v3. The new recipe has 40 appearance fields. Current height is an integer from 135 to 215 cm. The overall build multiplier remains 0.85 through 1.15.

| New fields | Domain | Legacy defaults |
| --- | --- | --- |
| fullness, muscle | finite 0 through 1 | 0.40, 0.38 |
| shoulders, chest, waist, hips, legs | finite 0 through 1 | 0.50 each |
| hat, hatColor | none, cap, reverse, beanie, fedora, beret and six-digit RGB hex | none, #101218 |
| bottom, shoes | auto, pants, shorts, cargo and auto, sneakers, high, boots, loafers, sandals respectively | auto, auto |
| lowerColor, shoeColor | # followed by six hex digits | #000000 means matching default |
| emblem | none, xmeme, xrp, xrpText, crest, wave | none |

The garment catalogue adds tee, sport, dress, street and armor. New styles include part, pixie, long and buzz. New facial hair choices are shadow, goateeShadow and boxed. New eyewear includes moto, classic, aviator, wire and shield. Ear accessories add buds. The offline kit contains the complete enum lists and both migration fixtures. Keep the old studios for historical visuals. Export editable JSON before moving between browser storage contexts.

## Integration boundaries

- Keep the visual actor beneath a dedicated mount. The existing feet/metres option in the adapter is the only scale conversion needed. Nominal stature excludes hair and hats. Do not derive collision, crouch, camera clearance or seat ownership directly from cosmetic sliders.
- The studio scales its chair for the guest. The ship has fixed furniture. Test the smallest and largest guests against an actual seat anchor, camera, doors and lifts before enabling an in-game preview. Verify seated dresses and long hair by eye. The skirt uses separate leg-driven pleats. The animation uses rigid nodes plus blink morphs.
- Keep the player's local appearance separate from server permissions and inventory. Validate traits, version and size at the server boundary. Replicate compact appearance recipes only after validation. Keep the previous visual on failure. Profile crowded areas with lighter distant models before multiplayer use.

## Offline checks

The private workshop passed v1 and v2 import tests, 16 preset exports, 180 sampled body geometries, 24 extreme height/frame/shape combinations, 14 landmark checks and 1,056 head styling combinations. The editor ran offline in Chromium 138 with emulated touch. The UI checks cover seven viewport sizes. Browser GLB reimport compared 576 pose samples across four clips. All 16 exports also imported in Blender 4.3.2 with both eyelid tracks. These tests were run against the private artifact. They do not certify physical hardware, every clothing combination or a ship deployment.
