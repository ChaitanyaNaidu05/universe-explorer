# UNIVERSE EXPLORER — UNIVERSE BIBLE & MASTER COSMIC DESIGN

> Canonical worldbuilding, spatial hierarchy, astronomical reference tables, and navigation architecture for **Universe Explorer**.

---

## 1. Existing Project Audit Summary (`index.html`)

An exhaustive inspection of the baseline `index.html` (4,705 lines across core shell + modules `01`–`08`) established the following baseline inventory and architectural constraints:

| Component | Baseline State | Action in Expansion |
| :--- | :--- | :--- |
| **Nacre System** | At `(0,0,0)`: `asterion`, `sere`, `pelagia` (`virel`), `cindervale`, `myr` (`sallow`), `niveus`, `orison` (`canto`, `brine`, `vesper-m`), `the-shatterbelt` (1,200 instanced + 120 Trojans), `junes-errand`, `vellum`, `the-unpaid-moon`, `surveyor-buoy-7`. | **Preserved** with exact IDs and orbits; anchored cleanly inside the Milky Way's Orion Spur sector. Fixed `junes-errand` anti-solar tail vector in rebased coordinates. |
| **Vesper's Lantern** | Red dwarf at `(950, -140, 1200)` with `emberfall` and moon `glimmer`. | **Preserved** at canonical coordinates. |
| **Twinwake** | Binary pair `twinwake-a`, `twinwake-b`, planet `bifrost-world` (`Halcyon`), megastructure `twinwake-ring` at `(-1050, 180, -350)`. Equal-radius pivot (`±9`). | **Preserved** IDs; upgraded binary pair to unequal mass-weighted barycentric orbits (`1.45 M☉` vs `0.95 M☉` aesthetic model). |
| **Exotics** | `the-quiet-engine` (`-800, 250, -1100`), `bellwether` (`850, 120, -700`), `the-seam` (`-1300, 300, 500`), `choir-of-needles` (`1600, 0, 800`), `counter-sink` (`2200, 300, -900`), `hush` (`-600, -200, -1600`). | **Preserved** IDs and locations; fixed `choir-of-needles` panel orientation bug (`dummy.lookAt` local origin vs world space); integrated with adaptive light/LOD manager. |
| **Galaxies** | Three decorative `Points` spirals inside camera-locked `skyGroup` — unreachable skybox wallpaper. | **Replaced/Upgraded** with 7 genuinely navigable, morphologically distinct 3D galaxies (barred spiral, open spiral, giant elliptical + jet, irregular barred dwarfs, interacting pair) with internal landmarks + far-field sky proxies. |
| **Spatial & Precision** | Flat `Float32` coords; `camera.far = 25000`; `FogExp2(0x03060d, 0.00018)` dimmed objects beyond ~6,000 units; unconditional `PointLight`s. | **Upgraded** to `Float64` canonical coordinates + **Floating Origin Rebasing**, adaptive near/far clipping, fog-free deep space, pooled/distance-culled `PointLight`s, and sector LOD. |

---

## 2. Coherent Four-Layer Cosmic Coordinate System

To represent planetary scales (`~1 u`), interstellar distances (`~10^3–10^4 u`), galactic diameters (`~10^4–10^5 u`), and intergalactic spans (`~10^6 u`) without WebGL `Float32` vertex jitter or Z-fighting:

### Spatial Layers & Scale Conventions
1. **Layer 1 — Planetary Systems (`0.4 u` to `320 u` local)**
   - **Solar System Compression Formula** (preserves strict monotonic ordering and actual `AU` in `physical` metadata):
     $$r_{\text{render}}(\text{AU}) = 10.0 + 26.0 \cdot (\text{AU})^{0.62}$$
   - Compact systems (`TRAPPIST-1`, `Kepler-16`, `Cygnus X-1`) use system-tuned linear/power compression documented per system while keeping exact physical `AU`, `days`, `R⊕`, and `M☉` in metadata.
2. **Layer 2 — Interstellar Neighbourhood (`1,000 u` to `35,000 u`)**
   - Nacre Frontier stays centered at `(0, 0, 0)`.
   - Solar System sits at `(4200, 120, 2600)` inside the Milky Way's Orion Spur (`~28,576 u` from Sagittarius A*, mirroring `~27,000 ly` at `~1.06 u/ly`).
   - Nearby stars (`Alpha Centauri`, `Sirius`, `TRAPPIST-1`, `Kepler-16`, `HL Tauri`, `Betelgeuse`, `Rigel`) are radially expanded around Sol for comfortable navigation while keeping true physical light-years in `physical.distanceLy`.
3. **Layer 3 — Galactic Scale (`10,000 u` to `100,000 u`)**
   - Galaxies are full 3D multi-layer structures (central core/bulge, spiral arms or triaxial halo, dark dust lanes, HII nebulae, satellite galaxies, and internal navigable destinations).
   - **Milky Way** center is `(24000, -300, -18000)` with radius `42,000 u`, placing Nacre and Sol authentically inside the Orion Spur.
4. **Layer 4 — Intergalactic Scale (`170,000 u` to `2,800,000 u`)**
   - Stored in IEEE-754 `Float64` canonical coordinates (`ctx.universe`).
   - **Floating Origin Rebasing**: Whenever `camera.position.length() > 6,000 u` or upon warp arrival, `universe.origin` rebases so `camera.position` stays close to render `(0, 0, 0)`. Sectors beyond `240,000 u` deactivate their dense meshes (`visible = false`) and render via **Far-Field Extragalactic Sky Proxies** projected onto the sky shell along exact unit vectors, cross-fading smoothly into 3D sectors on approach.
   - **Adaptive Frustum & Fog**: `camera.near` scales smoothly from `0.1` (near planets/moons) up to `6.0` (open galactic/intergalactic flight), while `camera.far` adjusts from `120,000` to `240,000`, keeping depth ratio bounded and eliminating Z-fighting. Global exponential fog is removed from deep space (`fog: false` on cosmic materials) so galaxies and jets never vanish into haze.

---

## 3. Master Destination Catalogue

Classification Legend:
- **Observed**: Confirmed real astronomical object/system.
- **Established**: Well-characterized real system/structure with measured parameters.
- **Theoretical**: Physically grounded theoretical astrophysical phenomenon or model.
- **Speculative**: Scientifically inspired engineering/mega-scale concept (or existing Nacre universe).
- **Fictional**: Original science-fiction discovery created for Universe Explorer.

| Stable ID | Name | Type | Parent System / Galaxy | Classification | Physical Distance / Semi-Major Axis | Canonical Position `(X, Y, Z)` | Rendered Scale / Radius | Viewing Distance |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **NACRE SYSTEM** | | | | | | | | |
| `asterion` | Asterion | G1V Main-Sequence Star | Nacre System / Milky Way | Fictional (Preserved) | System Anchor | `(0, 0, 0)` | `r = 6.2 u` | `32 u` |
| `sere` | Sere | Desert Rocky Planet | Nacre System | Fictional (Preserved) | `a = 18 u` (sim) | Local `a = 18 u` | `r = 1.45 u` | `8 u` |
| `pelagia` | Pelagia | Ocean Planet | Nacre System | Fictional (Preserved) | `a = 27 u` (sim) | Local `a = 27 u` | `r = 2.35 u` | `10 u` |
| `virel` | Virel | Tidal Ice Moon | Pelagia / Nacre | Fictional (Preserved) | `a = 4.5 u` (sim) | Moon of Pelagia | `r = 0.58 u` | `6 u` |
| `cindervale` | Cindervale | Volcanic Planet | Nacre System | Fictional (Preserved) | `a = 39 u` (sim) | Local `a = 39 u` | `r = 2.0 u` | `9 u` |
| `myr` | Myr | Living Terrestrial Planet | Nacre System | Fictional (Preserved) | `a = 55 u` (sim) | Local `a = 55 u` | `r = 2.6 u` | `11 u` |
| `sallow` | Sallow | Silicate Moon | Myr / Nacre | Fictional (Preserved) | `a = 5.2 u` (sim) | Moon of Myr | `r = 0.62 u` | `6 u` |
| `the-shatterbelt` | The Shatterbelt | Asteroid Belt | Nacre System | Fictional (Preserved) | `64–83 u` (sim) | Anchor `(72, 0, 0)` | `1,200` asteroids | `28 u` |
| `the-unpaid-moon` | The Unpaid Moon | Unclaimed Moonlet | Nacre System | Fictional (Preserved) | `a = 74 u` (sim) | Local `a = 74 u` | `r = 0.68 u` | `9 u` |
| `junes-errand` | June's Errand | Long-Period Comet | Nacre System | Fictional (Preserved) | `a = 84 u, e = 0.64` | Eccentric orbit | `r = 0.95 u` + tails | `22 u` |
| `niveus` | Niveus | Ice World | Nacre System | Fictional (Preserved) | `a = 90 u` (sim) | Local `a = 90 u` | `r = 2.25 u` | `10 u` |
| `orison` | Orison | Ringed Gas Giant | Nacre System | Fictional (Preserved) | `a = 135 u` (sim) | Local `a = 135 u` | `r = 5.4 u`, rings `12.2` | `23 u` |
| `canto`, `brine`, `vesper-m` | Canto, Brine, Nocturne | Gas Giant Moons | Orison / Nacre | Fictional (Preserved) | `14.5, 18.2, 22.4 u` | Moons of Orison | `r = 0.52–0.72 u` | `6 u` |
| `vellum` | Vellum | Dwarf Planet | Nacre System | Fictional (Preserved) | `a = 162 u` (sim) | Local `a = 162 u` | `r = 1.1 u` | `10 u` |
| `surveyor-buoy-7` | Surveyor Buoy 7 | Artificial Debris | Nacre System | Fictional (Preserved) | Stationed | `(-44, 6, 32)` | `r = 0.8 u` | `8 u` |
| **EXISTING NEIGHBOR SYSTEMS & EXOTICS** | | | | | | | | |
| `vespers-lantern` | Vesper's Lantern | M3V Red Dwarf | Nacre Frontier / Milky Way | Fictional (Preserved) | Frontier Star | `(950, -140, 1200)` | `r = 4.2 u` | `20 u` |
| `emberfall` / `glimmer` | Emberfall & Glimmer | Rocky World + Ice Moon | Vesper's Lantern | Fictional (Preserved) | `22 u` / `4.4 u` | Local to Vesper | `r = 1.9 / 0.55 u` | `9 / 6 u` |
| `twinwake-a` / `twinwake-b` | Twinwake Alpha & Beta | Close Binary Pair | Twinwake / Milky Way | Fictional (Preserved) | Barycentric `P = 24 d` | `(-1050, 180, -350)` | `r = 4.5 / 3.2 u` | `26 u` |
| `bifrost-world` / `twinwake-ring` | Halcyon & Harmonic Ring | Circumbinary World / Megastructure | Twinwake | Speculative (Preserved) | `42 u` / `28 u` | Local to Twinwake | `r = 2.4 u` / `R = 28 u` | `12 / 36 u` |
| `the-quiet-engine` | The Quiet Engine | Supermassive Black Hole | Deep Void / Milky Way | Speculative (Preserved) | Frontier SMBH | `(-800, 250, -1100)` | `r_s = 18 u`, disk `79 u` | `135 u` |
| `bellwether` | Bellwether | Millisecond Pulsar | Deep Void / Milky Way | Speculative (Preserved) | Frontier Pulsar | `(850, 120, -700)` | `r = 4.2 u`, jets `140 u` | `85 u` |
| `the-seam` | The Seam | Traversable Wormhole | Deep Void / Milky Way | Theoretical (Preserved) | Frontier Bridge | `(-1300, 300, 500)` | `L = 95 u` | `95 u` |
| `choir-of-needles` | Choir of Needles | Dyson Swarm | Deep Void / Milky Way | Speculative (Preserved) | 420-panel swarm | `(1600, 0, 800)` | `R = 20–42 u` | `80 u` |
| `counter-sink` | Counter-Sink | Hypothetical White Hole | Deep Void / Milky Way | Theoretical (Preserved) | Frontier Singularity | `(2200, 300, -900)` | `r = 10 u`, halo `60 u` | `85 u` |
| `hush` | Hush | Rogue Ice Planet | Deep Void / Milky Way | Speculative (Preserved) | Interstellar | `(-600, -200, -1600)` | `r = 7.5 u` | `28 u` |
| **SOLAR SYSTEM (REFERENCE)** | | | | | | | | |
| `sun` | Sun (Sol) | G2V Yellow Main-Sequence | Solar System / Milky Way | Established | `0.00 AU` (`0 ly` ref) | `(4200, 120, 2600)` | `r = 6.5 u` | `46 u` |
| `mercury` | Mercury | Terrestrial Planet | Solar System | Established | `0.387 AU` | Local `a = 24.4 u` | `r = 0.85 u` | `5.5 u` |
| `venus` | Venus | Terrestrial Planet (`177.3°` tilt) | Solar System | Established | `0.723 AU` | Local `a = 31.3 u` | `r = 1.42 u` | `7.5 u` |
| `earth` | Earth | Terrestrial Ocean World | Solar System | Established | `1.000 AU` | Local `a = 36.0 u` | `r = 1.50 u` | `8.5 u` |
| `moon` | Moon (Luna) | Natural Satellite | Earth / Solar System | Established | `384,400 km` (`0.00257 AU`) | Moon `a = 4.6 u` | `r = 0.42 u` | `4.5 u` |
| `mars` | Mars | Terrestrial Planet | Solar System | Established | `1.524 AU` | Local `a = 43.7 u` | `r = 1.05 u` | `6.5 u` |
| `solar-asteroid-belt` | Main Asteroid Belt | Asteroid Belt | Solar System | Established | `2.2–3.2 AU` | `52.4–63.5 u` | `1,300` asteroids | `32 u` |
| `ceres` | Ceres | Dwarf Planet | Solar System | Established | `2.77 AU` | Local `a = 58.9 u` | `r = 0.48 u` | `5.0 u` |
| `jupiter` | Jupiter | Gas Giant (Great Red Spot) | Solar System | Established | `5.20 AU` | Local `a = 82.3 u` | `r = 5.2 u` | `24 u` |
| `io`, `europa`, `ganymede`, `callisto` | Io, Europa, Ganymede, Callisto | Galilean Moons (`4:2:1` res.) | Jupiter / Solar System | Established | `422k–1,883k km` | `a = 7.4–15.2 u` | `r = 0.44–0.64 u` | `4.5–5.5 u` |
| `saturn` | Saturn | Ringed Gas Giant (`26.7°` tilt) | Solar System | Established | `9.57 AU` | Local `a = 115.6 u` | `r = 4.4 u`, rings `10.6` | `26 u` |
| `enceladus`, `titan` | Enceladus, Titan | Cryovolcanic / Haze Moons | Saturn / Solar System | Established | `238k / 1,222k km` | `a = 12.6 / 16.4 u` | `r = 0.38 / 0.72 u` | `4.5 / 5.5 u` |
| `uranus` | Uranus | Ice Giant (`97.8°` tilt, rings) | Solar System | Established | `19.17 AU` | Local `a = 172.5 u` | `r = 3.1 u` | `15 u` |
| `neptune` | Neptune | Ice Giant | Solar System | Established | `30.18 AU` | Local `a = 225.2 u` | `r = 3.0 u` | `14 u` |
| `kuiper-belt` | Kuiper Belt | Trans-Neptunian Belt | Solar System | Established | `30–50 AU` | `224–304 u` | `1,000` icy bodies | `52 u` |
| `pluto` / `charon` | Pluto & Charon | Dwarf Planet Binary | Solar System | Established | `39.48 AU` / `19,640 km` | `a = 263.8 u` / `2.6 u` | `r = 0.62 / 0.34 u` | `5.5 / 4.0 u` |
| **REAL STAR SYSTEMS & STELLAR DIVERSITY** | | | | | | | | |
| `alpha-centauri-a` / `b` | Alpha Centauri A & B | G2V + K1V Binary Pair | Alpha Centauri / Milky Way | Established | `4.34 ly`, `a = 23.5 AU` | `(5200, 210, 3400)` | `r = 5.4 / 4.2 u` | `40 u` |
| `proxima-centauri` | Proxima Centauri | M5.5Ve Red Flare Dwarf | Alpha Centauri | Established | `4.24 ly`, `~10,000 AU` from AB | Offset `(+160, 28, -90)` | `r = 2.5 u` | `20 u` |
| `proxima-d`, `proxima-b` | Proxima Centauri d & b | Sub-Earth / Super-Earth | Proxima Centauri | Observed | `0.029 / 0.0485 AU` | Local `a = 7.5 / 12.0 u` | `r = 0.65 / 1.05 u` | `6 / 7 u` |
| `sirius-a`, `sirius-b` | Sirius A & Sirius B | A1V + DA2 White Dwarf Binary | Sirius System / Milky Way | Established | `8.6 ly`, `a = 19.8 AU` | `(3100, -160, 4100)` | `r = 6.8 / 0.95 u` | `46 u` |
| `trappist-1` | TRAPPIST-1 (`+ b..h`) | M8V Ultra-Cool Dwarf + 7 Planets | TRAPPIST-1 / Milky Way | Established | `40.7 ly`, `0.0115–0.0619 AU` | `(6600, -320, 1900)` | Star `r = 2.6`, `7.5–26.5 u` | `38 u` |
| `kepler-16a`, `kepler-16b-star` | Kepler-16 A & B | K-Dwarf + M-Dwarf Binary | Kepler-16 / Milky Way | Established | `~245 ly`, `a = 0.224 AU` | `(8400, 650, -1400)` | `r = 3.8 / 1.9 u` | `28 u` |
| `kepler-16b` | Kepler-16b | Circumbinary Gas Giant | Kepler-16 | Observed | `a = 0.705 AU`, `228.8 d` | Local `a = 38 u` | `r = 2.6 u` | `15 u` |
| `hl-tauri` | HL Tauri | T Tauri Protostar & ALMA Disk | Taurus Region / Milky Way | Observed | `~450 ly`, disk `>100 AU` | `(9100, 940, 4600)` | `r = 3.2 u`, disk `46 u` | `64 u` |
| `betelgeuse` | Betelgeuse | M1-2 Red Supergiant | Orion Region / Milky Way | Established | `~550–650 ly` | `(10200, -680, 5200)` | `r = 16.5 u` + dust shell | `68 u` |
| `rigel` | Rigel | B8Ia Blue Supergiant | Orion Region / Milky Way | Established | `~860 ly` | `(11400, -920, 6100)` | `r = 13.0 u` + haze | `56 u` |
| `crab-pulsar` | Crab Pulsar & Remnant | Young Pulsar (`33 ms`) + Nebula | Perseus Arm / Milky Way | Established | `~6,500 ly` | `(14500, 1200, 6800)` | `r = 2.8 u`, nebula `68 u` | `84 u` |
| `cygnus-x1` | Cygnus X-1 (`+ HDE 226868`) | Stellar-Mass BH + Blue Supergiant | Cygnus Arm / Milky Way | Observed | `~7,200 ly`, `a = 0.2 AU`, `5.6 d` | `(15800, 820, -4500)` | BH disk `11 u`, Star `10 u` | `58 u` |
| `wr-124` | WR 124 (M1-67) | Wolf-Rayet Star & Ejection Shell | Sagitta / Milky Way | Observed | `~15,000–21,000 ly` | `(19200, 1450, -8200)` | `r = 4.6 u`, shell `48 u` | `72 u` |
| `sgr-1806-20` | SGR 1806-20 | Hyper-Magnetized Magnetar | Far Milky Way | Observed | `~42,000–50,000 ly` | `(28500, -520, -21400)` | `r = 3.5 u`, field `44 u` | `64 u` |
| `sagittarius-a-star` | Sagittarius A* (`+ S2, S62`) | Supermassive Black Hole (`4.3M M☉`) | Galactic Core / Milky Way | Observed | `~27,000 ly` | `(24000, -300, -18000)` | `r_s = 14 u`, disk `58 u` | `110 u` |
| **FICTIONAL & EXOTIC DISCOVERIES** | | | | | | | | |
| `the-binary-abyss` | The Binary Abyss | Binary Supermassive Black Holes | Galactic Frontier | Fictional / Inspired | Barycentric inspiral | `(-7200, 1100, -8400)` | Two `r_s = 11/8 u`, disk `96 u` | `145 u` |
| `the-glass-cathedral` | The Glass Cathedral | Prismatic Dyson Cathedral | Outer Orion Spur | Fictional | `~900` crystal facets | `(-5400, -640, 4800)` | Star `6 u`, shells `24–54 u` | `92 u` |
| `the-drowned-sun` | The Drowned Sun (`+ Bathyal, Silt`) | Nebula-Shrouded Star System | Perseus Frontier | Fictional | Multi-layer nebula | `(12400, -1800, -11200)` | `r_neb = 72 u` | `96 u` |
| `the-wandering-choir` | The Wandering Choir | Rogue Auroral Planet Convoy | Interstellar Drift | Fictional | 5 co-moving rogue worlds | `(-14200, 2200, 9600)` | Span `78 u` | `86 u` |
| `the-pelagic-nursery` | The Pelagic Nursery | Star-Forming Pillar Nebula | Carina–Orion Arm | Fictional / Inspired | Gas pillars + protostars | `(16800, -1100, 12400)` | Span `140 u` | `135 u` |
| `the-impossible-orbit` | The Impossible Orbit | Figure-Eight Tri-Star & Rosette World | Outer Halo | Fictional | Choreographed 3-body | `(-11800, -1400, -16200)` | Span `68 u` | `88 u` |
| `the-cold-threshold` | The Cold Threshold | Tidal Disruption Event / Rogue BH | Outer Halo | Theoretical / Fictional | Parabolic debris stream | `(32000, 4200, 16500)` | Span `92 u` | `105 u` |
| `the-silent-observatory` | The Silent Observatory | Abandoned Intergalactic Array | Local Group Void | Fictional | Deep intergalactic | `(-48000, 9500, 62000)` | Span `110 u` | `115 u` |
| **GALAXIES & EXTRAGALACTIC LANDMARKS** | | | | | | | | |
| `milky-way` | Milky Way | Barred Spiral Galaxy (`SBbc`) | Local Group | Established | `~105,000 ly` dia; `27,000 ly` to core | `(24000, -300, -18000)` | `R = 42,000 u` | `62,000 u` |
| `lmc` | Large Magellanic Cloud | Barred Irregular Dwarf (`SB(s)m`) | Local Group | Established | `~163,000 ly`, `32,200 ly` dia | `(-95000, -82000, 105000)` | `R = 12,000 u` | `20,000 u` |
| `tarantula-nebula` | Tarantula Nebula (30 Doradus) | Hyper-Giant Starburst Region | LMC | Established | `~163,000 ly` | Inside LMC | `R = 1,400 u` | `2,200 u` |
| `smc` | Small Magellanic Cloud | Dwarf Irregular (`SB(s)m pec`) | Local Group | Established | `~200,000 ly`, `18,900 ly` dia | `(-128000, -96000, 126000)` | `R = 7,500 u` | `14,000 u` |
| `andromeda-m31` | Andromeda Galaxy (M31) | Giant Tilted Spiral (`SAB(s)b`) | Local Group | Established | `~2.54 Mly`, `152–220 kly` dia | `(420000, 140000, -680000)` | `R = 48,000 u` | `68,000 u` |
| `andromeda-core` | M31 Double Nucleus Core | Supermassive Galactic Bulge | Andromeda (M31) | Established | `~2.54 Mly` | `(420000, 140000, -680000)` | `R = 3,800 u` | `6,400 u` |
| `m32-satellite` | Messier 32 | Compact Elliptical Satellite | Andromeda (M31) | Established | `~2.49 Mly` | Offset M31 `(+16000, -8000, +14000)` | `R = 3,200 u` | `6,200 u` |
| `m110-satellite` | Messier 110 | Dwarf Elliptical Satellite | Andromeda (M31) | Established | `~2.69 Mly` | Offset M31 `(-24000, +15000, -18000)` | `R = 4,400 u` | `8,000 u` |
| `triangulum-m33` | Triangulum Galaxy (M33) | Open Spiral Galaxy (`SA(s)cd`) | Local Group | Established | `~2.73–3.0 Mly`, `60,000 ly` dia | `(540000, 65000, -760000)` | `R = 22,000 u` | `34,000 u` |
| `ngc-604` | NGC 604 | Giant Extragalactic HII Region | Triangulum (M33) | Established | `~2.73 Mly` | Inside M33 NE arm | `R = 900 u` | `1,600 u` |
| `the-fractured-galaxy` | The Fractured Galaxy | Interacting Tidal Merger Pair | Intergalactic Void | Fictional | Colliding spiral pair | `(-640000, 190000, -520000)` | Span `64,000 u` | `52,000 u` |
| `messier-87` | Messier 87 (Virgo A) | Supergiant Elliptical (`E+0-1 pec`) | Virgo Cluster | Established | `~54–55 Mly`, `120–132 kly` dia | `(-1400000, -350000, -2400000)` | `R = 38,000 u`, jet `32,000 u` | `56,000 u` |
| `m87-star` | M87* | Supermassive Black Hole (`6.5B M☉`) | Messier 87 Core | Observed | `~55 Mly`, shadow `~38B km` | `(-1400000, -350000, -2400000)` | `r_s = 22 u`, asymmetric ring + jet | `145 u` |

---

## 4. Stellar System & Binary Mechanics Catalogue

### Unequal-Mass Barycentric Orbits
For binary stars with masses $M_1, M_2$, total semi-major axis $a$, and orbital period $P$:
$$r_1 = a \cdot \frac{M_2}{M_1 + M_2}, \qquad r_2 = a \cdot \frac{M_1}{M_1 + M_2}, \qquad \omega_2 = \omega_1 + \pi$$
Both stars solve the same Keplerian anomaly $(E, e, i, \omega, \Omega)$ around their shared barycenter `(0,0,0)` in opposite phases. Circumbinary planets orbit strictly outside the Holman–Wiegert dynamical stability threshold ($a_p > 2.4\,a_{\text{bin}}$).

1. **Solar System (`sun`)**: 1 star (G2V), 8 major planets + Ceres + Pluto-Charon + 7 major moons (`Moon`, `Io`, `Europa`, `Ganymede`, `Callisto`, `Enceladus`, `Titan`) + Main Asteroid Belt + Kuiper Belt. Actual periods (`88 d` to `90,560 d`) and eccentricities/inclinations (`Mercury e=0.206, i=7.0°`, `Pluto e=0.249, i=17.16°`, `Venus tilt 177.3°`, `Uranus tilt 97.8°`).
2. **Alpha Centauri (`alpha-centauri`)**: 3 stars. `A` ($1.10 M_\odot$, G2V) & `B` ($0.91 M_\odot$, K1V) orbit shared barycenter (`a = 23.5 AU`, `e = 0.518`, `P = 29,187 d = 79.9 yr`, mass split `0.453 / 0.547`). `Proxima Centauri` ($0.12 M_\odot$, M5.5Ve) sits in wide outer hierarchy hosting `Proxima d` (`0.029 AU`, `5.12 d`) and `Proxima b` (`0.0485 AU`, `11.19 d`).
3. **TRAPPIST-1 (`trappist-1`)**: 1 ultra-cool M8V dwarf ($0.09 M_\odot$) + 7 rocky/temperate planets (`b, c, d, e, f, g, h`) at `0.0115–0.0619 AU`, periods `1.51, 2.42, 4.05, 6.10, 9.21, 12.35, 18.77 d`, near-resonant chain `24:15:9:6:4:3:2`.
4. **Sirius (`sirius-system`)**: 2 stars. `Sirius A` ($2.06 M_\odot$, A1V) & `Sirius B` ($1.00 M_\odot$, DA2 white dwarf) orbiting shared barycenter (`a = 19.8 AU`, `e = 0.59`, `P = 18,310 d = 50.13 yr`, mass split `0.327 / 0.673`).
5. **Kepler-16 (`kepler-16`)**: 2 stars + 1 circumbinary planet. `Kepler-16A` ($0.69 M_\odot$) & `Kepler-16B` ($0.20 M_\odot$) orbit barycenter (`a = 0.224 AU`, `e = 0.16`, `P = 41.08 d`, mass split `0.225 / 0.775`); `Kepler-16b` orbits outside stability zone (`a = 0.705 AU`, `P = 228.78 d`).
6. **Cygnus X-1 (`cygnus-x1`)**: 1 blue supergiant (`HDE 226868`, `~40 M☉`) + 1 stellar-mass black hole (`~21.2 M☉`) orbiting barycenter (`a = 0.2 AU`, `P = 5.6 d`, mass split `0.346 / 0.654`) with Roche-lobe plasma stream feeding the X-ray accretion disk.
7. **Nacre (`asterion`)** & **Twinwake (`twinwake-a/b`)** & **Vesper's Lantern (`vespers-lantern`)**: All preserved and integrated; Twinwake upgraded to mass-weighted barycentric motion (`1.45 M☉ / 0.95 M☉`).

---

## 5. Galactic Morphology Catalogue

| Galaxy | Classification | Physical Size / Distance | Rendered Dimensions & Tilt | Distinct Procedural Visuals | Internal Destinations |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Milky Way** | Barred Spiral (`SBbc`) | `~105 kly` dia; `27 kly` to core | `R = 42,000 u`, slight disk tilt | Central peanut/bar bulge, 4 logarithmic arms, dark dust filaments, cyan/magenta HII knots | `Nacre`, `Solar System`, `Sagittarius A*`, `Cygnus X-1`, `Crab Pulsar`, `WR 124`, `SGR 1806-20`, `Pelagic Nursery` |
| **Large Magellanic Cloud** | Barred Irregular (`SB(s)m`) | `~32.2 kly`; `163 kly` | `R = 12,000 u`, inclined irregular | Asymmetric offset stellar bar, clumpy blue-white star clouds, prominent crimson-cyan **Tarantula Nebula** | `tarantula-nebula` |
| **Small Magellanic Cloud** | Dwarf Irregular (`SB(s)m pec`) | `~18.9 kly`; `200 kly` | `R = 7,500 u`, elongated tidal warp | Uneven clumpy distribution + faint stellar bridge trailing toward LMC | `smc` |
| **Andromeda (M31)** | Giant Spiral (`SAB(s)b`) | `152–220 kly`; `2.54 Mly` | `R = 48,000 u`, `77°` tilted edge profile | Luminous golden-white bulge, tightly wound dusty spiral ring, cool blue outer star-forming ring, `M32` & `M110` satellites | `andromeda-core`, `m32-satellite`, `m110-satellite` |
| **Triangulum (M33)** | Open Spiral (`SA(s)cd`) | `~60 kly`; `2.73–3.0 Mly` | `R = 22,000 u`, face-on/moderate tilt | Minimal central core, loose flocculent spiral arms packed with rose/cyan HII clouds | `ngc-604` |
| **The Fractured Galaxy** | Interacting Merger Pair | Fictional | Span `64,000 u`, twin skewed planes | Two off-axis colliding nuclei, sweeping tidal star tails, shock-heated magenta/gold starburst bridge | `the-fractured-galaxy` |
| **Messier 87** | Giant Elliptical (`E+0-1 pec`) | `120–132 kly`; `54–55 Mly` | `R = 38,000 u`, smooth triaxial 3D halo | Smooth golden-amber old-star spheroid (zero spiral arms), globular cluster halo, **32,000 u relativistic plasma jet** | `m87-star` |

---

## 6. Guided Navigation Routes

1. **Grand Cosmic Journey (Real & Home Progression)**:
   `Nacre (Asterion)` → `Earth (Solar System)` → `Saturn` → `Alpha Centauri` → `TRAPPIST-1` → `Kepler-16` → `Cygnus X-1` → `Sagittarius A*` → `Milky Way` → `Large Magellanic Cloud` → `Andromeda (M31)` → `Triangulum (M33)` → `Messier 87` → `M87*`.
2. **Exotic & Imaginary Expedition (Speculative & Fictional Wonders)**:
   `The Shatterbelt` → `The Quiet Engine` → `Bellwether` → `The Seam` → `Choir of Needles` → `Counter-Sink` → `The Glass Cathedral` → `The Binary Abyss` → `The Drowned Sun` → `The Pelagic Nursery` → `The Impossible Orbit` → `The Wandering Choir` → `The Cold Threshold` → `The Silent Observatory` → `The Fractured Galaxy`.

---

## 7. Scientific Bibliography & Reference Sources

1. **NASA Space Science Data Coordinated Archive (NSSDCA) — Planetary Fact Sheet (Metric & Ratio to Earth)**
   - URLs: <https://nssdc.gsfc.nasa.gov/planetary/factsheet/planetfact_ratio.html>, <https://nssdc.gsfc.nasa.gov/planetary/factsheet/planetfact_metric.html>, <https://nssdc.gsfc.nasa.gov/planetary/factsheet/asteroidfact.html>
   - Facts used: Semi-major axes in AU (`0.387, 0.723, 1.000, 1.524, 2.77 [Ceres], 5.20, 9.57, 19.17, 30.18, 39.48 [Pluto]`), orbital periods (`88.0 d` to `90,560 d`), eccentricities, inclinations (`Mercury 7.0°`, `Pluto 17.16°`), axial tilts (`Venus 177.3°`, `Saturn 26.7°`, `Uranus 97.8°`), Moon parameters (`384,400 km`, `27.322 d`, `e=0.0549`, `i=5.145°`), Galilean moons `4:2:1` resonance, Titan & Enceladus orbits, Pluto-Charon (`19,640 km`, `6.387 d`).
2. **NASA Science — Solar System & Galaxies Overview**
   - URLs: <https://science.nasa.gov/solar-system/>, <https://science.nasa.gov/universe/galaxies/milky-way/>, <https://science.nasa.gov/universe/galaxies/andromeda-galaxy-m31/>, <https://science.nasa.gov/universe/black-holes/m87/>
   - Facts used: Main Asteroid Belt (`2.2–3.2 AU`), Kuiper Belt (`30–50 AU`), Milky Way barred spiral structure and `~100–105 kly` main disk, Andromeda (`~2.54 Mly`, `M32`/`M110` satellites), M87 giant elliptical in Virgo Cluster (`~54–55 Mly`, `~15,000` globular clusters, relativistic jet).
3. **NASA Exoplanet Archive & Exoplanet Catalog**
   - URLs: <https://exoplanetarchive.ipac.caltech.edu/>, <https://science.nasa.gov/exoplanet-catalog/kepler-16-b/>, <https://science.nasa.gov/universe/stars/alpha-centauri/>
   - Facts used: TRAPPIST-1 seven planets (`b–h`, `0.0115–0.0619 AU`, `1.51–18.77 d`, `24:15:9:6:4:3:2` near-resonant chain, `~40.7 ly`), Kepler-16 (`0.69 M☉ + 0.20 M☉`, `a_bin = 0.224 AU`, `41.1 d`; Kepler-16b `0.705 AU`, `228.8 d`, `~245 ly`), Alpha Centauri A/B (`1.10 / 0.91 M☉`, `a = 23.5 AU`, `79.9 yr`, `4.34 ly`) and Proxima Centauri (`0.12 M☉`, `4.24 ly`, `~8,700–13,000 AU` separation, Proxima b `0.0485 AU` / `11.19 d`, Proxima d `0.029 AU` / `5.12 d`).
4. **European Southern Observatory (ESO) & ALMA**
   - URLs: <https://www.eso.org/public/news/eso1907/>, <https://www.eso.org/public/news/eso2208/>, <https://www.eso.org/public/news/eso1436/>, <https://www.eso.org/public/news/eso1640/>
   - Facts used: EHT direct imaging & magnetic polarization of M87* and Sagittarius A*, HL Tauri ALMA concentric ringed protoplanetary disk (`~450 ly`, `>100 AU`), Triangulum Galaxy M33 (`~2.73–3.0 Mly`, `60 kly` dia, NGC 604), LMC (`~163 kly`) & SMC (`~200 kly`) 3D/dust surveys.
5. **Event Horizon Telescope (EHT) Collaboration**
   - URLs: <https://eventhorizontelescope.org/press-release-april-10-2019>, <https://eventhorizontelescope.org/event-horizon-telescope-maps-twisting-magnetic-fields-near-the-supermassive-binary-black-hole-candidate-oj287>
   - Facts used: Sgr A* mass (`~4.3 million M☉`, `~27,000 ly`), M87* mass (`~6.5 billion M☉`, `~55 Mly`, Doppler-brightened crescent & jet), twisting magnetic fields in binary SMBH candidates (inspiration for *The Binary Abyss*).
6. **LIGO Laboratory Caltech (GW150914)**
   - URL: <https://www.ligo.caltech.edu/news/ligo20160211>
   - Facts used: Binary black hole inspiral, merger chirp, and ringdown dynamics (scientific inspiration for *The Binary Abyss* optional inspiral mode).
7. **IAU / Stellar & High-Energy Astrophysics References**
   - URLs: <https://www.iau.org/public/themes/measuring_the_universe/>, <https://science.nasa.gov/mission/nustar/nustars-first-view-of-high-energy-x-ray-universe/>
   - Facts used: Cygnus X-1 (`~21.2 M☉` BH + `~40 M☉` HDE 226868, `5.6 d`, `~0.2 AU`, `~7,200 ly`), Sirius A/B (`2.06 / 1.00 M☉`, `a = 19.3–19.8 AU`, `e = 0.59`, `50.1 yr`, `8.6 ly`), WR 124 (`~15–21 kly`, M1-67), Betelgeuse (`~550–650 ly`), Rigel (`~860 ly`), Crab Pulsar (`~6,500 ly`, `33 ms`), SGR 1806-20 (`~42–50 kly`, `7.55 s`).

---

## 8. Version 2.0 — Layered Cosmology, SDO Stars & Multi-View Galaxies

Following live visual review of v1.0, **Universe Explorer v2.0** separates observed astronomy from theoretical and fictional objects, stores verified catalog data in [`astronomical_data_base.json`](file:///c:/Users/chait/Projects/galaxy_visuals/astronomical_data_base.json), upgrades stellar and relativistic shaders, and eliminates startup blocking.

### 8.1 Curated Reference Dataset & Layer Architecture
- **Persisted Data Store**: [`astronomical_data_base.json`](file:///c:/Users/chait/Projects/galaxy_visuals/astronomical_data_base.json) records verified parameters and source URLs (`12` bibliography entries) covering the Solar System (`solarSystem`), `11` real star/exoplanet systems (`realStarAndExoplanetSystems`), `8` real extreme stellar/compact systems + `10` real galaxies (`realExtremeAndGalaxies`), and `5` relativistic theoretical systems (`theoreticalSystems`).
- **Three-Layer Visibility Model (`ctx.universe.layers`)**:
  - **`REAL` (`real: true` by default)**: Launches cleanly in the Solar System (`(4200, 120, 2600)`) showing only observed/established astronomical objects.
  - **`THEORY` (`theoretical: false` by default)**: Reveals general-relativistic and astrophysical models (`morris-thorne-throat`, `gargantua-blanet-system`, `the-seam`, `counter-sink`, `the-cold-threshold`).
  - **`IMAGINARY` (`imaginary: false` by default)**: Reveals the preserved Nacre Frontier (`asterion` at `(0, 0, 0)`), `vespers-lantern`, `twinwake-a/b`, sci-fi exotics, and `the-fractured-galaxy`. Warping to a destination automatically activates its required layer.
- **Instant First-Frame Startup**: Only the Solar System uses `eagerBake: true` for procedural canvas textures; distant planetary systems initialize immediately with base-colored materials and queue `body.ensureBaked()` (`1` planet/frame via `universe.queueHydration()`) when their sector first enters visibility range.

### 8.2 SDO-Calibrated Stars & Stardroid Celestial Overlay
- **Photosphere & Corona (`createStar`)**: Replaces detached torus rings with convective FBM granulation, magnetic sunspot darkening, quadratic limb darkening ($I(\mu) = 1 - 0.52(1-\mu) - 0.24(1-\mu)^2$), subtle chromospheric rim glow, close-hugging `TubeGeometry` prominence arches, and a smooth additive radial coronal streamer + diffraction spike billboard (`sharedCoronaGeo`). Every `PointsMaterial` uses circular sprite texture `glowDotTex` so background/nebula particles never render as squares.
- **Stardroid Celestial Grid (`stardroid-celestial-grid`)**: Renders a 54,000-u celestial sphere of Right Ascension meridians, Declination parallels (`-60°` to `+60°`), `23.44°`-tilted Ecliptic ring, and iconic constellation asterisms (Orion, Ursa Major, Cassiopeia, Cygnus, Crux), toggled by the `SKY GRID` HUD button.

### 8.3 v2.0 Expanded Catalogue & Multi-Angle Views

| Stable ID | Name | Layer | Type / Morphology | Canonical Position `(X, Y, Z)` | Key Physical Facts & View Presets |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `albireo-a` / `albireo-b` | Albireo A & B | `real` | K2II Amber Giant + B8Ve Sapphire Binary | `(7100, 490, 3800)` | `~430 ly`; `5.0 M☉` + `3.7 M☉` contrast pair |
| `55-cancri-a` (`e, b, c, f, d`) | 55 Cancri (Copernicus) | `real` | G8V + Lava Super-Earth (`e`) + 4 Giants | `(5850, -520, 5400)` | `41.0 ly`; `55-cancri-e` at `0.0154 AU` (`0.737 d`) |
| `hd-189733` (`hd-189733b`) | HD 189733 & HD 189733 b | `real` | K1.5V + Cobalt Hot Jupiter | `(4800, 620, 7200)` | `64.5 ly`; planet at `0.031 AU` (`2.219 d`) |
| `51-pegasi` (`51-pegasi-b`) | 51 Pegasi (Helvetios) & Dimidium | `real` | G2IV + Hot Jupiter | `(3900, -480, 5900)` | `50.6 ly`; planet at `0.052 AU` (`4.23 d`) |
| `hr-8799` (`e, d, c, b`) | HR 8799 System | `real` | F0V + 4 Directly Imaged Super-Jupiters | `(7900, -820, 6700)` | `133 ly`; wide resonant orbits (`16.4–68.0 AU`) |
| `kepler-47a` / `b-star` (`b, d, c`) | Kepler-47 Multi-Planet Binary | `real` | G2V + M3V Binary (`7.45 d`) + 3 Circumbinary Planets | `(11200, 1100, -2900)` | `~3,340 ly`; `a_bin = 0.081 AU`, planets `0.296–0.964 AU` |
| `kepler-186` (`kepler-186f`) | Kepler-186 & Kepler-186f | `real` | M1V + Habitable-Zone Earth-Sized Exoplanet | `(9600, -450, 2100)` | `582 ly`; `0.432 AU`, `129.9 d` |
| `psr-b1257-12` (`draugr`, `poltergeist`, `phobetor`) | PSR B1257+12 (Lich) | `real` | 6.22-ms Millisecond Pulsar + 3 Planets | `(13200, 1450, 3200)` | `~2,300 ly`; orbits at `0.19, 0.36, 0.46 AU` |
| `morris-thorne-throat` | Morris–Thorne Spacetime Throat | `theoretical` | Spherical Traversable Wormhole | `(14600, -950, -13500)` | Refracted/lensing GLSL throat + Einstein ring |
| `gargantua-blanet-system` (`acheron-isco`, `torus-shepherd`) | Gargantua-Class Relativistic Horizon | `theoretical` | Spinning Kerr SMBH + 2 ISCO Blanets | `(-18500, 1400, -19800)` | Arched over/under lensing + relativistic blanets |
| `centaurus-a` | Centaurus A (NGC 5128) | `real` | Active Radio Elliptical + Warped Dust Lane + Jets | `(-480000, -220000, -880000)` | `~12 Mly`; views: `DUST BAND VIEW`, `JET AXIS` |
| `sombrero-m104` | Sombrero Galaxy (M104) | `real` | Edge-On Unbarred Spiral / Luminous Bulge | `(880000, -180000, -1450000)` | `~31 Mly`; views: `SOMBRERO EDGE`, `TOP-DOWN RING` |
| `whirlpool-m51` | Whirlpool Galaxy (M51) | `real` | Grand-Design Spiral + Companion NGC 5195 | `(1180000, 290000, -1620000)` | `~31 Mly`; views: `FACE-ON SPIRAL`, `COMPANION BRIDGE` |
| `hoags-object` | Hoag's Object | `real` | Ring Galaxy (`(RP)E0`) | `(1950000, 480000, -2950000)` | `~600 Mly`; views: `RING FACE-ON`, `OBLIQUE RING` |

Multi-angle camera presets (`views`) are also exposed in the Object Inspector for `milky-way` (`TOP-DOWN`, `EDGE-ON`, `ORION OBLIQUE`), `andromeda-m31` (`TILTED (77°)`, `FACE-ON`, `DUST EDGE`), `triangulum-m33` (`FACE-ON`, `LOW ANGLE`), and `messier-87` (`HALO & JET`, `JET SPINE`, `M87* CORE`), alongside three Guided Tours (`Real Cosmos Tour`, `Relativistic & Theoretical`, `Imaginary & Nacre Tour`).

---

*Note on Scientific Distinction*: All black-hole gravitational lensing, Morris–Thorne wormhole refraction, relativistic Doppler beaming, accretion turbulence, and binary inspiral animations are real-time procedural WebGL approximations for scientific visualization, not numerical general-relativistic ray-traced simulations. Compressed render distances are explicitly separated from preserved `physical` measurements in all UI panels.
