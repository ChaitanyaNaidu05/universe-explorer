const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const browser = await chromium.launch({ headless: true, args: ['--use-gl=swiftshader', '--enable-webgl', '--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  const errors = [], warnings = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); if (m.type() === 'warning') warnings.push(m.text()); });
  page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));
  const report = { errors, warnings, checks: [] };
  const check = (name, ok, detail='') => { report.checks.push({ name, ok, detail }); console.log((ok?'PASS':'FAIL')+' '+name+(detail?' — '+detail:'')); };
  await page.goto('http://127.0.0.1:8000/index.html', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForFunction(() => window.ABYSSAL && window.ABYSSAL.getObjects().length > 100, null, { timeout: 30000 });
  await page.waitForTimeout(2500);
  const init = await page.evaluate(() => {
    const A = window.ABYSSAL, ctx = A.getContext();
    return { objects: A.getObjects().length, modules: ctx.renderer.info.render, three: ctx.THREE.REVISION,
      ids: A.getObjects().map(o=>o.id), categories: [...new Set(A.getObjects().map(o=>o.category))] };
  });
  check('Three.js 0.170.0', init.three === '170', init.three);
  check('Registry initialized', init.objects >= 120, init.objects + ' objects');
  const required = ['asterion','sere','pelagia','cindervale','myr','niveus','orison','virel','sallow','canto','brine','vesper-m','vespers-lantern','emberfall','glimmer','twinwake-a','twinwake-b','bifrost-world','twinwake-ring','the-shatterbelt','junes-errand','vellum','the-unpaid-moon','surveyor-buoy-7','the-quiet-engine','bellwether','the-seam','choir-of-needles','counter-sink','hush','sun','mercury','venus','earth','moon','mars','ceres','jupiter','saturn','uranus','neptune','pluto','kuiper-belt','main-asteroid-belt','alpha-centauri-a','alpha-centauri-b','proxima-centauri','proxima-b','sirius-a','sirius-b','trappist-1','trappist-1-b','trappist-1-h','kepler-16b','cygnus-x1-bh','sagittarius-a-star','m87-star','milky-way','andromeda','triangulum','messier-87','large-magellanic-cloud','small-magellanic-cloud','binary-abyss','glass-cathedral','drowned-sun','wandering-choir','lantern-reef','pendulum-court','last-aperture','borrowed-star'];
  check('All legacy + new key IDs present', required.every(id=>init.ids.includes(id)), required.filter(id=>!init.ids.includes(id)).join(',')||'all present');
  check('Galaxy/Nebula/Region categories', ['Galaxies','Nebulae','Regions'].every(c=>init.categories.includes(c)), init.categories.join(','));
  await page.screenshot({ path: 'research/view-nacre.png' });
  // Pause / speed test
  const motion = await page.evaluate(async () => {
    const A=window.ABYSSAL, ctx=A.getContext(); ctx.time.setSpeed(200); ctx.time.setPaused(false);
    const get=()=>{const v=new ctx.THREE.Vector3(); A.getObject('earth').object.getWorldPosition(v); const a=A.getObject('alpha-centauri-a').object.position.clone(); const b=A.getObject('alpha-centauri-b').object.position.clone(); return {earth:v.toArray(),a:a.toArray(),b:b.toArray(),days:ctx.time.simDays};};
    const p1=get(); await new Promise(r=>setTimeout(r,700)); const p2=get(); ctx.time.setPaused(true); const p3=get(); await new Promise(r=>setTimeout(r,700)); const p4=get(); ctx.time.setPaused(false); ctx.time.setSpeed(1);
    const moved=Math.hypot(p2.earth[0]-p1.earth[0],p2.earth[2]-p1.earth[2]); const frozen=Math.hypot(p4.earth[0]-p3.earth[0],p4.earth[2]-p3.earth[2]);
    const bary=Math.hypot(p2.a[0]*1.10+p2.b[0]*.907,p2.a[1]*1.10+p2.b[1]*.907,p2.a[2]*1.10+p2.b[2]*.907);
    return {moved,frozen,bary,days:p4.days};
  });
  check('Planetary orbital motion', motion.moved > 0.01, 'Δ='+motion.moved.toFixed(3));
  check('Pause freezes orbits', motion.frozen < 1e-6, 'Δ='+motion.frozen.toExponential(2));
  check('Alpha Cen barycenter', motion.bary < 1e-6, '|Σmr|='+motion.bary.toExponential(2));
  // Warp helper
  async function warp(id, shot) {
    const ok = await page.evaluate(async (id) => {
      const A=window.ABYSSAL, ctx=A.getContext();
      const done=new Promise(res=>{const off=ctx.events.on('navigation:warpEnd',d=>{off();res(d.id===id);});setTimeout(()=>res(false),25000);});
      const started=ctx.navigation.warpTo(id); return started && await done;
    }, id);
    check('Warp arrival: '+id, ok);
    if (shot) { await page.waitForTimeout(400); await page.screenshot({ path: 'research/'+shot }); }
    return ok;
  }
  await warp('saturn','view-saturn.png');
  await warp('earth','view-earth.png');
  await warp('trappist-1-system','view-trappist.png');
  await warp('alpha-centauri-system','view-alpha.png');
  await warp('kepler-16b','view-kepler.png');
  await warp('cygnus-x1-system','view-cygx1.png');
  await warp('binary-abyss','view-abyss.png');
  await warp('andromeda','view-andromeda.png');
  await warp('messier-87','view-m87.png');
  await warp('lantern-reef','view-nursery.png');
  await warp('glass-cathedral','view-cathedral.png');
  await warp('asterion','view-home.png');
  // Search / atlas / map
  const uiTest = await page.evaluate(() => {
    const search=document.getElementById('atlas-search-input'); search.value='TRAPPIST'; search.dispatchEvent(new Event('input'));
    const cards=[...document.querySelectorAll('.atlas-card')].map(c=>c.textContent);
    const mode=document.getElementById('nav-map-mode'); mode.value='galaxies'; mode.dispatchEvent(new Event('change'));
    const dest=document.getElementById('nav-dest-select'); const opts=[...dest.options].map(o=>o.value);
    return {cards:cards.length,hasTrap:cards.some(c=>c.includes('TRAPPIST')),galaxyOpts:opts.includes('andromeda')&&opts.includes('messier-87')};
  });
  check('Atlas search filters', uiTest.hasTrap && uiTest.cards>0, uiTest.cards+' cards');
  check('Destination map galaxy layer', uiTest.galaxyOpts);
  // Inspiral
  const insp = await page.evaluate(async () => {
    const A=window.ABYSSAL,ctx=A.getContext(); ctx.navigation.warpTo('binary-abyss'); await new Promise(r=>setTimeout(r,6000));
    ctx.universe.startInspiral(); const before=ctx.universe.getInspiralState(); await new Promise(r=>setTimeout(r,2500)); const after=ctx.universe.getInspiralState(); ctx.universe.resetInspiral(); return {before,after};
  });
  check('Fictional inspiral progresses', insp.after > insp.before, JSON.stringify(insp));
  // Performance sample
  const perf = await page.evaluate(async () => {
    const ctx=window.ABYSSAL.getContext(); let frames=0; const t0=performance.now();
    await new Promise(res=>{function f(){frames++;if(performance.now()-t0<3000)requestAnimationFrame(f);else res();}requestAnimationFrame(f);});
    return {fps:frames/((performance.now()-t0)/1000),render:ctx.renderer.info.render};
  });
  report.performance = perf; console.log('PERF', JSON.stringify(perf));
  check('No browser console/page errors', errors.length === 0, errors.slice(0,5).join(' | '));
  fs.writeFileSync('research/test-report.json', JSON.stringify(report, null, 2));
  await browser.close();
  const failed=report.checks.filter(c=>!c.ok); console.log('SUMMARY', report.checks.length-failed.length+'/'+report.checks.length+' passed');
  process.exit(failed.length?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
