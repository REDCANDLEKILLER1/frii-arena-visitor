# Meridian passenger appearance v5

27 December 2026. This note extends [the Studio IV wardrobe](avatar-studio-iv.md) at game baseline cc14261a5961e640aab2a848047f3a6df53503ae. The working character editor and source archive remain with the owner. There are no live game, deployment, permissions or entry-link changes in this checkpoint.

## Outfit order and controls

The first of seven twelve-look collections is XMΣMΣ. XRPMan + XRPL comes next. FRIIWORLD, Everyday, Street, Active and Art tees retain their earlier recipes. Originals still provides 16 starting looks. A new session opens in Signature, a black printed tee and matching forward cap. The first fabric, contrast, bottom, footwear, hat, hardware and light swatch is exact sRGB #00FF00. Keep complexion, hair and eyes separate from this palette.

- 41 graphics include the original XMΣMΣ lettering plus eight new treatments, five XRPMan marks and three new XRPL references. The 12 compatible garment types and five hat styles use the same art list.
- Style → Hats → Logos and Hair → Hats → Logos edit the same headwear. Applying a design while bareheaded selects a cap. Match shirt copies once. Plain removes the applied mark. Original trim restores the legacy detail. Neither swapping a shirt nor changing its colour modifies the cap.
- A forward or reversed cap uses a closed curved brim, liner, stitched binding and a crown-aligned mark. The reverse camera presents the decorated side. The same projection code adjusts to the beanie cuff, fedora band or beret. Recheck the signed face orientation after mapping artwork onto curved surfaces.

## Compatibility

Keep schema `frii.meridian.avatar`, version 5. On import, versions 1 through 4 receive `hatLogo: "classic"` after the earlier migrations. The 41st field accepts classic, none or a valid graphic ID. It is independent of hat, hatColor and emblem. Persist resolved traits. Never use a collection index as a network identifier. The eight outfit fields described in Studio IV still change together. Identity and headwear remain separate from the 84 clothing recipes.

The appearance adapter owns only the visual model. Validate the profile before mounting and leave movement, seating authority, entitlement and player identity with the host. The source kit contains the derived portrait texture and does not require the original character model at runtime.

## Local checks and next review

- All 100 sample GLBs imported with four clips and blink tracks in Blender 4.3.2. Three.js playback checked 3,600 pose samples and floor contact.
- Projection tests cover 1,968 garment combinations and 410 decorated hats across both frames, including rear-facing designs. Five inward faces on the heart mark were corrected. The follow-up checked the orientation of 279,360 hat artwork triangles.
- Chromium 138 software rendering checked seven viewport layouts, touch, independent marks, matching, undo, JSON migration, saves and exports. The default GLB download matched the first sample byte for byte. No external HTTP requests or page errors were seen in the browser acceptance run.
- Review brim fit on the owner's physical device before integrating. Extreme layers may intersect and seated cloth remains approximate. Crowd performance and multiplayer remain untested. Keep legacy files available for rollback.
