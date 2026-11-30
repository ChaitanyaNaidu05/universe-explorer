const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const starsPath = path.join(root, 'workspace/observatory/research/package/data/stars.6.json');
const bordersPath = path.join(root, 'workspace/observatory/research/package/data/constellations.borders.json');
const indexPath = path.join(root, 'index.html');

const starsJson = JSON.parse(fs.readFileSync(starsPath, 'utf8'));
const bordersJson = JSON.parse(fs.readFileSync(bordersPath, 'utf8'));

// Pack 5,044 real Hipparcos stars (mag <= 6.0) as flat [raH, decDeg, mag, bv, ...]
const packedStars = [];
for (const f of starsJson.features || []) {
  const coords = f.geometry && f.geometry.coordinates;
  if (!coords || coords.length < 2) continue;
  const raDeg = ((Number(coords[0]) % 360) + 360) % 360;
  const raH = Number((raDeg / 15).toFixed(4));
  const dec = Number(Number(coords[1]).toFixed(3));
  const mag = Number(Number(f.properties?.mag ?? 5.5).toFixed(2));
  const bvRaw = parseFloat(f.properties?.bv);
  const bv = Number((Number.isFinite(bvRaw) ? bvRaw : 0.6).toFixed(2));
  packedStars.push(raH, dec, mag, bv);
}

// Pack 88 IAU constellation boundaries as polylines of [raH, decDeg]
const packedBorders = [];
for (const f of bordersJson.features || []) {
  const geom = f.geometry;
  if (!geom || !geom.coordinates) continue;
  const lines = geom.type === 'MultiLineString' ? geom.coordinates : (geom.type === 'LineString' ? [geom.coordinates] : []);
  for (const line of lines) {
    if (!Array.isArray(line) || line.length < 2) continue;
    packedBorders.push(line.map(([raDeg, decDeg]) => {
      const ra = ((Number(raDeg) % 360) + 360) % 360;
      return [Number((ra / 15).toFixed(3)), Number(Number(decDeg).toFixed(2))];
    }));
  }
}

let html = fs.readFileSync(indexPath, 'utf8');
// Remove previous embedded blocks if re-running
html = html.replace(/\s*<script type="application\/json" id="abyssal-hipparcos-stars">[\s\S]*?<\/script>/g, '');
html = html.replace(/\s*<script type="application\/json" id="abyssal-constellation-borders">[\s\S]*?<\/script>/g, '');

const anchor = '  <!-- =================================================================== -->\n  <!-- CORE UNIVERSE ENGINE';
const crlfAnchor = '  <!-- =================================================================== -->\r\n  <!-- CORE UNIVERSE ENGINE';
const target = html.includes(crlfAnchor) ? crlfAnchor : anchor;
if (!html.includes(target)) {
  throw new Error('Could not find CORE UNIVERSE ENGINE anchor in index.html');
}

const nl = html.includes('\r\n') ? '\r\n' : '\n';
const injection =
  `  <script type="application/json" id="abyssal-hipparcos-stars">${JSON.stringify(packedStars)}</script>${nl}` +
  `  <script type="application/json" id="abyssal-constellation-borders">${JSON.stringify(packedBorders)}</script>${nl}` +
  target;

html = html.replace(target, injection);
fs.writeFileSync(indexPath, html, 'utf8');
console.log(`Embedded ${packedStars.length / 4} Hipparcos stars and ${packedBorders.length} boundary polylines.`);
