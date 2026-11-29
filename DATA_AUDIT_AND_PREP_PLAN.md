# Abyssal Garden — Data & Object Audit + Preparation Plan (Opinion)

> Scope: audit of the current data/object model in `index.html`, `astronomical_data_base.json`, and `abyssal_universe_bible.md`. No code changes are proposed here; this is an opinion audit and preparation plan.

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

*Prepared as an opinion audit. No code was modified.*