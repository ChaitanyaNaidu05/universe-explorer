const fs = require('fs');
const path = require('path');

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

const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

const root = path.resolve(__dirname, '..');
const linesPath = path.join(root, 'workspace/observatory/research/package/data/constellations.lines.json');
const dbPath = path.join(root, 'astronomical_data_base.json');
const indexPath = path.join(root, 'index.html');

const linesJson = JSON.parse(fs.readFileSync(linesPath, 'utf8'));

// Build map: normalized constellation name -> array of [ra1H, dec1, ra2H, dec2] segments
const segsByName = new Map();
for (const f of linesJson.features || []) {
  const fullName = IAU_NAME_BY_CODE[f.id];
  if (!fullName) throw new Error(`Unknown IAU code: ${f.id}`);
  const key = norm(fullName);
  if (!segsByName.has(key)) segsByName.set(key, []);
  const segs = segsByName.get(key);
  const geom = f.geometry;
  const polys = geom.type === 'MultiLineString' ? geom.coordinates : [geom.coordinates];
  for (const poly of polys) {
    for (let i = 1; i < poly.length; i++) {
      const [ra0Deg, dec0] = poly[i - 1];
      const [ra1Deg, dec1] = poly[i];
      const ra0H = Number(((((ra0Deg % 360) + 360) % 360) / 15).toFixed(4));
      const ra1H = Number(((((ra1Deg % 360) + 360) % 360) / 15).toFixed(4));
      segs.push([ra0H, Number(dec0.toFixed(3)), ra1H, Number(dec1.toFixed(3))]);
    }
  }
}

function updateCatalog(catalogObj) {
  let updated = 0;
  for (const o of catalogObj.objects || []) {
    if (o.category !== 'Constellations') continue;
    const key = norm(o.name);
    const segs = segsByName.get(key);
    if (!segs || !segs.length) {
      throw new Error(`No real segments found for constellation: ${o.name} (${o.id})`);
    }
    o.endpoints = segs;
    updated++;
  }
  return updated;
}

// 1. Update astronomical_data_base.json
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
const dbUpdated = updateCatalog(db);
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2) + '\n', 'utf8');

// 2. Update #abyssal-data-base in index.html
let html = fs.readFileSync(indexPath, 'utf8');
const match = html.match(/(<script type="application\/json" id="abyssal-data-base">)([\s\S]*?)(<\/script>)/);
if (!match) throw new Error('Could not find #abyssal-data-base in index.html');
const embeddedDb = JSON.parse(match[2]);
const htmlUpdated = updateCatalog(embeddedDb);
const nl = html.includes('\r\n') ? '\r\n' : '\n';
const newBlock = `${match[1]}${nl}${JSON.stringify(embeddedDb, null, 2)}${nl}  ${match[3]}`;
html = html.replace(match[0], newBlock);
fs.writeFileSync(indexPath, html, 'utf8');

console.log(`Updated ${dbUpdated} constellations in astronomical_data_base.json and ${htmlUpdated} in index.html.`);
