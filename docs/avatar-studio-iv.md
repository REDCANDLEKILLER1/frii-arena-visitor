# Meridian passenger appearance v4

27 December 2026. Owner-held Avatar Studio IV extends [the v3 fitting room](avatar-studio-iii.md). The ship baseline at review is cc14261a5961e640aab2a848047f3a6df53503ae. This draft note changes no runtime files, entry links, permissions or deployments.

## Dressing a passenger

Style opens on FRIIWORLD. Its first look pairs the original wordmark treatment with a black tee, jeans and runners. Choose Everyday for clothes with no graphics. Street, Active and Art tees round out five collections of twelve. The 60 recipes are independent of the 16 full starting avatars. Originals retains the older option for applying a coordinated outfit and accessories. Start retains full character replacement.

Apply the eight fields `outfit`, `main`, `accent`, `emblem`, `bottom`, `lowerColor`, `shoes` and `shoeColor` together. Preserve the person's other traits, name, inventory and player state. Export the resolved choices. An outfit name or thumbnail index is not a stable network identifier.

| Selection | Current total | New in v4 |
| --- | ---: | --- |
| Tops and full garments | 21 | Hoodie, varsity, polo, rugby, flannel, jersey, henley, bomber, sweater, ringer, denim jacket and resort shirt |
| Bottoms | 13 | Jeans, wide leg, joggers, chinos, track pants, board shorts, utility shorts, leggings, pleated skirt and denim shorts |
| Shoes | 8 | Runners, canvas and hiking boots |
| Chest graphics | 25 | Seven FRIIWORLD designs and thirteen other original prints |

Counts exclude auto and none. The 12 compatible garments accept any print. Other garments clear the graphic. Choosing a print with an incompatible garment switches to a tee. A dress has an integrated skirt. Selecting a separate bottom while wearing one also switches the top to a tee. Woven materials travel with the exported mesh. The editor can save a transparent 1200 × 1800 full-length image at the current rotation.

## Integration contract

The schema remains `frii.meridian.avatar` and now writes version 4. The 40 fields and old defaults are preserved. The allowlists for garments, bottoms, shoes and emblems expand. Import v1 through v3 through the v4 validator. Preserve the original profiles. An older client may reject a v4 profile. Use the versioned local key and export JSON to move between browsers or file URLs.

The private source archive contains the appearance adapter, texture inputs, catalogue, preview generators, v3 fixture, test harness and rerun instructions. Start with the bundled README. Rebuild the adapter when changing validation or model code. Test against a dedicated visual mount with the host's Three.js instance and clock. Leave movement, permissions, collision and authoritative inventory outside the appearance module.

## Evidence and limits

- Checked all 60 unique recipes against 16 starting profiles. Each preserved every field outside the eight clothing choices. Checked v1, v2 and v3 imports.
- Checked the new 12 × 10 garment pairs on both frames and 25 prints on 12 garments, both frames and two build extremes. The 1,200 placement checks cover geometry, winding and normals. The export test compared colour buffers for the 20 new prints across 34 outfits.
- Verified 76 GLBs in Three.js and Blender 4.3.2. WebGL playback compared 2,736 sampled poses with the reference transforms, blink weights and floor checks. The FRIIWORLD default download matched the model tested in Blender.
- Tested local HTML, 127 catalogue images, seven viewport layouts, touch gestures, save and reload, storage denial, import and exports using Chromium 138 with software rendering. No external HTTP requests or page errors during the acceptance run.
- Rigid parts can show seams and seated folds are approximate. Test extreme layered combinations visually, measure physical phones and check chair, camera and door fit in a private integration copy. No claim of crowd performance or live game integration.
