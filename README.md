# FRII Meridian · Aurora Arrival

[Play the main build](https://redcandlekiller1.github.io/frii-arena-visitor/) · [Forward hull plan](https://redcandlekiller1.github.io/frii-arena-visitor/forward-decks.html)

Michael approved moving the standalone Aurora Arrival build to main on 26 December 2026. The playable entry is index.html. The passenger shuttle is on final approach to Meridian. An Earth departure is future work. The host recording and captions agree.

## Resume work

Edit src/scene.js for the ship and world, src/template.html for controls, sound, interaction and the embedded optional LAN host, and src/routes.json for tube paths. The other build inputs are src/assets.json, src/cities8.png and src/three.mjs. Run from the repository root with Python 3.

    (cd src && python3 build.py)
    python3 -m http.server 8000 --bind 127.0.0.1

Check the root page, then commit regenerated index.html alongside source changes. Preserve planet credits, numbered seating, guest ticket routes, archways and the arrival voice. Initial release SHA-256 for index.html is 4d1ee4b430a8657a7487f315821a0ac8a85f960534f72d201bfb63927ffa7abe. GitHub Pages serves the standalone game. It does not run the optional crew server. For trusted LAN hosting use the embedded instructions and name a local copy FRII_Aurora_Arrival.html.

## Next design review

forward-decks.html is a proposal only. Keep the Observatory public route separate from bridge access. Survey both lift cores, stairs, staff riser and central sightline before cutting the hull. Plan the Captain’s Table, garden canopy, grove and Horizon Walk together. The bridge glass needs a real scene view of the new atrium. Verify phone performance, doors, sightlines and collision in the actual build before declaring those decks open.

## Recovery

The full prior Visitor build is preserved on archive/visitor-ff0b1cc at ff0b1cc62967acf580a74d95660ccea0856a2416. Restore only through a reviewed revert. Its original worker deleted unrelated caches, so retain the scoped worker retirement when rolling back. Old launcher icons and manifest remain for installed links. avatar.html, avatar-body.glb and vendor/ are the isolated Avatar Studio prototype for later rig work. Aurora does not load them. The old map, console, hull and planet artwork remain available on the archive branch.

## River Conservatory · preview

[Open the separate walkable study](https://redcandlekiller1.github.io/frii-arena-visitor/forest.html). The Grove tab of the forward plan maps the river and aquarium. No new cut in the hull or connection to the existing lifts has been made. Use Explore to change viewpoint. Return to ship restarts Arrival.

The model in river.mjs routes water through 40 reaches, a filter and a return tank. Run node verify-river.mjs to exercise a 20 minute simulated cycle. The visible aquarium includes an additional fixed 12 ft habitat below the intake. The water balance models volume, not fish health or full fluid dynamics. Terrain, plants and fish are procedural. Before integration check lift clearances, continuous access to the high walk, frame time on phones and the separate bridge sightglass. The aft Water Garden is unchanged.

## Biosphere planning revision 25

[Interactive study](https://redcandlekiller1.github.io/frii-arena-visitor/biosphere.html) supersedes the earlier lift placement and open shaft concept. The bridge glass should eventually show the garden and its central crossing. Bridge navigation and game code stay unchanged. The forest prototype still uses its old bend. Before building, check route widths, full shaft volumes, water depths and deck intersections in 3D. The original forward deck sheet remains for comparison. Run (cd src && node survey.mjs) to update sections.json. Columns are forward station then conservative half-widths at Y −40, −80, −120, −132, −140, −160 ft. Zero means no paired hit. The plan embeds a snapshot of those measurements.

## Canopy Restaurant · playable preview

[Take a seat](https://redcandlekiller1.github.io/frii-arena-visitor/canopy.html). Explore selects Waterfall, Sunset or Starlight. Stand, walk the perimeter and tap chairs or press E nearby. The restaurant is a separate revision of the grove scene. Dining height is 80 ft above the Grove. The balcony uses a 128 ft outside radius about (0,830). The ring layout, growth wells and overhead volume are provisional. Preserve the flight build pending lift and hull checks. Scenic projections switch by section. Distant surf, waterfall and stars are artwork. The local garden, tank and river are geometry. Verify device performance before integration.
