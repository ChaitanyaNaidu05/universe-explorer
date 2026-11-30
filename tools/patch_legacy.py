from pathlib import Path
p=Path('index.html')
s=p.read_text()
def rep(a,b,n=1):
 global s
 if a not in s: raise SystemExit('MISSING: '+a[:100])
 s=s.replace(a,b,n)
rep('scene.fog = new THREE.FogExp2(0x03060d, 0.00018);','scene.fog = null; // Vacuum: no distance fog hiding astronomical destinations.')
rep('        0.1,\n        25000','        0.02,\n        50000')
rep("        DEFAULT_MOVE_SPEED: 24,","        DEFAULT_MOVE_SPEED: 24,\n        RENDER_BUDGET: 32768,")
# Reusable scratch objects in the central camera loop.
rep('      const wishDir = new THREE.Vector3();','      const wishDir = new THREE.Vector3();\n      const lookQuat = new THREE.Quaternion();\n      const targetVel = new THREE.Vector3();')
rep('        const lookQuat = new THREE.Quaternion().setFromEuler(euler);','        lookQuat.setFromEuler(euler);')
rep('        const targetVel = wishDir.multiplyScalar(targetSpeed);','        targetVel.copy(wishDir).multiplyScalar(targetSpeed);')
# Allow a moving destination to keep its arrival framing during warp.
rep('        cancelFlight() {','        updateFlightEndpoint(position, target) {\n          if (!activeFlight) return;\n          activeFlight.endPos.copy(position);\n          if (target) {\n            const dummy = new THREE.Object3D();\n            dummy.position.copy(position);\n            dummy.lookAt(target);\n            activeFlight.endQuat.copy(dummy.quaternion);\n          }\n        },\n        cancelFlight() {')
# Expose the existing procedural factories instead of duplicating them.
rep('      factories.createPlanet = createPlanet;','      factories.createPlanet = createPlanet;\n      factories.planetTextureCache = new Map();')
rep("      function createStar({ id, name, position, radius, colorCore, colorEdge, colorCorona, lightIntensity, lightDistance, systemName, description, facts, tags }) {","      function createStar({ id, name, position, radius, colorCore, colorEdge, colorCorona, lightIntensity, lightDistance, systemName, description, facts, tags, parentGroup, credibility = 'Fictional', objectType = 'Star', category = 'Stars', parentId = null, physical = null, viewDirection = null }) {")
rep("        const starGroup = new THREE.Group();\n        starGroup.position.set(position[0], position[1], position[2]);","        const starGroup = new THREE.Group();\n        starGroup.position.set(position[0], position[1], position[2]);\n        if (parentGroup) parentGroup.add(starGroup);")
rep("            type: 'Star',\n            category: 'Stars',","            type: objectType,\n            category,")
rep("            credibility: 'Observed',\n            object: starGroup,\n            viewDistance: radius * 4.5,","            credibility,\n            parentId,\n            physical,\n            object: starGroup,\n            viewDistance: radius * 4.5,\n            viewDirection,")
rep('          coreMat.uniforms.uTime.value += frame.dt;','          coreMat.uniforms.uTime.value = frame.simDays * 0.05;')
rep('            flare1.rotation.z += frame.deltaDays * 0.08;\n            flare2.rotation.y -= frame.deltaDays * 0.06;','            flare1.rotation.z = 0.2 + frame.simDays * 0.08;\n            flare2.rotation.y = 2.2 - frame.simDays * 0.06;')
rep('      function addOrbitingBody({ spec, orbit, parentGroup, systemName, orbitColor, orbitOpacity }) {','      factories.createStar = createStar;\n      factories.computeOrbitalPosition = computeOrbitalPosition;\n      factories.solveKepler = solveKepler;\n      factories.createOrbitLine = createOrbitLine;\n      factories.addOrbitingBody = addOrbitingBody;\n\n      function addOrbitingBody({ spec, orbit, parentGroup, systemName, orbitColor, orbitOpacity }) {')
rep("            credibility: 'Observed',\n            object: body.group,\n            viewDistance: (spec.radius || 2) * 4.2,","            credibility: spec.credibility || 'Fictional',\n            parentId: spec.parentId || null,\n            physical: spec.physical || null,\n            orbit,\n            object: body.group,\n            viewDistance: spec.viewDistance || (spec.radius || 2) * 4.2,\n            viewDirection: spec.viewDirection || null,")
# Nacre: preserve rendered radii, derive coherent periods from an assumed 1.05 Msun star.
rep("        facts: ['Spectral class: G1V golden-white', 'Anchor of the Nacre System at (0, 0, 0)', 'Surrounded by six major worlds and the Shatterbelt'],","        facts: ['Fictional G1V star; assumed mass 1.05 solar masses', 'Anchor of the Nacre System at local (0, 0, 0)', 'Six major worlds, five named moons and the Shatterbelt'],\n        credibility: 'Fictional', parentId: 'local-interstellar-region', physical: { distanceLy: null, note: 'Fictional system; no measured distance' },")
for old,new in [('period: 36','period: 76.5'),('period: 62','period: 139'),('period: 98','period: 224'),('period: 155','period: 357'),('period: 310','period: 780'),('period: 540','period: 1540')]:
 rep(old,new)
rep("'Orbital period: 36 sim days'","'Orbital period: 76.5 sim days (Keplerian, assumed 1.05 Msun)'")
rep("'Orbited by tidal moon Virel'","'Orbital period: 139 sim days; orbited by tidal moon Virel'")
rep("'Orbited by moon Sallow'","'Orbital period: 357 sim days; orbited by moon Sallow'")
# Twinwake: unequal masses, barycentric radii, stable circumbinary orbit.
rep("        facts: ['Binary pair with Twinwake Beta', 'Coordinates: (-1050, 180, -350)'],","        facts: ['Fictional 1.40 Msun primary; barycentric orbit', 'System local origin (-1050, 180, -350)'],\n        credibility: 'Fictional', parentId: 'twinwake-system', physical: { massSolar: 1.40 },")
rep("        facts: ['Binary companion to Twinwake Alpha', 'Orbital period: 24 sim days'],","        facts: ['Fictional 0.90 Msun companion; larger barycentric radius', 'Binary period: 24 sim days; physical separation 0.222 AU'],\n        credibility: 'Fictional', parentId: 'twinwake-system', physical: { massSolar: 0.90 },")
rep("        position: [-9, 0, 0],","        position: [-4.7, 0, 0],")
rep("        position: [9, 0, 0],","        position: [7.3, 0, 0],")
rep("        const angle = (frame.simDays / 24) * Math.PI * 2;\n        binaryPivot.rotation.y = angle;","        const rel = new THREE.Vector3();\n        factories.computeOrbitalPosition({ a: 12, e: 0.04, period: 24, m0: 0 }, frame.simDays, rel);\n        twinA.position.copy(rel).multiplyScalar(-0.90 / 2.30);\n        twinB.position.copy(rel).multiplyScalar(1.40 / 2.30);")
rep("        orbit: { a: 42, e: 0.04, i: 0.08, omega: 1.0, lan: 0.4, period: 110, m0: 2.0 },","        orbit: { a: 42, e: 0.02, i: 0.08, omega: 1.0, lan: 0.4, period: 164, m0: 2.0 },")
rep("          facts: ['Orbits both Twinwake stars', 'Orbital radius: 42 units'],","          facts: ['Circumbinary orbit outside the approximate stability boundary', 'Rendered radius 42 u; physical semi-major axis 0.78 AU; period 164 d'],\n          credibility: 'Fictional', parentId: 'twinwake-system', physical: { aAU: 0.78, periodDays: 164 },")
rep("          credibility: 'Speculative',\n          object: orbitalStructure,","          credibility: 'Speculative',\n          parentId: 'twinwake-system',\n          object: orbitalStructure,")
# Minor bodies: correct hard-coded periods and make pause truly freeze all motion.
rep('      const { THREE, scene, registry } = ctx;','      const { THREE, scene, registry, camera } = ctx;')
rep('const period = 195 + (r - 64) * 4.8 + (rand() - 0.5) * 12;','const period = 365.25 * Math.sqrt(Math.pow(r / 55, 3) / 1.05);')
rep('const orisonAngle = 5.1 + (days / 540) * Math.PI * 2;','const orisonAngle = 5.1 + (days / 1540) * Math.PI * 2;')
rep('const cometOrbit = { a: 84, e: 0.64, i: 0.28, period: 260, m0: 0.4 };','const cometOrbit = { a: 84, e: 0.64, i: 0.28, period: 751, m0: 0.4 };')
rep('const vAng = (days / 680) * Math.PI * 2;','const vAng = (days / 2014) * Math.PI * 2;')
rep("          credibility: 'Observed',","          credibility: 'Fictional',",20)
rep("        update(frame) {\n          const days = frame.simDays;","        update(frame) {\n          const days = frame.simDays;\n          const nearNacre = camera.position.length() < 900;\n          if (!nearNacre && days === lastMinorDays) return;\n          lastMinorDays = days;")
rep('      const antiSolar = new THREE.Vector3();','      let lastMinorDays = -1;\n      const antiSolar = new THREE.Vector3();')
# Exotic objects: honest classification and pause behaviour.
rep("          type: 'Supermassive Black Hole',","          type: 'Fictional Supermassive Black Hole',")
rep("          description: 'Please maintain a respectful distance. A colossal singularity surrounded by a relativistic-looking plasma accretion disk.',","          description: 'Please maintain a respectful distance. A fictional colossal black hole with an artistic plasma accretion disk; not an observed discovery.',")
rep("          type: 'Millisecond Pulsar',","          type: 'Fictional Millisecond Pulsar',")
rep("'Twin opposing relativistic jets'","'Twin opposing radiation beams (not resolved jets)'")
rep('const tBoost = frame.paused ? 0.15 : 1.0;','const tBoost = frame.paused ? 0 : 1.0;')
rep('const mult = frame.paused ? 0.1 : 1.0;','const mult = frame.paused ? 0 : 1.0;')
rep('dummy.lookAt(dysonGroup.position);','dummy.lookAt(0, 0, 0);')
rep("          credibility: 'Hypothetical / Theoretical',","          credibility: 'Theoretical',")
# Deep space: retain the three original procedural spirals as reusable world objects.
rep('        skyGroup.add(gGroup);\n        return gGroup;','        worldGroup.add(gGroup);\n        return gGroup;')
rep('      // 5. Near-Camera Interstellar Dust','      ctx.deepSpaceGalaxies = galaxies;\n      ctx.deepSpaceSky = skyGroup;\n\n      // 5. Near-Camera Interstellar Dust')
rep('          // Subtle galaxy drift\n          for (let i = 0; i < galaxies.length; i++) {\n            galaxies[i].rotation.y += frame.dt * 0.004 * (i % 2 === 0 ? 1 : -1);\n          }','          // Galaxies are destinations now: no decorative per-frame spin.')
# Polish: flares follow their actual stars rather than stale coordinates.
rep("        sprite.position.set(s.pos[0], s.pos[1], s.pos[2]);","        const starEntry = registry.get(['asterion','vespers-lantern','twinwake-a'][flareSprites.length]);\n        if (starEntry && starEntry.object) starEntry.object.add(sprite); else sprite.position.set(s.pos[0], s.pos[1], s.pos[2]);\n        sprite.position.set(0, 0, 0);")
p.write_text(s)
print('legacy patches applied',len(s))
