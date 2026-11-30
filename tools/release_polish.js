const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const dbPath = path.join(root, 'astronomical_data_base.json');
const indexPath = path.join(root, 'index.html');

const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

const CUSTOM_VIEWS = {
  'milky-way': [
    { label: 'Core & Sgr A* Close', offset: [0.35, 0.35, 0.87], dist: 8500 },
    { label: 'Spiral Arm Dive', offset: [0.45, 0.52, 0.72], dist: 24000 },
    { label: 'Top-Down Disk', offset: [0.1, 0.96, 0.25], dist: 52000 },
    { label: 'Edge-On Profile', offset: [0.95, 0.06, 0.30], dist: 46000 }
  ],
  'andromeda-m31': [
    { label: 'Close Core & Arms', offset: [0.28, 0.42, 0.86], dist: 18000 },
    { label: 'Tilted 77° Classic', offset: [0.28, 0.34, 0.90], dist: 44000 },
    { label: 'Face-On Spiral', offset: [0.18, 0.96, 0.22], dist: 56000 }
  ],
  'triangulum-m33': [
    { label: 'Near Spiral Close', offset: [0.22, 0.72, 0.66], dist: 12000 },
    { label: 'Face-On View', offset: [0.18, 0.82, 0.54], dist: 26000 },
    { label: 'Low Oblique', offset: [0.75, 0.24, 0.61], dist: 28000 }
  ],
  'whirlpool-m51': [
    { label: 'Close Spiral & Bridge', offset: [0.25, 0.78, 0.57], dist: 16000 },
    { label: 'Face-On Grand Design', offset: [0.16, 0.88, 0.45], dist: 34000 },
    { label: 'Companion NGC 5195', offset: [0.72, 0.45, 0.53], dist: 28000 }
  ],
  'sombrero-m104': [
    { label: 'Near Dust Ring', offset: [0.24, 0.14, 0.96], dist: 18000 },
    { label: 'Sombrero Edge', offset: [0.22, 0.09, 0.97], dist: 34000 },
    { label: 'Top-Down Ring', offset: [0.1, 0.96, 0.25], dist: 38000 }
  ],
  'centaurus-a': [
    { label: 'Close Dust Lane & Jets', offset: [0.35, 0.18, 0.92], dist: 16000 },
    { label: 'Dust Band View', offset: [0.35, 0.16, 0.92], dist: 32000 },
    { label: 'Jet Axis', offset: [0.75, 0.45, 0.48], dist: 36000 }
  ],
  'messier-87': [
    { label: 'M87* SMBH Core', offset: [0.35, 0.28, 0.89], dist: 140 },
    { label: 'Close Relativistic Jet', offset: [0.45, 0.35, 0.82], dist: 12000 },
    { label: 'Halo & Jet Panorama', offset: [0.62, 0.28, 0.73], dist: 42000 }
  ],
  'hoags-object': [
    { label: 'Close Blue Ring', offset: [0.2, 0.76, 0.62], dist: 16000 },
    { label: 'Ring Face-On', offset: [0.15, 0.82, 0.55], dist: 36000 },
    { label: 'Oblique Ring', offset: [0.62, 0.35, 0.70], dist: 38000 }
  ],
  'laniakea-supercluster': [
    { label: 'Close Filament Flow', offset: [0.4, 0.35, 0.85], dist: 650 },
    { label: 'Supercluster Basin', offset: [0.3, 0.65, 0.70], dist: 1500 }
  ],
  'bootes-void': [
    { label: 'Void Interior', offset: [0.35, 0.3, 0.88], dist: 550 },
    { label: 'Void Boundary Shell', offset: [0.4, 0.4, 0.82], dist: 1850 }
  ],
  'bullet-cluster': [
    { label: 'Shocked Plasma Core', offset: [0.25, 0.22, 0.94], dist: 550 },
    { label: 'Dark-Matter Halos', offset: [0.2, 0.35, 0.91], dist: 1250 }
  ],
  'ton-618': [
    { label: 'Event Horizon Close', offset: [0.25, 0.22, 0.94], dist: 165 },
    { label: 'Relativistic Jet & Disk', offset: [0.42, 0.32, 0.85], dist: 420 }
  ],
  'gn-z11': [
    { label: 'Young Core Close-Up', offset: [0.35, 0.3, 0.88], dist: 320 },
    { label: 'Proto-Galaxy View', offset: [0.35, 0.45, 0.82], dist: 880 }
  ],
  'the-silent-observatory': [
    { label: 'Interferometer Core', offset: [0.35, 0.25, 0.9], dist: 38 },
    { label: 'Full Array Aperture', offset: [0.45, 0.35, 0.82], dist: 105 }
  ]
};

const UPDATED_FACTS = {
  'the-seam': ['(-31000, 3200, 22000) · General-relativistic traversable wormhole topology', 'Throat radius ~8 u · Outer funnel aperture ~28 u'],
  'counter-sink': ['(34000, 4100, -24000) · Maximum extension of Schwarzschild spacetime', 'Emits continuous relativistic outflow shells'],
  'the-cold-threshold': ['(32000, 4200, 16500) · Tidal disruption radius R_t ≈ R_* (M_BH / M_*)^(1/3)', 'Bound stellar debris forms a luminous accretion flare ribbon'],
  'the-borrowed-star': ['(15200, 1850, -5600) · General-relativistic microlensing θ_E = sqrt(4GM / c²D)', 'Background source amplification peaks at exact alignment'],
  'the-quiet-engine': ['(-22500, 2800, -18500) · Deep-void SMBH horizon & plasma disk', 'Doppler-beamed relativistic accretion flow'],
  'bellwether': ['(18400, -1200, 14800) · Rapidly spinning pulsar beacon', 'Bipolar magnetic synchrotron beams'],
  'choir-of-needles': ['(-16800, 1400, 11400) · 420 orbital resonant spire collectors'],
  'hush': ['(-17600, -1200, -13800) · Starless rogue ice planet with moonlets']
};

let touched = 0;
for (const o of db.objects) {
  if (CUSTOM_VIEWS[o.id]) {
    o.views = CUSTOM_VIEWS[o.id];
    if (['milky-way', 'andromeda-m31', 'triangulum-m33', 'whirlpool-m51', 'sombrero-m104', 'centaurus-a', 'messier-87', 'hoags-object'].includes(o.id)) {
      o.viewDistance = o.views[1].dist;
    } else if (['laniakea-supercluster', 'bootes-void', 'bullet-cluster', 'ton-618', 'gn-z11', 'the-silent-observatory'].includes(o.id)) {
      o.viewDistance = o.views[1].dist;
    }
    touched++;
  } else if (['Nebulae', 'Galaxies', 'Regions'].includes(o.category) || ['pleiades', 'omega-centauri'].includes(o.id)) {
    const baseDist = Number(o.viewDistance) || 5000;
    if (o.category === 'Nebulae') {
      o.viewDistance = Math.min(baseDist, 4500);
      o.views = [
        { label: 'Core Immersion', offset: [0.25, 0.22, 0.94], dist: Math.max(250, Math.round(o.viewDistance * 0.35)) },
        { label: 'Full Nebula Cloud', offset: [0.35, 0.35, 0.87], dist: o.viewDistance },
        { label: 'Edge Rim View', offset: [0.85, 0.18, 0.49], dist: Math.round(o.viewDistance * 1.35) }
      ];
      touched++;
    } else if (o.category === 'Galaxies') {
      o.viewDistance = Math.min(baseDist, 26000);
      o.views = [
        { label: 'Core Close-Up', offset: [0.28, 0.24, 0.93], dist: Math.max(350, Math.round(o.viewDistance * 0.28)) },
        { label: 'Near Spiral View', offset: [0.45, 0.38, 0.81], dist: o.viewDistance },
        { label: 'Top-Down Disk', offset: [0.1, 0.96, 0.25], dist: Math.round(o.viewDistance * 1.35) }
      ];
      touched++;
    }
  }
  if (UPDATED_FACTS[o.id]) {
    o.facts = UPDATED_FACTS[o.id];
    touched++;
  }
}

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2) + '\n', 'utf8');

let html = fs.readFileSync(indexPath, 'utf8');
const dbMatch = html.match(/(<script type="application\/json" id="abyssal-data-base">)([\s\S]*?)(<\/script>)/);
if (!dbMatch) throw new Error('Could not find #abyssal-data-base');
const nl = html.includes('\r\n') ? '\r\n' : '\n';
html = html.replace(dbMatch[0], `${dbMatch[1]}${nl}${JSON.stringify(db, null, 2)}${nl}  ${dbMatch[3]}`);
fs.writeFileSync(indexPath, html, 'utf8');

console.log('Release polish applied updates:', touched);
