const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const dbPath = path.join(root, 'astronomical_data_base.json');
const indexPath = path.join(root, 'index.html');

const NEW_OBJECTS = [
  {
    id: 'haumea', name: 'Haumea', type: 'Kuiper Belt Dwarf Planet', category: 'Other discoveries',
    system: 'Solar System', galaxy: 'Milky Way', credibility: 'Established', layer: 'real',
    physical: { semiMajorAxisAU: 43.1, periodDays: 103730, inclinationDeg: 28.2, equatorialDiameterKm: 1740, rotationPeriodHours: 4.0 },
    localOffset: [278, 12, -45], viewDistance: 5.5, viewOffset: [0.52, 0.28, 0.8],
    sources: ['https://science.nasa.gov/dwarf-planets/haumea/'],
    description: 'Fast-spinning, elongated Kuiper Belt dwarf planet completing a full rotation every ~4 hours, accompanied by two moons and a faint ring.',
    facts: ['Average distance: ~43.1 AU (~6.5 billion km)', 'Orbital period: ~284 Earth years · Inclination: 28°', 'Equatorial diameter: ~1,740 km · Rotation: ~4 hours'],
    tags: ['solar system', 'dwarf planet', 'kuiper belt', 'haumea', 'real']
  },
  {
    id: 'makemake', name: 'Makemake', type: 'Kuiper Belt Dwarf Planet', category: 'Other discoveries',
    system: 'Solar System', galaxy: 'Milky Way', credibility: 'Established', layer: 'real',
    physical: { semiMajorAxisAU: 45.8, periodDays: 111845, diameterKm: 1430 },
    localOffset: [-288, -18, 62], viewDistance: 5.5, viewOffset: [0.52, 0.28, 0.8],
    sources: ['https://science.nasa.gov/dwarf-planets/makemake/'],
    description: 'Bright, reddish Kuiper Belt dwarf planet covered in frozen methane and ethane, orbiting 45.8 AU from the Sun.',
    facts: ['Average distance: 45.8 AU (~6.8 billion km)', 'Diameter: ~1,430 km', 'Sunlight travel time: 6 hours 20 minutes'],
    tags: ['solar system', 'dwarf planet', 'kuiper belt', 'makemake', 'real']
  },
  {
    id: 'eris', name: 'Eris', type: 'Scattered-Disc Dwarf Planet', category: 'Other discoveries',
    system: 'Solar System', galaxy: 'Milky Way', credibility: 'Established', layer: 'real',
    physical: { semiMajorAxisAU: 67.69, periodDays: 203645, eccentricity: 0.44, rotationPeriodHours: 25.9 },
    localOffset: [365, 95, 110], viewDistance: 6.0, viewOffset: [0.52, 0.28, 0.8],
    sources: ['https://science.nasa.gov/dwarf-planets/eris/'],
    description: 'Massive distant dwarf planet in a highly inclined, eccentric 557-year orbit extending far beyond the Kuiper Belt, accompanied by its moon Dysnomia.',
    facts: ['Semi-major axis: 67.69 AU · Eccentricity: 0.44', 'Orbital period: 557 Earth years · Day length: 25.9 hours', 'Nearly the same size as Pluto (~2,400 km diameter)'],
    tags: ['solar system', 'dwarf planet', 'eris', 'scattered disc', 'real']
  },
  {
    id: 'jwst-l2', name: 'James Webb Space Telescope (L2)', type: 'Infrared Space Observatory', category: 'Other discoveries',
    system: 'Solar System', galaxy: 'Milky Way', credibility: 'Established', layer: 'real',
    physical: { semiMajorAxisAU: 1.01, distanceFromEarthKm: 1500000, periodDays: 365.25 },
    localOffset: [33.8, 0.2, 15.8], viewDistance: 4.0, viewOffset: [0.45, 0.3, 0.84],
    sources: ['https://science.nasa.gov/mission/webb/'],
    description: 'NASA/ESA/CSA flagship infrared observatory orbiting the Sun-Earth second Lagrange point (L2), 1.5 million km beyond Earth.',
    facts: ['Launched: December 25, 2021', 'Orbit: Halo orbit around Sun-Earth L2 (~1.5 million km from Earth)', 'Observes the early Universe, exoplanet atmospheres, and star-forming nebulae'],
    tags: ['solar system', 'spacecraft', 'telescope', 'jwst', 'l2', 'real']
  },
  {
    id: 'voyager-1', name: 'Voyager 1', type: 'Interstellar Space Probe', category: 'Other discoveries',
    system: 'Solar System', galaxy: 'Milky Way', credibility: 'Established', layer: 'real',
    physical: { distanceKm: 25902000000, distanceLightDays: 1.0 },
    localOffset: [340, 145, -210], viewDistance: 4.5, viewOffset: [0.45, 0.3, 0.84],
    sources: ['https://science.nasa.gov/mission/voyager/voyager-1/'],
    description: 'The farthest human-made spacecraft, launched in 1977, which crossed into interstellar space in August 2012.',
    facts: ['Entered interstellar space in August 2012', 'Flew by Jupiter (1979) and Saturn (1980)', 'Carries the Voyager Golden Record'],
    tags: ['solar system', 'spacecraft', 'voyager', 'interstellar', 'real']
  },
  {
    id: 'voyager-2', name: 'Voyager 2', type: 'Interstellar Space Probe', category: 'Other discoveries',
    system: 'Solar System', galaxy: 'Milky Way', credibility: 'Established', layer: 'real',
    physical: { distanceAU: 143.05, speedAUPerYear: 3.1 },
    localOffset: [-280, -185, 240], viewDistance: 4.5, viewOffset: [0.45, 0.3, 0.84],
    sources: ['https://science.nasa.gov/mission/voyager/voyager-2/'],
    description: 'The only spacecraft to visit all four giant planets (Jupiter, Saturn, Uranus, and Neptune), now sampling the interstellar medium beyond the heliopause.',
    facts: ['Distance: ~143 AU from Earth, escaping at ~3.1 AU/year', 'Crossed the heliopause into interstellar space in November 2018', 'Visited Jupiter (1979), Saturn (1981), Uranus (1986), Neptune (1989)'],
    tags: ['solar system', 'spacecraft', 'voyager', 'interstellar', 'real']
  },
  {
    id: 'parker-solar-probe', name: 'Parker Solar Probe', type: 'Heliophysics Solar Probe', category: 'Other discoveries',
    system: 'Solar System', galaxy: 'Milky Way', credibility: 'Established', layer: 'real',
    physical: { semiMajorAxisAU: 0.388, perihelionMilesFromSurface: 3800000, maxSpeedMph: 430000 },
    localOffset: [12.5, 0.8, 9.2], viewDistance: 4.0, viewOffset: [0.45, 0.3, 0.84],
    sources: ['https://science.nasa.gov/mission/parker-solar-probe/'],
    description: "NASA spacecraft built to 'touch the Sun,' flying directly through the solar corona at up to 430,000 mph — the fastest human-made object in history.",
    facts: ['Closest approach: ~3.8 million miles from the solar surface', 'Peak velocity: ~430,000 mph (~692,000 km/h)', "First spacecraft to fly through the Sun's upper atmosphere (corona)"],
    tags: ['solar system', 'spacecraft', 'parker solar probe', 'sun', 'real']
  },
  {
    id: 'bennu-osiris-rex', name: '101955 Bennu (OSIRIS-REx Target)', type: 'Carbonaceous Near-Earth Asteroid', category: 'Asteroids',
    system: 'Solar System', galaxy: 'Milky Way', credibility: 'Established', layer: 'real',
    physical: { semiMajorAxisAU: 1.126, eccentricity: 0.2037, inclinationDeg: 6.03, diameterM: 490, rotationPeriodHours: 4.3 },
    localOffset: [37.4, 2.2, -11.5], viewDistance: 4.0, viewOffset: [0.5, 0.25, 0.82],
    sources: ['https://science.nasa.gov/mission/osiris-rex/'],
    description: "Carbon-rich, rubble-pile near-Earth asteroid sampled by NASA's OSIRIS-REx mission, which returned pristine surface regolith to Earth in September 2023.",
    facts: ['Semi-major axis: 1.126 AU · Eccentricity: 0.2037 · Inclination: 6.03°', 'Mean diameter: ~490 m · Rotation period: 4.3 hours', 'Active asteroid observed ejecting surface particles'],
    tags: ['solar system', 'asteroid', 'bennu', 'osiris-rex', 'real']
  },
  {
    id: 'wasp-121b', name: 'WASP-121 b (Tylos)', type: 'Ultrahot Jupiter Exoplanet', category: 'Planets',
    system: 'WASP-121', galaxy: 'Milky Way', credibility: 'Observed', layer: 'real',
    canonical: [9800, -1150, 7900], viewDistance: 12, viewOffset: [0.52, 0.26, 0.81],
    physical: { semiMajorAxisAU: 0.02596, periodDays: 1.27, massJupiter: 1.157 },
    sources: ['https://science.nasa.gov/exoplanet-catalog/wasp-121-b/'],
    description: 'Tidally locked ultrahot Jupiter orbiting an F-type star every 1.27 days, with stratospheric temperatures high enough to vaporize heavy metals.',
    facts: ['Orbital period: 1.27 days · Semi-major axis: 0.02596 AU', 'Mass: 1.157 Jupiter masses · Announced 2016', 'Hubble observed dynamic weather and vaporized metals in its stratosphere'],
    tags: ['exoplanet', 'hot jupiter', 'wasp-121b', 'tylos', 'real']
  },
  {
    id: 'pds-70', name: 'PDS 70 (Protoplanetary System)', type: 'Young T Tauri Star & Transition Disk', category: 'Stars',
    system: 'PDS 70', galaxy: 'Milky Way', credibility: 'Observed', layer: 'real',
    canonical: [10800, 1280, -6400], viewDistance: 68, viewOffset: [0.28, 0.56, 0.78],
    physical: { distanceLy: 370, massSolar: 0.76, ageMyr: 5.4, diskRadiusAU: 140 },
    sources: ['https://www.eso.org/public/archives/releases/sciencepapers/eso1821/eso1821b.pdf'],
    description: '5.4-million-year-old T Tauri star in Centaurus hosting two directly imaged forming protoplanets (PDS 70 b and PDS 70 c) inside a 140-AU transition disk.',
    facts: ['Distance: ~370 light-years · Mass: 0.76 M☉ · Age: ~5.4 Myr', 'PDS 70 b (~20.8 AU) was the first directly imaged protoplanet', 'PDS 70 c (~34.3 AU) hosts an ALMA-detected moon-forming circumplanetary disk'],
    tags: ['star', 'protoplanetary disk', 'pds 70', 'exoplanets', 'real']
  },
  {
    id: 'carina-nebula', name: 'Carina Nebula (NGC 3372)', type: 'Giant Star-Forming Emission Nebula', category: 'Nebulae',
    system: 'Carina Arm', galaxy: 'Milky Way', credibility: 'Established', layer: 'real',
    canonical: [21500, -1800, 14200], viewDistance: 11500, viewOffset: [0.35, 0.35, 0.87], seeThrough: true,
    physical: { distanceLy: 7500, distancePc: 2300 },
    sources: ['https://science.nasa.gov/asset/hubble/carina-nebula-2/'],
    description: "Enormous southern star-forming nebula in Carina housing the Keyhole Nebula, Eta Carinae, and the JWST-imaged 'Cosmic Cliffs' of NGC 3324.",
    facts: ['Distance: ~7,500 light-years (2,300 parsecs)', 'Constellation: Carina', 'Home to massive OB stars, the Keyhole Nebula, and NGC 3324 Cosmic Cliffs'],
    tags: ['nebula', 'carina', 'ngc 3372', 'jwst', 'hubble', 'real']
  },
  {
    id: 'great-attractor', name: 'The Great Attractor (Norma Basin)', type: 'Gravitational Supercluster Focal Basin', category: 'Regions',
    system: 'Laniakea', galaxy: 'Intergalactic', credibility: 'Established', layer: 'real',
    canonical: [46000, 14500, -64000], viewDistance: 2600, seeThrough: true,
    physical: { distanceMly: 200 },
    sources: ['https://www.nature.com/articles/nature13674'],
    description: "Central gravitational focal region of the Laniakea Supercluster near the Norma Cluster (~150–250 Mly away), partially obscured by the Milky Way's Zone of Avoidance.",
    facts: ['Distance: ~150–250 million light-years (Norma region)', 'Direction: Constellations Norma / Triangulum Australe', 'Acts as the gravitational valley toward which Laniakea galaxies flow'],
    tags: ['cosmology', 'supercluster', 'great attractor', 'laniakea', 'real']
  },
  {
    id: 'thorne-zytkow-object', name: 'Thorne–Żytkow Object (TŻO)', type: 'Hybrid Red Supergiant / Neutron-Star Core', category: 'Theoretical objects',
    system: 'Relativistic Halo', galaxy: 'Milky Way', credibility: 'Theoretical', layer: 'theoretical',
    canonical: [34500, 2900, 24500], viewDistance: 78, viewOffset: [0.35, 0.28, 0.89], experimental: true, seeThrough: true,
    physical: { note: 'Predicted by Kip Thorne & Anna Żytkow (1975); HV 2112 studied as candidate' },
    sources: ['https://arxiv.org/abs/1406.6064'],
    description: 'Hypothetical hybrid star consisting of a degenerate neutron star embedded inside the diffuse envelope of a red giant or supergiant.',
    facts: ['Proposed by Kip Thorne and Anna Żytkow (1975/1977)', 'Powered by interrupted rapid proton-capture nucleosynthesis', 'HV 2112 in the Small Magellanic Cloud evaluated as a candidate'],
    tags: ['theoretical', 'thorne-zytkow', 'neutron star', 'supergiant']
  },
  {
    id: 'kugelblitz-horizon', name: 'Kugelblitz (Photon-Collapse Horizon)', type: 'Radiation-Formed Black Hole Concept', category: 'Theoretical objects',
    system: 'Relativistic Halo', galaxy: 'Milky Way', credibility: 'Theoretical', layer: 'theoretical',
    canonical: [-41000, -4200, 34000], viewDistance: 64, viewOffset: [0.32, 0.3, 0.9], experimental: true, seeThrough: true,
    physical: { note: 'Coined by J. A. Wheeler (1955); challenged by Schwinger pair-production dissipation (2024)' },
    sources: ['https://arxiv.org/html/2405.02389v1'],
    description: 'Hypothetical black hole formed purely from an extreme concentration of electromagnetic radiation (light) rather than matter.',
    facts: ["Concept rooted in John Archibald Wheeler's 1955 'Geons' paper", '2024 PRL analysis showed Schwinger pair production likely prevents adiabatic formation', 'Visualizes photon-energy density curving spacetime'],
    tags: ['theoretical', 'kugelblitz', 'black hole', 'relativity']
  },
  {
    id: 'alcubierre-warp-bubble', name: 'Alcubierre Warp Bubble', type: 'Metric-Expansion Spacetime Bubble', category: 'Theoretical objects',
    system: 'Relativistic Halo', galaxy: 'Milky Way', credibility: 'Theoretical', layer: 'theoretical',
    canonical: [-36500, 5200, 29000], viewDistance: 84, viewOffset: [0.42, 0.25, 0.87], experimental: true, seeThrough: true,
    physical: { note: 'Exact general-relativity metric by Miguel Alcubierre (1994); requires negative energy density' },
    sources: ['https://arxiv.org/abs/gr-qc/0009013'],
    description: 'Speculative general-relativistic spacetime geometry that contracts space ahead of a flat central bubble and expands space behind it without exceeding c locally.',
    facts: ['Formulated by Miguel Alcubierre (1994)', 'Violates weak/null energy conditions, requiring exotic negative energy density', 'Central interior remains locally inertial'],
    tags: ['theoretical', 'alcubierre', 'warp drive', 'general relativity']
  },
  {
    id: 'matrioshka-brain', name: 'Matrioshka Brain (Kardashev II)', type: 'Nested Dyson-Swarm Megacomputer', category: 'Megastructures',
    system: 'Relativistic Halo', galaxy: 'Milky Way', credibility: 'Theoretical', layer: 'theoretical',
    canonical: [46500, 6100, -29500], viewDistance: 92, viewOffset: [0.38, 0.34, 0.86], experimental: true, seeThrough: true,
    physical: { note: 'Proposed by Robert J. Bradbury (1997); nested thermal-cascade Dyson shells' },
    sources: ['https://arxiv.org/abs/2412.02671'],
    description: 'Hypothetical Kardashev Type II megastructure of nested concentric Dyson shells harvesting stellar energy in thermal cascades.',
    facts: ['Proposed by Robert J. Bradbury (1997)', 'Predicted signature: strong mid-to-far-infrared excess', 'Actively searched for in infrared technosignature surveys'],
    tags: ['theoretical', 'dyson swarm', 'matrioshka brain', 'megastructure', 'seti']
  },
  {
    id: 'primordial-black-hole', name: 'Primordial Black Hole (PBH)', type: 'Early-Universe Density-Collapse Singularity', category: 'Black holes',
    system: 'Relativistic Halo', galaxy: 'Milky Way', credibility: 'Theoretical', layer: 'theoretical',
    canonical: [-33500, -5600, -39000], viewDistance: 48, viewOffset: [0.34, 0.3, 0.89], experimental: true, seeThrough: true,
    physical: { note: 'Formed in radiation-dominated early Universe; dark-matter candidate in asteroid-mass window' },
    sources: ['https://arxiv.org/abs/2002.12778'],
    description: 'Hypothetical black hole formed from extreme density fluctuations in the first fractions of a second after the Big Bang.',
    facts: ['Viable dark-matter candidate in the asteroid-mass window', 'Could seed supermassive black holes', 'Low-mass PBHs would evaporate via Hawking radiation'],
    tags: ['theoretical', 'primordial black hole', 'dark matter', 'cosmology']
  },
  {
    id: 'cosmic-string', name: 'Cosmic String Filament', type: '1D Cosmological Topological Defect', category: 'Theoretical objects',
    system: 'Relativistic Halo', galaxy: 'Milky Way', credibility: 'Theoretical', layer: 'theoretical',
    canonical: [42000, -7800, 31000], viewDistance: 180, viewOffset: [0.4, 0.3, 0.86], experimental: true, seeThrough: true,
    physical: { note: 'Sub-atomic width, cosmological length, conical deficit-angle gravitational lensing' },
    sources: ['https://arxiv.org/abs/2006.16249'],
    description: 'Hypothetical one-dimensional topological defect left over from symmetry-breaking phase transitions in the early Universe.',
    facts: ['Predicted by many grand unified theories', 'Oscillating loops emit stochastic gravitational waves', 'Conical spacetime bends light without Newtonian attraction'],
    tags: ['theoretical', 'cosmic string', 'cosmology', 'gravitational waves']
  },
  {
    id: 'strange-quark-star', name: 'Strange Quark Star', type: 'Deconfined Up-Down-Strange Quark Remnant', category: 'Neutron stars',
    system: 'Relativistic Halo', galaxy: 'Milky Way', credibility: 'Theoretical', layer: 'theoretical',
    canonical: [39000, -3400, -42000], viewDistance: 46, viewOffset: [0.35, 0.32, 0.88], experimental: true,
    physical: { note: 'Self-bound deconfined u-d-s quark matter' },
    sources: ['https://arxiv.org/abs/1603.07518'],
    description: 'Hypothetical ultra-compact star composed of deconfined up, down, and strange quark matter.',
    facts: ['Bound by the strong nuclear force (Bodmer–Witten hypothesis)', 'Smaller radius than hadronic neutron stars', 'Tested via NICER X-ray mass-radius measurements'],
    tags: ['theoretical', 'quark star', 'strange star', 'compact object']
  },
  {
    id: 'gravastar-condensate', name: 'Gravastar (Gravitational Condensate Star)', type: 'Non-Singular Dark-Energy-Core Compact Object', category: 'Theoretical objects',
    system: 'Relativistic Halo', galaxy: 'Milky Way', credibility: 'Theoretical', layer: 'theoretical',
    canonical: [-47000, 4800, -35000], viewDistance: 58, viewOffset: [0.36, 0.28, 0.89], experimental: true, seeThrough: true,
    physical: { note: 'Proposed by P. O. Mazur & E. Mottola (2001)' },
    sources: ['https://arxiv.org/abs/gr-qc/0109035'],
    description: 'Horizonless, singularity-free alternative to a black hole consisting of a de Sitter dark-energy vacuum interior enclosed by an ultra-thin stiff-matter shell.',
    facts: ['Proposed by Pawel O. Mazur and Emil Mottola (2001)', 'Replaces the central singularity and event horizon with a phase-transition shell', 'Testable via gravitational-wave ringdown echoes'],
    tags: ['theoretical', 'gravastar', 'black hole alternative', 'general relativity']
  },
  {
    id: 'string-fuzzball', name: 'String-Theory Fuzzball', type: 'Horizonless Quantum String Microstate', category: 'Theoretical objects',
    system: 'Relativistic Halo', galaxy: 'Milky Way', credibility: 'Theoretical', layer: 'theoretical',
    canonical: [51000, -6400, 38000], viewDistance: 62, viewOffset: [0.34, 0.3, 0.89], experimental: true, seeThrough: true,
    physical: { note: 'Proposed by Samir D. Mathur' },
    sources: ['https://arxiv.org/abs/hep-th/0502050'],
    description: 'String-theory black hole model where the interior is a horizon-sized tangle of vibrating fundamental strings and branes.',
    facts: ['Developed by Samir D. Mathur and collaborators', 'Resolves Hawking black hole information paradox without a classical singularity', 'Each microstate corresponds to a horizon-scale quantum geometry'],
    tags: ['theoretical', 'fuzzball', 'string theory', 'quantum gravity']
  }
];

function mergeIntoCatalog(catalogObj) {
  const existing = new Set((catalogObj.objects || []).map(o => o.id));
  let added = 0;
  for (const item of NEW_OBJECTS) {
    if (!existing.has(item.id)) {
      catalogObj.objects.push(item);
      existing.add(item.id);
      added++;
    }
  }
  return added;
}

const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
const dbAdded = mergeIntoCatalog(db);
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2) + '\n', 'utf8');

let html = fs.readFileSync(indexPath, 'utf8');
const dbMatch = html.match(/(<script type="application\/json" id="abyssal-data-base">)([\s\S]*?)(<\/script>)/);
if (!dbMatch) throw new Error('Could not find #abyssal-data-base');
const embeddedDb = JSON.parse(dbMatch[2]);
const htmlAdded = mergeIntoCatalog(embeddedDb);
const nl = html.includes('\r\n') ? '\r\n' : '\n';
html = html.replace(dbMatch[0], `${dbMatch[1]}${nl}${JSON.stringify(embeddedDb, null, 2)}${nl}  ${dbMatch[3]}`);

// Remove any prior expanded-catalog module before injecting
html = html.replace(/\s*<script type="module" id="abyssal-module-expanded-catalog">[\s\S]*?<\/script>/g, '');

const expandedModule = `  <script type="module" id="abyssal-module-expanded-catalog">
    export function installExpandedCatalog(ctx) {
      const { THREE, scene, registry, universe, factories } = ctx;
      const root = new THREE.Group(); root.name = 'expanded-catalog-root'; scene.add(root);
      const disposables = [], updatables = [];
      const track = (x) => { if (x) disposables.push(x); return x; };

      function makeSector(id, label, cx, cy, cz, layer, maxDist = 32000) {
        const g = new THREE.Group(); g.name = \`\${id}-sector\`; g.userData.sectorLabel = label;
        root.add(g);
        universe.attachSector(g, cx, cy, cz, { maxRenderDist: maxDist, layer });
        return g;
      }
      function bindOrRegister(id, group, extra = {}) {
        const ex = registry.get(id);
        if (ex) ex.object = group;
        else registry.register({ id, object: group, ...extra });
      }

      const solAddons = makeSector('solar-addons', 'Solar System Missions & TNOs', 4200, 120, 2600, 'real', 38000);
      const solarAU = (au) => 10.0 + 26.0 * Math.pow(Math.max(0.01, au), 0.62);

      const jwst = new THREE.Group();
      const mirror = new THREE.Mesh(track(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 6)), track(new THREE.MeshStandardMaterial({ color: 0xf5c542, metalness: 0.92, roughness: 0.18, emissive: 0x5c3d00, emissiveIntensity: 0.35 })));
      mirror.rotation.x = Math.PI * 0.5;
      const shield = new THREE.Mesh(track(new THREE.PlaneGeometry(1.1, 0.55)), track(new THREE.MeshStandardMaterial({ color: 0xd8c8f0, metalness: 0.85, roughness: 0.25, side: THREE.DoubleSide })));
      shield.position.z = -0.22; jwst.add(mirror, shield);
      const jwstOrbit = { a: solarAU(1.01), e: 0.017, i: 0.01, omega: 0.2, lan: 0.1, period: 365.25, m0: 3.24 };
      solAddons.add(jwst, factories.createOrbitLine(jwstOrbit, 0xf5c542, 0.16, 96));
      bindOrRegister('jwst-l2', jwst);

      const psp = new THREE.Group();
      psp.add(
        new THREE.Mesh(track(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 6)), track(new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.5 }))),
        new THREE.Mesh(track(new THREE.CylinderGeometry(0.14, 0.18, 0.5, 8)), track(new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.3 })))
      );
      const pspOrbit = { a: solarAU(0.388), e: 0.88, i: THREE.MathUtils.degToRad(3.4), omega: 1.2, lan: 0.4, period: 88.0, m0: 0.9 };
      solAddons.add(psp, factories.createOrbitLine(pspOrbit, 0xff9f43, 0.22, 96));
      bindOrRegister('parker-solar-probe', psp);

      function makeVoyager(id, offset) {
        const v = new THREE.Group();
        const dish = new THREE.Mesh(track(new THREE.ConeGeometry(0.45, 0.16, 16, 1, true)), track(new THREE.MeshStandardMaterial({ color: 0xf8fafc, side: THREE.DoubleSide, roughness: 0.4 })));
        const boom = new THREE.Mesh(track(new THREE.CylinderGeometry(0.02, 0.02, 1.6, 6)), track(new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.85 })));
        boom.rotation.z = Math.PI * 0.5; boom.position.x = 0.7;
        v.add(dish, boom); v.position.set(...offset);
        solAddons.add(v); bindOrRegister(id, v);
      }
      makeVoyager('voyager-1', [340, 145, -210]);
      makeVoyager('voyager-2', [-280, -185, 240]);

      const haumea = factories.createPlanet({ id: 'haumea', name: 'Haumea', preset: 'enceladus', type: 'ice', radius: 0.58, seed: 136108, clouds: false, atmosphere: false, rings: { inner: 1.05, outer: 1.32, color: 0xdbeafe, opacity: 0.45 }, rotationSpeed: 2.2 });
      haumea.group.scale.set(1.38, 0.78, 1.05);
      const haumeaOrbit = { a: solarAU(43.1), e: 0.195, i: THREE.MathUtils.degToRad(28.2), omega: 0.7, lan: 1.9, period: 103730, m0: 2.1 };
      solAddons.add(haumea.group, factories.createOrbitLine(haumeaOrbit, 0xbae6fd, 0.14, 96));
      bindOrRegister('haumea', haumea.group);

      const makemakeOrbit = { a: solarAU(45.8), e: 0.16, i: THREE.MathUtils.degToRad(29.0), omega: 1.4, lan: 0.6, period: 111845, m0: 4.3 };
      const makemake = factories.createPlanet({ id: 'makemake', name: 'Makemake', preset: 'pluto', type: 'ice', radius: 0.52, seed: 136472, clouds: false, atmosphere: false, rotationSpeed: 0.3 });
      solAddons.add(makemake.group, factories.createOrbitLine(makemakeOrbit, 0xfdba74, 0.14, 96));
      bindOrRegister('makemake', makemake.group);

      const erisOrbit = { a: solarAU(67.69), e: 0.44, i: THREE.MathUtils.degToRad(44.0), omega: 2.6, lan: 0.9, period: 203645, m0: 0.6 };
      const eris = factories.createPlanet({ id: 'eris', name: 'Eris', preset: 'enceladus', type: 'ice', radius: 0.66, seed: 136199, clouds: false, atmosphere: false, rotationSpeed: 0.25 });
      solAddons.add(eris.group, factories.createOrbitLine(erisOrbit, 0xe2e8f0, 0.14, 96));
      bindOrRegister('eris', eris.group);

      const bennuOrbit = { a: solarAU(1.126), e: 0.2037, i: THREE.MathUtils.degToRad(6.03), omega: 1.1, lan: 0.03, period: 436.6, m0: 5.1 };
      const bennu = new THREE.Mesh(track(new THREE.OctahedronGeometry(0.28, 1)), track(new THREE.MeshStandardMaterial({ color: 0x3b3a39, roughness: 0.94, flatShading: true })));
      solAddons.add(bennu, factories.createOrbitLine(bennuOrbit, 0x94a3b8, 0.15, 96));
      bindOrRegister('bennu-osiris-rex', bennu);

      // WASP-121 b (Ultrahot Jupiter)
      const waspSec = makeSector('wasp-121', 'WASP-121 System', 9800, -1150, 7900, 'real', 28000);
      const waspStar = new THREE.Mesh(track(new THREE.SphereGeometry(4.2, 24, 18)), track(new THREE.MeshBasicMaterial({ color: 0xf8fafc })));
      const wasp121b = factories.createPlanet({ id: 'wasp-121b', name: 'WASP-121 b', preset: 'jupiter', type: 'gas', radius: 2.1, seed: 121, clouds: true, atmosphere: true, atmosphereColor: 0xff6b4a, rotationSpeed: 0.6 });
      const waspOrbit = { a: 14, e: 0.01, i: 0.04, omega: 0, lan: 0, period: 1.27, m0: 0.5 };
      waspSec.add(waspStar, wasp121b.group, factories.createOrbitLine(waspOrbit, 0xff7b54, 0.2, 96));
      bindOrRegister('wasp-121b', wasp121b.group);

      // PDS 70 Protoplanetary Transition Disk
      const pdsSec = makeSector('pds-70', 'PDS 70 Protoplanetary System', 10800, 1280, -6400, 'real', 28000);
      const pdsStar = new THREE.Mesh(track(new THREE.SphereGeometry(3.8, 24, 18)), track(new THREE.MeshBasicMaterial({ color: 0xffb36b })));
      const pdsDisk = new THREE.Mesh(track(new THREE.RingGeometry(18, 42, 96)), track(new THREE.MeshBasicMaterial({ color: 0xd97742, side: THREE.DoubleSide, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false })));
      pdsDisk.rotation.x = Math.PI * 0.48;
      pdsSec.add(pdsStar, pdsDisk);
      bindOrRegister('pds-70', pdsSec);

      // Carina Nebula
      const carina = makeSector('carina-nebula', 'Carina Nebula (NGC 3372)', 21500, -1800, 14200, 'real', 56000);
      const carPos = new Float32Array(2200 * 3), carCol = new Float32Array(2200 * 3);
      const cPal = [new THREE.Color(0xe87948), new THREE.Color(0x38bdf8), new THREE.Color(0xf472b6), new THREE.Color(0xfde68a)];
      for (let i = 0; i < 2200; i++) {
        const r = Math.pow(Math.random(), 0.7) * 5200, a = Math.random() * Math.PI * 2;
        carPos[i * 3] = Math.cos(a) * r; carPos[i * 3 + 1] = (Math.random() - 0.5) * 2600; carPos[i * 3 + 2] = Math.sin(a) * r;
        const c = cPal[i % cPal.length]; carCol[i * 3] = c.r; carCol[i * 3 + 1] = c.g; carCol[i * 3 + 2] = c.b;
      }
      const carPts = new THREE.Points(track(new THREE.BufferGeometry()).setAttribute('position', new THREE.BufferAttribute(carPos, 3)).setAttribute('color', new THREE.BufferAttribute(carCol, 3)), track(new THREE.PointsMaterial({ size: 240, map: factories.glowDotTex, vertexColors: true, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false })));
      carPts.raycast = () => {}; carina.add(carPts);
      bindOrRegister('carina-nebula', carina);

      // Great Attractor
      const gaSec = makeSector('great-attractor', 'The Great Attractor (Norma Basin)', 46000, 14500, -64000, 'real', 120000);
      const gaPos = new Float32Array(1200 * 3);
      for (let i = 0; i < 1200; i++) {
        const r = Math.pow(Math.random(), 0.8) * 1800, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
        gaPos[i * 3] = r * Math.sin(ph) * Math.cos(th); gaPos[i * 3 + 1] = r * Math.cos(ph) * 0.45; gaPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
      }
      const gaPts = new THREE.Points(track(new THREE.BufferGeometry()).setAttribute('position', new THREE.BufferAttribute(gaPos, 3)), track(new THREE.PointsMaterial({ color: 0xfde68a, size: 120, map: factories.glowDotTex, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false })));
      gaPts.raycast = () => {}; gaSec.add(gaPts);
      bindOrRegister('great-attractor', gaSec);

      // Alcubierre Warp Bubble
      const alc = makeSector('alcubierre-warp-bubble', 'Alcubierre Warp Bubble', -36500, 5200, 29000, 'theoretical', 28000);
      const alcMat = track(new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 } },
        vertexShader: \`varying vec3 vPos; varying vec3 vN; varying vec3 vV; void main() { vPos = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }\`,
        fragmentShader: \`uniform float uTime; varying vec3 vPos; varying vec3 vN; varying vec3 vV; void main() { float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.8); float metric = smoothstep(-28.0, 28.0, vPos.z); float waves = 0.65 + 0.35 * sin(vPos.z * 0.45 - uTime * 3.8); vec3 col = mix(vec3(0.95, 0.35, 0.45), vec3(0.28, 0.88, 1.0), metric); gl_FragColor = vec4(col * waves, clamp((0.12 + rim * 0.85) * 0.75, 0.0, 0.92)); }\`
      }));
      alc.add(new THREE.Mesh(track(new THREE.SphereGeometry(26, 40, 28)), alcMat), new THREE.Mesh(track(new THREE.TorusGeometry(30, 1.4, 14, 72)), track(new THREE.MeshBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.62, blending: THREE.AdditiveBlending, depthWrite: false }))));
      bindOrRegister('alcubierre-warp-bubble', alc);

      // Cosmic String
      const cstr = makeSector('cosmic-string', 'Cosmic String Filament', 42000, -7800, 31000, 'theoretical', 34000);
      const strCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(-180, -90, -140), new THREE.Vector3(-45, 22, -30), new THREE.Vector3(55, -18, 40), new THREE.Vector3(190, 95, 160)]);
      cstr.add(new THREE.Mesh(track(new THREE.TubeGeometry(strCurve, 96, 0.9, 8, false)), track(new THREE.MeshBasicMaterial({ color: 0xe0ffff }))), new THREE.Mesh(track(new THREE.TubeGeometry(strCurve, 96, 4.5, 12, false)), track(new THREE.MeshBasicMaterial({ color: 0x8b6cff, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false }))));
      bindOrRegister('cosmic-string', cstr);

      function makeTheoryShell(id, label, pos, coreR, coreCol, shellR, shellCol, wireCol = null) {
        const g = makeSector(id, label, pos[0], pos[1], pos[2], 'theoretical', 28000);
        g.add(new THREE.Mesh(track(new THREE.SphereGeometry(coreR, 32, 24)), track(new THREE.MeshBasicMaterial({ color: coreCol }))));
        const sh = new THREE.Mesh(track(new THREE.SphereGeometry(shellR, 36, 26)), track(new THREE.MeshBasicMaterial({ color: shellCol, transparent: true, opacity: 0.26, blending: THREE.AdditiveBlending, depthWrite: false })));
        sh.raycast = () => {}; g.add(sh);
        if (wireCol) {
          const w = new THREE.Mesh(track(new THREE.IcosahedronGeometry(shellR * 1.12, 2)), track(new THREE.MeshBasicMaterial({ color: wireCol, wireframe: true, transparent: true, opacity: 0.24, depthWrite: false })));
          w.raycast = () => {}; g.add(w);
          updatables.push((f) => { if (g.visible && !f.paused) w.rotation.y += f.dt * 0.18; });
        }
        bindOrRegister(id, g);
        return g;
      }
      makeTheoryShell('thorne-zytkow-object', 'Thorne–Żytkow Object', [34500, 2900, 24500], 2.2, 0xe0f2fe, 22, 0xef4444, 0xff8a65);
      makeTheoryShell('kugelblitz-horizon', 'Kugelblitz', [-41000, -4200, 34000], 6.0, 0x050509, 18, 0xfef08a, 0x38bdf8);
      makeTheoryShell('matrioshka-brain', 'Matrioshka Brain', [46500, 6100, -29500], 6.5, 0xfff4d6, 28, 0x4de8e0, 0xe8b95a);
      makeTheoryShell('primordial-black-hole', 'Primordial Black Hole', [-33500, -5600, -39000], 3.2, 0x000000, 12, 0xc084fc, 0x7dd3fc);
      makeTheoryShell('strange-quark-star', 'Strange Quark Star', [39000, -3400, -42000], 4.0, 0xd8b4fe, 11, 0x38bdf8, 0xf472b6);
      makeTheoryShell('gravastar-condensate', 'Gravastar', [-47000, 4800, -35000], 11.0, 0x1e1b4b, 15, 0x2dd4bf, 0xa78bfa);
      makeTheoryShell('string-fuzzball', 'String-Theory Fuzzball', [51000, -6400, 38000], 12.0, 0x3b0764, 17, 0xf472b6, 0x67e8f9);

      const tmp = new THREE.Vector3();
      return {
        update(frame) {
          if (solAddons.visible) {
            factories.computeOrbitalPosition(jwstOrbit, frame.simDays, tmp); jwst.position.copy(tmp);
            factories.computeOrbitalPosition(pspOrbit, frame.simDays, tmp); psp.position.copy(tmp);
            factories.computeOrbitalPosition(haumeaOrbit, frame.simDays, tmp); haumea.group.position.copy(tmp); haumea.update(frame);
            factories.computeOrbitalPosition(makemakeOrbit, frame.simDays, tmp); makemake.group.position.copy(tmp); makemake.update(frame);
            factories.computeOrbitalPosition(erisOrbit, frame.simDays, tmp); eris.group.position.copy(tmp); eris.update(frame);
            factories.computeOrbitalPosition(bennuOrbit, frame.simDays, tmp); bennu.position.copy(tmp);
          }
          if (waspSec.visible) {
            factories.computeOrbitalPosition(waspOrbit, frame.simDays, tmp); wasp121b.group.position.copy(tmp); wasp121b.update(frame);
          }
          if (alc.visible) alcMat.uniforms.uTime.value += frame.dt * (frame.paused ? 0.1 : 1.0);
          for (let i = 0; i < updatables.length; i++) updatables[i](frame);
        },
        dispose() { scene.remove(root); for (const d of disposables) d && d.dispose && d.dispose(); }
      };
    }
    if (window.ABYSSAL) window.ABYSSAL.registerModule('expanded-catalog', installExpandedCatalog);
  </script>${nl}`;

const navAnchor = '  <script type="module" id="abyssal-module-navigation-enhancements">';
if (!html.includes(navAnchor)) throw new Error('Could not find navigation-enhancements anchor');
html = html.replace(navAnchor, expandedModule + navAnchor);
fs.writeFileSync(indexPath, html, 'utf8');
console.log(`Added ${dbAdded} objects to astronomical_data_base.json, ${htmlAdded} to index.html (total: ${embeddedDb.objects.length}), and installed expanded-catalog module.`);
