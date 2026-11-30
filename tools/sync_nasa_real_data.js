const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const envPath = path.join(root, '.env');
const dbPath = path.join(root, 'astronomical_data_base.json');
const indexPath = path.join(root, 'index.html');
const stars6Path = path.join(root, 'workspace/observatory/research/package/data/stars.6.json');
const starnamesPath = path.join(root, 'workspace/observatory/research/package/data/starnames.json');

function loadEnvKey(name) {
  if (!fs.existsSync(envPath)) return process.env[name] || '';
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && m[1] === name) return m[2].replace(/^['"]|['"]$/g, '').trim();
  }
  return process.env[name] || '';
}

const NASA_API_KEY = loadEnvKey('NASA_API_KEY');
if (!NASA_API_KEY) throw new Error('NASA_API_KEY missing in .env');

const IAU_NAME_BY_CODE = {
  And: 'Andromeda', Ant: 'Antlia', Aps: 'Apus', Aqr: 'Aquarius', Aql: 'Aquila',
  Ara: 'Ara', Ari: 'Aries', Aur: 'Auriga', Boo: 'Boötes', Cae: 'Caelum',
  Cam: 'Camelopardalis', Cnc: 'Cancer', CVn: 'Canes Venatici', CMa: 'Canis Major', CMi: 'Canis Minor',
  Cap: 'Capricornus', Car: 'Carina', Cas: 'Cassiopeia', Cen: 'Centaurus', Cep: 'Cepheus',
  Cet: 'Cetus', Cha: 'Chamaeleon', Cir: 'Circinus', Col: 'Columba', Com: 'Coma Berenices',
  CrA: 'Corona Australis', CrB: 'Corona Borealis', Crv: 'Corvus', Crt: 'Crater', Cru: 'Crux',
  Cyg: 'Cygnus', Del: 'Delphinus', Dor: 'Dorado', Dra: 'Draco', Equ: 'Equuleus',
  Eri: 'Eridanus', For: 'Fornax', Gem: 'Gemini', Gru: 'Grus', Her: 'Hercules',
  Hor: 'Horologium', Hya: 'Hydra', Hyi: 'Hydrus', Ind: 'Indus', Lac: 'Lacerta',
  Leo: 'Leo', LMi: 'Leo Minor', Lep: 'Lepus', Lib: 'Libra', Lup: 'Lupus',
  Lyn: 'Lynx', Lyr: 'Lyra', Men: 'Mensa', Mic: 'Microscopium', Mon: 'Monoceros',
  Mus: 'Musca', Nor: 'Norma', Oct: 'Octans', Oph: 'Ophiuchus', Ori: 'Orion',
  Pav: 'Pavo', Peg: 'Pegasus', Per: 'Perseus', Phe: 'Phoenix', Pic: 'Pictor',
  Psc: 'Pisces', PsA: 'Piscis Austrinus', Pup: 'Puppis', Pyx: 'Pyxis', Ret: 'Reticulum',
  Sge: 'Sagitta', Sgr: 'Sagittarius', Sco: 'Scorpius', Scl: 'Sculptor', Sct: 'Scutum',
  Ser: 'Serpens', Sex: 'Sextans', Tau: 'Taurus', Tel: 'Telescopium', Tri: 'Triangulum',
  TrA: 'Triangulum Australe', Tuc: 'Tucana', UMa: 'Ursa Major', UMi: 'Ursa Minor', Vel: 'Vela',
  Vir: 'Virgo', Vol: 'Volans', Vul: 'Vulpecula'
};

function bvToSpectral(bv) {
  if (!Number.isFinite(bv)) return 'G2V';
  if (bv < -0.30) return 'O5V';
  if (bv < -0.02) return 'B5V';
  if (bv < 0.30) return 'A2V';
  if (bv < 0.58) return 'F5V';
  if (bv < 0.81) return 'G2V';
  if (bv < 1.40) return 'K2V';
  return 'M2V';
}

function slugify(s) {
  return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

async function fetchJson(url, timeoutMs = 12000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url.split('?')[0]}`);
    return await res.json();
  } finally {
    clearTimeout(t);
  }
}

async function fetchExoplanetData() {
  const query = encodeURIComponent(
    "select pl_name,hostname,pl_orbper,pl_orbsmax,pl_orbeccen,pl_rade,pl_bmasse,st_teff,st_spectype,sy_dist,ra,dec from pscomppars where pl_name in ('TRAPPIST-1 b','TRAPPIST-1 c','TRAPPIST-1 d','TRAPPIST-1 e','TRAPPIST-1 f','TRAPPIST-1 g','TRAPPIST-1 h','Proxima Cen b','55 Cnc e','Kepler-47 b','Kepler-47 c','HR 8799 b','HR 8799 c','HR 8799 d','HR 8799 e','WASP-121 b','PDS 70 b','PDS 70 c','K2-18 b','Kepler-186 f','Kepler-16 b','HD 189733 b')"
  );
  const url = `https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=${query}&format=json`;
  return await fetchJson(url, 15000);
}

async function fetchNeoWsSample() {
  const url = `https://api.nasa.gov/neo/rest/v1/neo/browse?page=0&size=15&api_key=${encodeURIComponent(NASA_API_KEY)}`;
  return await fetchJson(url, 12000);
}

async function fetchSbdb(sstr) {
  const url = `https://ssd-api.jpl.nasa.gov/sbdb.api?sstr=${encodeURIComponent(sstr)}`;
  return await fetchJson(url, 10000);
}

const DEEP_SKY_ENRICHMENT = {
  'orion-nebula': {
    description: 'Closest massive star-forming H II region to Earth (~1,344 light-years), visible to the naked eye as the middle "star" in Orion\'s Sword and illuminated by the young Trapezium OB cluster.',
    facts: ['Distance: ~1,344 light-years (412 pc) · Diameter: ~24 light-years', 'Constellation: Orion (Messier 42 / NGC 1976)', 'Contains the Trapezium open cluster and protoplanetary disks (proplyds)'],
    sources: ['https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-42/']
  },
  'eagle-nebula': {
    description: 'Young open star cluster and emission nebula in Serpens (~5,700 light-years away), famous for the towering "Pillars of Creation" imaged by Hubble and JWST.',
    facts: ['Distance: ~5,700 light-years · Constellation: Serpens (Messier 16 / NGC 6611)', 'Pillars of Creation span ~4–5 light-years of sculpted molecular gas and dust', 'Active high-mass star formation'],
    sources: ['https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-16/']
  },
  'ring-nebula': {
    description: 'Archetypal glowing planetary nebula in Lyra (~2,570 light-years away), formed by a dying Sun-like star shedding its ionized outer envelope around a hot white dwarf.',
    facts: ['Distance: ~2,570 light-years · Constellation: Lyra (Messier 57 / NGC 6720)', 'Central white dwarf surface temperature: ~125,000 K', 'Imaged in exquisite detail by JWST NIRCam & MIRI'],
    sources: ['https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-57/']
  },
  'helix-nebula': {
    description: 'One of the closest bright planetary nebulae to Earth (~655 light-years away in Aquarius), exhibiting thousands of cometary knots sculpted by stellar winds.',
    facts: ['Distance: ~655 light-years · Constellation: Aquarius (NGC 7293 / Caldwell 63)', 'Diameter: ~5.7 light-years', 'Central white dwarf remnant (~0.57 M☉)'],
    sources: ['https://science.nasa.gov/asset/hubble/the-helix-nebula-ngc-7293/']
  },
  'pleiades': {
    description: 'The Seven Sisters (Messier 45), a nearby open star cluster of hot, luminous B-type stars ~444 light-years away in Taurus, passing through a faint dust cloud.',
    facts: ['Distance: ~444 light-years (136 pc) · Age: ~100 million years', 'Constellation: Taurus (Messier 45)', 'Over 1,000 confirmed member stars dominated by hot blue-white giants'],
    sources: ['https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-45/']
  },
  'omega-centauri': {
    description: 'The largest and brightest globular cluster in the Milky Way (~17,000 light-years away in Centaurus), containing roughly 10 million stars and suspected to be the stripped core of a dwarf galaxy.',
    facts: ['Distance: ~17,000 light-years · Constellation: Centaurus (NGC 5139)', 'Diameter: ~150 light-years · Mass: ~4 million M☉', 'Contains ~10 million Population II stars'],
    sources: ['https://science.nasa.gov/asset/hubble/omega-centauri-ngc-5139/']
  },
  'm101-pinwheel': {
    description: 'Grand-design face-on spiral galaxy in Ursa Major (~21 million light-years away), spanning ~170,000 light-years with prominent H II star-forming regions.',
    facts: ['Distance: ~21 million light-years · Constellation: Ursa Major (Messier 101)', 'Diameter: ~170,000 light-years (~1 trillion stars)', 'Hosted Type Ia supernova SN 2011fe and Type II SN 2023ixf'],
    sources: ['https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-101/']
  },
  'm81-bodes': {
    description: 'Grand-design spiral galaxy in Ursa Major (~11.8 million light-years away), gravitationally interacting with its starburst neighbor M82.',
    facts: ['Distance: ~11.8 million light-years · Constellation: Ursa Major (Messier 81 / NGC 3031)', 'Diameter: ~90,000 light-years', 'Hosts an active galactic nucleus (LINER) with a ~70 million M☉ black hole'],
    sources: ['https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-81/']
  },
  'm82-cigar': {
    description: 'Edge-on starburst galaxy in Ursa Major (~12 million light-years away), experiencing intense star formation and galactic superwinds triggered by tidal interaction with M81.',
    facts: ['Distance: ~12 million light-years · Constellation: Ursa Major (Messier 82 / NGC 3034)', 'Star formation rate ~10x higher than the Milky Way', 'Prominent bipolar H-alpha and X-ray superwind filaments'],
    sources: ['https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-82/']
  },
  'crab-nebula': {
    description: 'Expanding supernova remnant in Taurus (~6,500 light-years away) from the guest star SN 1054 CE, powered by a central 30-Hz spinning neutron star.',
    facts: ['Distance: ~6,500 light-years · Constellation: Taurus (Messier 1 / NGC 1952)', 'Supernova observed on Earth in 1054 CE', 'Expansion velocity: ~1,500 km/s · Powered by the Crab Pulsar'],
    sources: ['https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-1/']
  }
};

function buildRealNamedStars() {
  const stars6 = JSON.parse(fs.readFileSync(stars6Path, 'utf8'));
  const starnames = JSON.parse(fs.readFileSync(starnamesPath, 'utf8'));
  const candidates = [];
  const seenNames = new Set();

  for (const f of stars6.features || []) {
    const hip = String(f.id);
    const meta = starnames[hip];
    if (!meta || !meta.name) continue;
    const cleanName = meta.name.trim();
    if (!cleanName || seenNames.has(cleanName.toLowerCase())) continue;
    seenNames.add(cleanName.toLowerCase());
    const coords = f.geometry && f.geometry.coordinates;
    if (!coords) continue;
    const raDeg = ((Number(coords[0]) % 360) + 360) % 360;
    const raH = Number((raDeg / 15).toFixed(4));
    const dec = Number(Number(coords[1]).toFixed(3));
    const mag = Number(Number(f.properties?.mag ?? 5.0).toFixed(2));
    const bv = parseFloat(f.properties?.bv);
    const spectral = bvToSpectral(bv);
    const constName = IAU_NAME_BY_CODE[meta.c] || meta.c || 'Deep Sky';
    const desig = [meta.bayer, meta.flam, meta.hd, meta.hip].filter(Boolean).join(' · ');

    candidates.push({
      id: `named-star-${slugify(cleanName)}`,
      name: cleanName,
      type: `${spectral} Named Star`,
      category: 'Stars',
      system: constName,
      galaxy: 'Milky Way',
      credibility: 'Established',
      layer: 'real',
      ra: raH,
      dec,
      magnitude: mag,
      bv: Number.isFinite(bv) ? Number(bv.toFixed(2)) : 0.5,
      spectral,
      constellation: constName,
      viewDistance: 50000,
      physical: {
        hip: Number(hip),
        apparentMag: mag,
        bvIndex: Number.isFinite(bv) ? Number(bv.toFixed(2)) : undefined,
        spectralType: spectral
      },
      sources: ['https://www.iau.org/public/themes/naming_stars/'],
      description: `${cleanName} is a real ${spectral} star in ${constName} (apparent magnitude ${mag.toFixed(2)}${desig ? `, ${desig}` : ''}).`,
      facts: [
        `J2000: RA ${raH.toFixed(2)}h · Dec ${dec >= 0 ? '+' : ''}${dec.toFixed(2)}°`,
        `Apparent magnitude: ${mag.toFixed(2)} · Spectral estimate: ${spectral}`,
        `Constellation: ${constName}${meta.hd ? ` · ${meta.hd}` : ''} · HIP ${hip}`
      ],
      tags: ['named-star', 'star', 'hipparcos', 'iau', slugify(constName), 'real']
    });
  }

  candidates.sort((a, b) => a.magnitude - b.magnitude);
  return candidates.slice(0, 200);
}

async function main() {
  const report = { exoplanetsUpdated: 0, sbdbUpdated: 0, neowsFetched: 0, namedStarsReplaced: 0, deepSkyEnriched: 0, deduped: 0 };

  // 1. Live NASA API queries
  let exoRows = [];
  try {
    exoRows = await fetchExoplanetData();
    console.log(`NASA Exoplanet Archive TAP returned ${exoRows.length} rows.`);
  } catch (e) {
    console.warn('Exoplanet TAP fetch warning:', e.message);
  }

  let neowsCount = 0;
  try {
    const neo = await fetchNeoWsSample();
    neowsCount = (neo.near_earth_objects || []).length;
    report.neowsFetched = neowsCount;
    console.log(`NASA NeoWs API (via .env NASA_API_KEY) returned ${neowsCount} NEO records.`);
  } catch (e) {
    console.warn('NeoWs fetch warning:', e.message);
  }

  const sbdbTargets = [
    { id: 'bennu-osiris-rex', sstr: '101955' },
    { id: 'haumea', sstr: '136108' },
    { id: 'makemake', sstr: '136472' },
    { id: 'eris', sstr: '136199' },
    { id: 'pluto', sstr: '134340' }
  ];
  const sbdbMap = new Map();
  for (const t of sbdbTargets) {
    try {
      const data = await fetchSbdb(t.sstr);
      if (data && data.orbit && Array.isArray(data.orbit.elements)) {
        const elems = {};
        for (const el of data.orbit.elements) elems[el.name] = parseFloat(el.value);
        sbdbMap.set(t.id, elems);
        report.sbdbUpdated++;
      }
    } catch (e) {
      console.warn(`JPL SBDB fetch warning (${t.sstr}):`, e.message);
    }
  }
  console.log(`JPL SBDB returned orbital elements for ${sbdbMap.size} bodies.`);

  // 2. Load DB & apply updates
  const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

  // Remove duplicates & old fake named-stars
  const REMOVE_IDS = new Set(['borrowed-star', 'pendulum-court']);
  const filtered = [];
  for (const o of db.objects) {
    if (REMOVE_IDS.has(o.id)) { report.deduped++; continue; }
    if (String(o.id).startsWith('named-star-')) continue;
    filtered.push(o);
  }

  // Enrich Deep-Sky entries
  for (const o of filtered) {
    const enrich = DEEP_SKY_ENRICHMENT[o.id];
    if (enrich) {
      o.description = enrich.description;
      o.facts = enrich.facts;
      o.sources = enrich.sources;
      report.deepSkyEnriched++;
    }
    // Apply JPL SBDB orbital elements
    const sb = sbdbMap.get(o.id);
    if (sb && o.physical) {
      if (Number.isFinite(sb.a)) o.physical.semiMajorAxisAU = Number(sb.a.toFixed(4));
      if (Number.isFinite(sb.e)) o.physical.eccentricity = Number(sb.e.toFixed(4));
      if (Number.isFinite(sb.i)) o.physical.inclinationDeg = Number(sb.i.toFixed(2));
      if (Number.isFinite(sb.per)) o.physical.periodDays = Number(sb.per.toFixed(2));
    }
  }

  // Apply NASA Exoplanet Archive values by normalized name match
  const exoByName = new Map(exoRows.map(r => [String(r.pl_name || '').toLowerCase().replace(/\s+/g, ''), r]));
  for (const o of filtered) {
    if (o.layer !== 'real') continue;
    const key = String(o.name || '').toLowerCase().replace(/\(.*?\)/g, '').replace(/\s+/g, '');
    const row = exoByName.get(key);
    if (row) {
      o.physical = o.physical || {};
      if (Number.isFinite(row.pl_orbper)) o.physical.periodDays = Number(row.pl_orbper.toFixed(3));
      if (Number.isFinite(row.pl_orbsmax)) o.physical.semiMajorAxisAU = Number(row.pl_orbsmax.toFixed(4));
      if (Number.isFinite(row.pl_orbeccen)) o.physical.eccentricity = Number(row.pl_orbeccen.toFixed(4));
      if (Number.isFinite(row.pl_rade)) o.physical.radiusEarth = Number(row.pl_rade.toFixed(2));
      if (Number.isFinite(row.pl_bmasse)) o.physical.massEarth = Number(row.pl_bmasse.toFixed(2));
      if (Number.isFinite(row.sy_dist)) o.physical.distanceLy = Number((row.sy_dist * 3.26156).toFixed(2));
      if (row.st_spectype) o.physical.hostSpectral = row.st_spectype;
      report.exoplanetsUpdated++;
    }
  }

  // Add 200 real Hipparcos named stars
  const realNamedStars = buildRealNamedStars();
  report.namedStarsReplaced = realNamedStars.length;
  db.objects = [...filtered, ...realNamedStars];

  // Write astronomical_data_base.json
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2) + '\n', 'utf8');

  // Sync #abyssal-data-base in index.html
  let html = fs.readFileSync(indexPath, 'utf8');
  const dbMatch = html.match(/(<script type="application\/json" id="abyssal-data-base">)([\s\S]*?)(<\/script>)/);
  if (!dbMatch) throw new Error('Could not find #abyssal-data-base');
  const nl = html.includes('\r\n') ? '\r\n' : '\n';
  html = html.replace(dbMatch[0], `${dbMatch[1]}${nl}${JSON.stringify(db, null, 2)}${nl}  ${dbMatch[3]}`);
  fs.writeFileSync(indexPath, html, 'utf8');

  console.log('Sync complete:', JSON.stringify(report), 'Total objects:', db.objects.length);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
