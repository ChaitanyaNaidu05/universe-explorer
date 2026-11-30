# Universe Explorer — Data & Object Audit + Preparation Plan (Opinion)

> Scope: audit of the current data/object model in `index.html`, `astronomical_data_base.json`, and `abyssal_universe_bible.md`. This began as an opinion audit and preparation plan; §8–§9 now record the implemented phases and the final user test checklist.

## 1. Executive Summary

The project is already a strong, layered cosmic observatory: real / theoretical / imaginary layers, Float64 canonical coordinates with floating-origin rebasing, a registry with physical metadata separated from render scale, and ~120 registered objects. The data is **good enough for v2.0** and is backed by credible sources (NASA, ESO, EHT, LIGO). However, the dataset is **split across three places** (hardcoded JS, JSON, bible) that have already drifted apart, and several of the requested new features (see-through views, parallel Earths, imaginary galaxy interiors, star click-details, full constellation toggle) are **feasible but require a data-pipeline and rendering upgrade first**.

**Bottom line:** current data is OK but not single-source. Before adding large new packs, unify the data store and add a small schema. Then the requested experimental features are incremental, not a rewrite.

---

## 2. Current Data Audit

### 2.1 What exists and is healthy
- **Layer model**: `real` (default on), `theoretical`, `imaginary` (`ctx.universe.layers`). Clean separation of observed vs model vs fiction.
- **Coordinate system**: 4 layers (planetary / interstellar / galactic / intergalactic) with `r_render(AU) = 10 + 26·AU^0.62`, Float64 canonical + rebasing. Prevents jitter at galactic scale.
- **Registry**: `objectMap` with id, name, type, category, system, galaxy, credibility, layer, object, viewDistance, viewOffset, views[], physical{}, facts[], tags[]. Good extensibility.
- **Physical metadata**: Semi-major axes, periods, masses, distances kept in `physical` separate from render. Source URLs in JSON.
- **Galaxy views**: Multi-angle presets (TOP-DOWN / EDGE-ON / etc.) already wired into inspector and navigation.
- **Constellation toggle**: `SKY GRID` button shows RA/Dec grid + 5 asterisms (Orion, Ursa Major, Cassiopeia, Cygnus, Crux) on a 54,000-u sphere.
- **Far-field galaxy proxies**: 2D shader planes on a 62,000-u shell for distant galaxies, cross-fading into 3D sectors on approach.

### 2.2 Gaps and drift
- **Three sources of truth**: `astronomical_data_base.json` claims 11 real star systems + 8 extreme + 10 galaxies, but the code now ships more (Albireo, 55 Cancri, HD 189733, 51 Pegasi, HR 8799, Kepler-47, Kepler-186, PSR B1257+12, extra galaxies Centaurus A / Sombrero / Whirlpool / Hoag's). The JSON is stale.
- **Hardcoded in JS**: all object definitions live inside module scripts; adding data means editing code, not data.
- **No schema validation**: `registry.register` only requires `id`; missing fields silently default.
- **No star click-details**: the 12,000-point background starfield has `raycast = () => {}` (non-selectable). Only registered named stars are pickable.
- **Galaxies are outside-only when far**: proxies are 2D planes; interior is only visible after warping in. No "see-through" interior view.
- **No habitability filter**: Proxima b / Kepler-186f / TRAPPIST-1e..g are tagged `habitable zone` in facts but there is no structured `habitable` field or atlas filter.
- **No see-through / cutaway capability**: materials are opaque; no clipping-plane or X-ray mode.
- **No "parallel Earth" concept**: fictional worlds exist (Myr, Pelagia) but no systematic alternate-Earth variants.
- **Constellations are minimal**: only 5 asterisms; no IAU boundaries, no labels, no per-constellation toggle beyond the whole grid.

### 2.3 Is the current data "OK"?
Yes for the v2.0 scope. Parameters are realistic, sourced, and separated from render scale. The main risk is **maintenance drift**, not correctness. Recommended fix: make `astronomical_data_base.json` the single runtime source and generate/validate code from it.

---

## 3. How to Add Other Data (Pipeline)

1. **Single source of truth**: load `astronomical_data_base.json` at startup (fetch or inline) and feed `registry.register` from it. Code keeps only rendering factories.
2. **Schema + validation**: define a JSON Schema for an entry: `id, layer, credibility, category, system, galaxy, canonical[3], renderScale, physical{}, facts[], tags[], views[], description, experimental (bool), seeThrough (bool), habitable (obj), constellation (string), duplicateOf (string)`. Validate on load; warn on missing fields.
3. **Allow duplicates explicitly**: permit entries with `duplicateOf: "<id>"` or `variant: true` for imaginary variants (e.g. parallel Earths). Keep canonical IDs unique; variants get suffixed IDs (`earth-parallel-snowball`).
4. **Provenance**: every real entry keeps `source` URL(s) (already in JSON `sources[]`; move to per-entry).
5. **Incremental packs**: ship data as additional JSON files (`data/earth_twins.json`, `data/constellations.json`) merged at load, so the core stays small.

---

## 4. Recommended Object Additions (even if data duplicates)

### 4.1 Solar System / "Parallel Earths"
- **Real Earth-twin candidates** (tag `habitable`): Proxima b, TRAPPIST-1 e/f/g, Kepler-186f, Kepler-442b, Kepler-62e/f, LHS 1140 b, TOI-700 d, K2-18b (hycean), Kepler-22b, Kepler-452b, Kepler-1649c.
- **Imaginary "parallel Earths"** (layer `imaginary`, `duplicateOf: earth`): Earth variants — snowball Earth, desert Earth, ocean Earth, tidally-locked Earth, high-obliquity Earth, ringed Earth, binary-sun Earth. These intentionally duplicate base Earth data with altered params.
- **More Solar System bodies**: Eris, Haumea, Makemake, Ceres (already), Vesta, Pallas; moons Titan/Enceladus/Europa/Io/Ganymede/Callisto/Triton/Phobos/Deimos/Charon (some already); comets Halley, Hale-Bopp, 67P, Bennu/Ryugu (asteroids).

### 4.2 Scientific objects (real)
- Nebulae: Orion Nebula, Eagle (Pillars of Creation), Crab, Ring, Helix, Horsehead, Carina, Lagoon, Trifid.
- Star clusters: Pleiades, Hyades, Omega Centauri, 47 Tucanae, M13.
- Compact objects: more stellar BHs (GW150914 remnant), magnetars, X-ray binaries.
- Galaxies: Virgo Cluster (M84, M86, M49), Coma Cluster, Sombrero (already), Whirlpool (already), Pinwheel (M101), Bode's (M81), Cigar (M82), Triangulum (already).
- Cosmological: CMB sphere proxy, large-scale structure filaments (as a far-field proxy).

### 4.3 Stars & constellations
- **Named star catalog**: Hipparcos/Bright Star Catalog subset (~9,000 naked-eye stars) with IDs, magnitudes, spectral types, constellation membership. Make them selectable (raycast on Points via custom shader picking or instanced meshes).
- **Full 88 IAU constellations**: asterism lines + boundaries + names; toggle independently of the grid.

### 4.4 Other galaxies — imaginary view representation
- Currently far galaxies render as 2D proxies; near ones as 3D sectors. Add an **"Imaginary / see-through view"** mode: reduce dust opacity, render spiral arms as translucent volumes, show a cutaway of the bulge, and optionally overlay a schematic of the galactic plane and dark matter halo. This is a stylized representation, clearly labeled "Imaginary view", not scientific.

---

## 5. Feature Feasibility & Requirements

| Feature | Feasible? | Effort | Requirements |
|---|---|---|---|
| See-through experimental places (cutaway habitats, transparent domes, planet interiors) | Yes | Medium | Transparent materials, `THREE.ClippingPlane`, optional X-ray shader, UI toggle, performance budget for extra passes. |
| Parallel Earths (alternate habitable planets) | Yes | Low (data) / Medium (render) | Schema `variant`/`duplicateOf`, layer `imaginary`, LOD/instancing if many. |
| Habitable-like-Earth filter | Yes | Low | Structured `habitable` field + atlas filter + tag. |
| Scientific objects (duplicates allowed) | Yes | Medium (content) | Data packs + rendering factories per type. |
| Other galaxies imaginary view | Yes | Medium-High | Volumetric/translucent shaders, dust toggle, labeling; keep proxies for far view. |
| Stars showing details when pointed | Partially | Medium | Named star catalog + picking on Points; background 12k stars can stay non-pickable or use coarse picking. |
| Constellations on/off for normal view | Yes (already grid toggle) | Low | Split toggle into grid / constellations / labels / ecliptic; persist state. |
| See-through toggle for any object | Yes | Medium | Per-material opacity + clipping; global "X-ray mode". |

**Hard constraints:** single monolithic `index.html` (~4,300 lines) makes large additions risky; WebGL2 + GPU memory; no backend (static hosting). Recommend modularizing before major expansion, but not required for the audit.

---

## 6. Preparation Plan (Phased)

- **Phase 0 — Audit (this doc).** Freeze IDs; agree on scope. ✅
- **Phase 1 — Data unification.** Make JSON the runtime source; add schema + validation; update bible to reference JSON. Remove drift.
- **Phase 2 — Metadata enrichment.** Add `habitable`, `constellation`, `experimental`, `seeThrough`, `duplicateOf`/`variant` fields; migrate tags.
- **Phase 3 — Toggles & UX.** Split sky-grid toggle (grid/constellations/labels/ecliptic); add see-through/X-ray mode; add habitable filter in atlas.
- **Phase 4 — Content packs.** Earth-twin pack, parallel-Earth imaginary pack, scientific-object pack (nebulae/clusters/galaxies), full constellation pack, named-star catalog.
- **Phase 5 — Galaxy imaginary view.** Translucent/volumetric mode for near galaxies; keep 2D proxies far.
- **Phase 6 — Performance & QA.** LOD, instancing, memory profiling, cross-browser, docs.

**Risks:** data duplication maintenance (mitigate via schema + validation + source URLs); performance with many new objects (mitigate via sector activation + LOD); visual clutter (mitigate via toggles).

---

## 7. Opinion: Is It Possible? What Does It Require?

Yes — the requested experience is **achievable incrementally** on top of the existing architecture. The codebase already has the right abstractions (layers, registry, floating origin, proxies, views). What it requires, in priority order:

1. **A data pipeline** (single JSON source + schema) — without this, every new object is a code edit and drift will recur.
2. **A toggle system** for grid/constellations/labels/see-through/X-ray — the HUD already supports chips; extend it.
3. **Picking on stars** (named catalog) — the one genuinely new rendering capability; everything else is data + materials.
4. **Volumetric/see-through shaders** for galaxies and experimental places — the heaviest rendering work; do last.

If the team is comfortable editing one large HTML file, phases 1–4 can ship without restructuring. For phase 5–6, modularizing `index.html` into the existing `00..08` module pattern (already used) is strongly recommended.

---

## 8. Implemented Since Audit (Update)

The following audit recommendations have now been implemented in `index.html`:

- **Data unification**: `astronomical_data_base.json` is now the single runtime source; embedded inline as `#abyssal-data-base` and merged into the registry after module init (470 objects). Metadata is enriched while preserving visual `object` refs.
- **Rename**: Product renamed from "Abyssal Garden" to "Universe Explorer" (title, brand, bible, JSON).
- **Control improvements (audit §5 addendum)**:
  - Double-click on a (pointer-locked or not) object selects it directly via center-screen raycast.
  - `T` toggles a "boost toward pointed object" mode without changing the global `moveSpeed` default; `B` toggles free fast travel; the 4x–10x slider sets the multiplier; `Escape` unlocks.
  - Crosshair gains a `.target` class and a `#target-label` while hovering a registered object; `#boost-indicator` shows the locked target.
- **Cosmic expansion port**: 4 new fictional systems added (The Lantern Reef, The Pendulum Court, The Last Aperture, The Borrowed Star) via a `cosmic-expansion` module, with child stars/planet, animations, and registry entries (layer `imaginary`). Legacy systems were not re-registered to avoid conflicts.
- **Map overlap fix**: added a `ZOOM MAP` / `LOCAL VIEW` toggle in the navigation panel; zoomed mode filters objects within 5000 units with sqrt radial spacing, larger hit targets, player chevron with heading, and `LOCAL VIEW` title. Fixes overlapping selectable points.
- **Wormhole easter eggs**: paired wormholes `wormhole-alpha` (near Solar System) and `wormhole-beta` (near Nacre/imaginary) with torus + swirling shader; approaching shows "Press E to enter wormhole"; `E` plays a ~1.5s spin/fade then teleports to the paired exit (return trip supported). Both are included in the 470-object unified catalog.
- **Phase 3 toggles & UX**: independent `GRID`, `CONST`, `LABELS`, `ECLIPTIC`, `NAMED` sky toggles with persisted state; global `X-RAY` see-through mode (opacity + depth-write reduction, persisted); `Habitable only` atlas filter backed by structured `habitable` metadata.
- **Phase 4 content packs**: 12 real habitable-zone Earth-twin systems, 7 imaginary Earth variants (`duplicateOf: earth`), 10 scientific objects (nebulae, clusters, galaxies), all 88 IAU constellation asterisms, and a ~200-star named catalog. Catalog total: 470 objects.
- **Phase 5 galaxy imaginary view**: `GALAXY VIEW` Real/Imaginary toggle; imaginary mode reduces dust opacity and adds a dark-matter halo, galactic-plane grid, bulge cutaway, and an "Imaginary view" label for near galaxies.
- **Phase 6 performance & QA**:
  - Picking is cached and throttled (~12 Hz): pick roots rebuild only on registry/layer changes, with a reusable NDC vector and object→entry map instead of per-frame `registry.getAll()` + `filter/map/find` allocations.
  - Simulation clock DOM and navigation map/nav UI refresh are throttled (~10 Hz and ~8 Hz) instead of every frame.
  - Deep-space LOD distance is cached (~6 Hz); named-star, constellation, label, ecliptic, and dust layers use distance-based visibility culling.
  - Asteroid/Kuiper/Shatterbelt/Trojan `InstancedMesh` buffers use `DynamicDrawUsage`, are excluded from frustum pop-out, and refresh at ~30 Hz only while nearby and unpaused.
  - Reusable camera quaternion/target-velocity vectors remove per-frame allocations in movement code; sector label DOM writes are diffed.
  - Added a `PERF` overlay (FPS, frame ms, draw calls, triangles/points/lines, geometry/texture counts, quality/auto state) and a one-step auto-quality rescue when a balanced preset stays below ~30 FPS. Quality preset persists in `localStorage`; `ABYSSAL.getPerformanceInfo()` exposes the same metrics.
  - Re-verified all extracted module scripts with `node --check`; JSON parses cleanly. Browser/Chrome testing intentionally left to the user per request.

**Completed phases:** Phase 0 (audit), Phase 1 (data unification), Phase 2 (metadata enrichment: `habitable`, `constellation`, `experimental`, `seeThrough`, `duplicateOf`/`variant`), Phase 3 (toggles & UX), Phase 4 (content packs), Phase 5 (galaxy imaginary view), Phase 6 (performance & QA), Phase 7 (far-distance supercruise, `MAX_MOVE_SPEED: 250000`, `-`/`+` speed steppers, `ALIGN` / `G`), Phase 8 (3D HUD waypoint/compass arrow, nav map double-click warp, `◀ BACK` history), Phase 9 (mobile drawer tabs `NAV`/`INFO`, `100dvh`/safe-area HUD, upgraded `#mobile-touch-pad` with `⚡`/`+`/`-`/`◎`, coarse-pointer default quality, smooth canvas fade-in), plus **Multiverse & Deep-Cosmos Pack** (+12 objects: 6 real cosmological/remnant objects + 6 imaginary see-through multiverse apertures/bubbles → **482** unified objects). Final browser testing is pending on the user side.

**Newly requested (added to task list):**
- **Map overlap / local zoomed map**: In the navigation map, overlapping selectable points make selection hard. Add a zoomed-in local map view that clearly separates nearby objects/galaxies, shows the player position and heading, and allows selecting destinations. Also improve hit-testing (larger pick radius / declutter by distance). ✅ Implemented as `ZOOM MAP` / `LOCAL VIEW`.
- **Wormhole easter eggs**: Create paired wormhole entrances in two different regions; when approaching one, show an "Enter" prompt; playing a travel-through-wormhole animation teleports the camera to the paired exit (return path included). Register both as theoretical/fictional objects in the unified data. ✅ Implemented as `wormhole-alpha` / `wormhole-beta`.

## 9. Final Test Checklist (User)

Static checks passed (`node --check` on all 13 module scripts, JSON parse, 482 unique IDs, inline data matches the JSON file). Browser testing was intentionally deferred per request; use this checklist when you open the app:

1. **Boot & smooth start**: title shows "UNIVERSE EXPLORER"; canvas fades in smoothly; no console errors; registry log reports 482 unified objects.
2. **Sky toggles**: `GRID`, `CONST`, `LABELS`, `ECLIPTIC`, `NAMED` each work independently; `X-RAY` makes solids translucent and restores correctly; `GALAXY VIEW: IMAGINARY` shows scale-adaptive close-up overlays (dark-matter halo, polar distance rings, radial spokes, core cutaway, and boosted star clarity) on Milky Way and all other galaxy sectors.
3. **Atlas**: `Habitable only` filters to the 23 habitable-tagged objects; search/category tabs still work.
4. **Map**: `ZOOM MAP` / `LOCAL VIEW` shows nearby points separated, a player chevron, and labels; click selection still works in both map modes.
5. **Fast travel**: `T` locks a pointed target; `B` toggles free fast travel; the 4x–10x slider changes the multiplier; `Escape` releases.
6. **Wormholes**: approach `wormhole-alpha` or `wormhole-beta`; "Press E or Tap to enter wormhole" appears; `E` (or tapping the prompt) plays the 3D Einstein-Rosen throat tunnel traversal into the paired exit wormhole's viewpoint and emerges in the destination region; entering the other returns.
7. **Performance**: open `PERF`; check FPS, draw calls, triangles, geometry/texture counts while moving between a planet, a star system, and a galaxy. Use `QUAL` to cycle presets. If a balanced preset stays under ~30 FPS, auto-quality drops to PERFORMANCE once.
8. **Layers/content**: toggle REAL / THEORY / IMAGINARY; visit one Earth-twin, one parallel Earth, one scientific nebula/cluster/galaxy, a constellation/named-star toggle, and one of the new real/multiverse objects (e.g. `laniakea-supercluster`, `ton-618`, `mirror-cosmos-window`, `emerald-brane-bubble`).
9. **Navigation, speed & mobile**: test `SPD` `-`/`+` steppers, `FAST` supercruise + approach braking toward a distant target, `G` / `ALIGN`, `#abyssal-waypoint` on-screen/edge arrow, double-click warp on the nav map, `◀ BACK` history, and mobile (`<= 860px`) `NAV`/`INFO` drawer tabs + `#mobile-touch-pad` (`⚡`, `+`, `-`, `◎`).

*Prepared as an opinion audit + implementation log.*