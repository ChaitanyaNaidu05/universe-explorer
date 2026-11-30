const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const dbPath = path.join(root, 'astronomical_data_base.json');
const indexPath = path.join(root, 'index.html');

const PLANET_MOONS = {
  mercury: { moons: 0, detail: 'Moons: 0 · Diameter: 4,879 km · Period: 88.0 d' },
  venus: { moons: 0, detail: 'Moons: 0 · Diameter: 12,104 km · Period: 224.7 d' },
  earth: { moons: 1, detail: 'Moons: 1 (Luna) · Diameter: 12,742 km · Period: 365.25 d' },
  mars: { moons: 2, detail: 'Moons: 2 (Phobos, Deimos) · Diameter: 6,779 km · Period: 687.0 d' },
  jupiter: { moons: 95, detail: 'Moons: 95 confirmed (Io, Europa, Ganymede, Callisto) · Diameter: 139,820 km' },
  saturn: { moons: 146, detail: 'Moons: 146 confirmed (Titan, Enceladus, Rhea, Dione, Tethys, Mimas) · Diameter: 116,460 km' },
  uranus: { moons: 28, detail: 'Moons: 28 confirmed (Titania, Oberon, Umbriel, Ariel, Miranda) · Axial tilt: 97.77°' },
  neptune: { moons: 16, detail: 'Moons: 16 confirmed (Triton, Proteus, Nereid) · Diameter: 49,244 km' },
  pluto: { moons: 5, detail: 'Moons: 5 (Charon, Styx, Nix, Kerberos, Hydra) · Diameter: 2,377 km' }
};

const GALAXY_VIEWS = [
  { label: 'Near Rim View', offset: [0.55, 0.32, 0.77], dist: 1400 },
  { label: 'Top-Down Disk', offset: [0.05, 0.96, 0.28], dist: 3800 },
  { label: 'Core Approach', offset: [0.35, 0.18, 0.92], dist: 650 }
];

const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
let galaxyViewsAdded = 0;
let planetsUpdated = 0;

for (const o of db.objects) {
  if (o.category === 'Galaxies' && (!Array.isArray(o.views) || o.views.length === 0)) {
    const baseDist = Number(o.viewDistance) || 3500;
    o.views = [
      { label: 'Near Rim View', offset: [0.55, 0.32, 0.77], dist: Math.max(450, Math.round(baseDist * 0.45)) },
      { label: 'Top-Down Disk', offset: [0.05, 0.96, 0.28], dist: Math.max(1200, Math.round(baseDist * 1.1)) },
      { label: 'Core Approach', offset: [0.35, 0.18, 0.92], dist: Math.max(250, Math.round(baseDist * 0.22)) }
    ];
    galaxyViewsAdded++;
  }
  const pm = PLANET_MOONS[o.id];
  if (pm) {
    o.physical = o.physical || {};
    o.physical.moonsCount = pm.moons;
    o.facts = Array.isArray(o.facts) ? o.facts : [];
    if (!o.facts.some(f => /Moons:/i.test(f))) o.facts.unshift(pm.detail);
    planetsUpdated++;
  }
}

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2) + '\n', 'utf8');

let html = fs.readFileSync(indexPath, 'utf8');
const dbMatch = html.match(/(<script type="application\/json" id="abyssal-data-base">)([\s\S]*?)(<\/script>)/);
if (!dbMatch) throw new Error('Could not find #abyssal-data-base');
const nl = html.includes('\r\n') ? '\r\n' : '\n';
html = html.replace(dbMatch[0], `${dbMatch[1]}${nl}${JSON.stringify(db, null, 2)}${nl}  ${dbMatch[3]}`);
fs.writeFileSync(indexPath, html, 'utf8');

console.log(`Polished ${planetsUpdated} Solar System bodies and added near/core/top-down views to ${galaxyViewsAdded} galaxies.`);
