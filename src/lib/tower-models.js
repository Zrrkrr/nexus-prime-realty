// 3D models for the tower explorer: a small kit of shape helpers, the surrounding city, the tower's floors and the
// furniture in each room. Everything is plain Three.js geometry generated in code (no model files). Static pieces are
// merged into one mesh per material ("bake"), so hundreds of objects cost a few draw calls.

const rnd = (a, b) => { const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return s - Math.floor(s); };

export function makeKit(THREE) {
  const mesh = (geo, mat, x, y, z, parent) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; };
  const kit = {
    mesh,
    box: (w, h, d, mat, x, y, z, p) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y + h / 2, z, p),
    rbox: (w, h, d, r, mat, x, y, z, p) => mesh(new THREE.RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001)), mat, x, y + h / 2, z, p),
    cyl: (rt, rb, h, mat, x, y, z, p, seg = 16) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y + h / 2, z, p),
    sph: (r, mat, x, y, z, p, ws = 12, hs = 8) => mesh(new THREE.SphereGeometry(r, ws, hs), mat, x, y, z, p),
    tor: (r, t, mat, x, y, z, p) => { const m = mesh(new THREE.TorusGeometry(r, t, 6, 20), mat, x, y, z, p); m.rotation.x = Math.PI / 2; return m; },
    grp: (x, z, ry, p, y = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; p.add(g); return g; },
    // A box whose texture repeats every tu x tv metres instead of stretching (windows stay window-sized)
    tiled: (w, h, d, mat, x, y, z, p, tu, tv) => {
      const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv;
      const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];          // faces: +x -x +y -y +z -z
      for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) { const i = f * 4 + v; uv.setXY(i, uv.getX(i) * dims[f][0] / tu, uv.getY(i) * dims[f][1] / tv); }
      return mesh(g, mat, x, y + h / 2, z, p);
    },
    // Merge every mesh under `stage` into one mesh per material, in stage space. Returns the merged meshes.
    bake(stage) {
      stage.updateMatrixWorld(true);
      const inv = stage.matrixWorld.clone().invert(), m4 = new THREE.Matrix4(), byMat = new Map();
      stage.traverse(o => {
        if (!o.isMesh) return;
        const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
        for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
        g.applyMatrix4(m4.multiplyMatrices(inv, o.matrixWorld));
        o.geometry.dispose();
        if (!byMat.has(o.material)) byMat.set(o.material, []);
        byMat.get(o.material).push(g);
      });
      stage.clear();
      return [...byMat].map(([mat, list]) => { const m = new THREE.Mesh(THREE.mergeGeometries(list), mat); m.castShadow = m.receiveShadow = true; stage.add(m); return m; });
    },
  };
  return kit;
}

// ---------- canvas textures ----------
export function makeTextures(THREE) {
  const tex = (w, h, draw, repeat = true) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  // tower glazing: 4 bays per tile, one floor high, with frames, curtains and a few lit rooms
  const facade = seed => tex(256, 64, (g, w, h) => {
    g.fillStyle = '#d9d4c9'; g.fillRect(0, 0, w, h);                          // spandrel / frame colour
    for (let b = 0; b < 4; b++) {
      const x = b * 64 + 4, r = rnd(seed, b);
      const grd = g.createLinearGradient(0, 8, 0, 56);
      grd.addColorStop(0, r > .72 ? '#f4d59a' : '#5f7ea8'); grd.addColorStop(1, r > .72 ? '#d9a865' : '#2b3f66');
      g.fillStyle = grd; g.fillRect(x, 8, 56, 48);
      g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x, 8, 56, 6);         // sky reflection
      if (r > .3 && r < .72) { g.fillStyle = 'rgba(236,228,212,.85)'; g.fillRect(x, 8, 10 + r * 14, 48); }   // curtain
      g.fillStyle = '#b8923f'; g.fillRect(x + 27, 8, 2, 48);                  // mullion
    }
    g.fillStyle = '#c8c2b5'; g.fillRect(0, 56, w, 8);
  });
  // city blocks: 4 x 4 windows per tile
  const city = (seed, base, glass, lit) => tex(128, 128, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const r = rnd(seed + i, j); g.fillStyle = r > .8 ? lit : glass; g.fillRect(i * 32 + 4, j * 32 + 6, 24, 20);
    }
  });
  const sky = tex(4, 512, (g, w, h) => {
    const grd = g.createLinearGradient(0, 0, 0, h);
    // blue hour, after the logo: deep navy overhead, Persian blue, a band of gold at the horizon
    grd.addColorStop(0, '#060b24'); grd.addColorStop(.22, '#0f1d5c'); grd.addColorStop(.38, '#2a3f8a'); grd.addColorStop(.46, '#a7865a');
    grd.addColorStop(.5, '#e0b46e'); grd.addColorStop(.53, '#5a4a3a'); grd.addColorStop(1, '#1a1a26');
    g.fillStyle = grd; g.fillRect(0, 0, w, h);
  }, false);
  const road = tex(64, 64, (g, w, h) => { g.fillStyle = '#4e5157'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${rnd(i, 1) * .05})`; g.fillRect(rnd(i, 2) * w, rnd(i, 3) * h, 1, 1); } });
  const art = seed => tex(128, 96, (g, w, h) => {
    const pal = [['#e9dcc6', '#b5653f', '#1c39bb', '#b8923f'], ['#f1ede6', '#2b2b2b', '#9aa3ab', '#c8ae86'], ['#1b2442', '#b8923f', '#e2c47a', '#6f8a56']][seed % 3];
    g.fillStyle = pal[0]; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 5; i++) { g.fillStyle = pal[1 + (i % 3)]; g.globalAlpha = .85;
      g.beginPath(); g.arc(rnd(seed, i) * w, rnd(seed + 3, i) * h, 10 + rnd(seed + 5, i) * 30, 0, Math.PI * 2); g.fill(); }
    g.globalAlpha = 1; g.strokeStyle = pal[1]; g.lineWidth = 3; g.beginPath(); g.moveTo(0, h * .7); g.bezierCurveTo(w * .3, h * .3, w * .6, h, w, h * .4); g.stroke();
  }, false);
  // the brand sign: gold name on dark navy, logo drawn in by the caller once it loads
  const sign = (logo) => tex(1024, 192, (g, w, h) => {
    g.fillStyle = '#0f1a3d'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#b8923f'; g.lineWidth = 6; g.strokeRect(10, 10, w - 20, h - 20);
    if (logo) { g.save(); g.beginPath(); g.arc(110, h / 2, 72, 0, Math.PI * 2); g.clip(); g.drawImage(logo, 38, h / 2 - 72, 144, 144); g.restore(); }
    g.fillStyle = '#e2c47a'; g.font = '500 84px "Cormorant Garamond", Georgia, serif'; g.textBaseline = 'middle';
    g.fillText('NEXUS PRIME', 215, h / 2 - 16);
    g.fillStyle = '#b8923f'; g.font = '600 30px "DM Sans", sans-serif'; g.fillText('R E A L T Y', 220, h / 2 + 50);
  }, false);
  return { facade, city, sky, road, art, sign, tex };
}

// ---------- the city around the site ----------
// Returns { update(dt) } which drives the traffic.
export function buildEnvironment(THREE, kit, scene, T, M) {
  const { box, tiled, cyl, bake, grp } = kit;
  const CELL = 96, ROAD = 14, N = 4, SPAN = CELL * N * 2;
  const std = o => new THREE.MeshStandardMaterial(o);

  // sky dome (ignores fog so the horizon stays clean)
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1700, 32, 16), new THREE.MeshBasicMaterial({ map: T.sky, side: THREE.BackSide, fog: false, depthWrite: false }));
  scene.add(dome);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(5000, 5000), std({ color: 0xa3ad8c, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -.02; ground.receiveShadow = true; scene.add(ground);

  const stage = new THREE.Group(); scene.add(stage);
  const asphalt = std({ map: T.road, roughness: .95 }), pave = std({ color: 0xd6d1c6, roughness: .9 }), plot = std({ color: 0xc9c4b8, roughness: 1 });
  const lawn = std({ color: 0x8ea36f, roughness: 1 }), marking = std({ color: 0xf2efe6, roughness: .8 });
  T.road.repeat.set(40, 1);
  const lines = [];
  for (let k = -N; k <= N - 1; k++) lines.push(k * CELL + CELL / 2);
  lines.forEach(c => {
    // where roads cross, the two surfaces sit a few cm apart so they never fight over the same depth (no flicker)
    box(SPAN, .06, ROAD, asphalt, 0, 0, c, stage); box(ROAD, .1, SPAN, asphalt, c, 0, 0, stage);
    [-1, 1].forEach(s => { box(SPAN, .18, 3, pave, 0, 0, c + s * (ROAD / 2 + 1.5), stage); box(3, .22, SPAN, pave, c + s * (ROAD / 2 + 1.5), 0, 0, stage); });
    for (let t = -SPAN / 2; t < SPAN / 2; t += 9) {                           // centre-line dashes, skipping crossings
      if (lines.some(o => Math.abs(t - o) < ROAD)) continue;
      box(4, .085, .18, marking, t, 0, c, stage); box(.18, .125, 4, marking, c, 0, t, stage);
    }
  });

  // blocks: plots with buildings, an occasional park; the centre cell is the site
  const mats = [
    std({ map: T.city(1, '#d8d2c4', '#7a8fae', '#f1d9a6'), roughness: .7 }),
    std({ map: T.city(9, '#a9b4c4', '#3f5677', '#e8edf5'), roughness: .25, metalness: .3 }),
    std({ map: T.city(17, '#e6dccb', '#93806a', '#f6e1b5'), roughness: .8 }),
    std({ map: T.city(25, '#c3c0b8', '#55606f', '#efe1c0'), roughness: .6 }),
  ];
  const roofMat = std({ color: 0x9b978e, roughness: .9 }), metal = std({ color: 0xb7bcc2, roughness: .4, metalness: .6 });
  const treeSpots = [], sideSpots = [], NEAR = 240;                       // within NEAR metres: real Sketchfab models instead
  for (let i = -N + 1; i <= N - 1; i++) for (let j = -N + 1; j <= N - 1; j++) {
    const cx = i * CELL, cz = j * CELL, inner = CELL - ROAD - 6;
    if (i === 0 && j === 0) continue;
    const far = Math.max(Math.abs(i), Math.abs(j));
    if (rnd(i, j) < .14) {                                                    // park
      box(inner, .12, inner, lawn, cx, 0, cz, stage);
      for (let t = 0; t < 26; t++) treeSpots.push([cx + (rnd(t, i * 7 + j) - .5) * inner * .9, cz + (rnd(t, j * 5 + i) - .5) * inner * .9]);
      continue;
    }
    box(inner, .1, inner, plot, cx, 0, cz, stage);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz], q) => {
      const r = rnd(i * 4 + q, j * 3 + q); if (r < .2) return;
      // low-rise near the site so the tower stays the landmark, taller further out
      const w = 14 + rnd(q, i + j) * 18, d = 14 + rnd(j, q + i) * 18, h = 7 + rnd(i + q, j) * [0, 9, 20, 55][far];
      const x = cx + sx * inner / 4, z = cz + sz * inner / 4;
      if (Math.hypot(x, z) < 180) return;                                    // keep both camera orbits (92 m desktop, 150 m phone) clear
      if (Math.hypot(x, z) < NEAR) { sideSpots.push([x, z, (q % 2) * Math.PI / 2 + (r > .6 ? Math.PI : 0), .62 + r * .12]); return; }   // real model here
      tiled(w, h, d, mats[(i + j + q + 8) % 4], x, 0, z, stage, 12, 13.2);
      box(w + .4, .8, d + .4, roofMat, x, h, z, stage);                       // parapet
      box(w - 2, .2, d - 2, roofMat, x, h, z, stage);
      if (r > .5) { cyl(1.4, 1.4, 2.6, metal, x + w / 4, h + .8, z - d / 4, stage); box(3, 1.6, 2, metal, x - w / 4, h + .8, z + d / 5, stage); }
    });
    for (let t = 0; t < 4; t++) treeSpots.push([cx + (rnd(t, i) - .5) * inner * .2, cz + inner / 2 - 2]);
  }
  // street trees and lamps along every pavement
  const lamps = [];
  lines.forEach(c => { for (let t = -SPAN / 2 + 6; t < SPAN / 2; t += 16) {
    if (lines.some(o => Math.abs(t - o) < ROAD)) continue;
    const off = ROAD / 2 + 4.5;
    treeSpots.push([t, c + off], [t + 8, c - off], [c + off, t + 4], [c - off, t + 12]);
    if ((t / 16 | 0) % 2 === 0) lamps.push([t + 4, c + off - 1.2, 0], [c - off + 1.2, t + 8, Math.PI / 2]);
  } });

  // the site: lawn, driveway, pool with deck and loungers, hedges
  const site = new THREE.Group(); stage.add(site);
  box(CELL - ROAD - 6, .12, CELL - ROAD - 6, lawn, 0, 0, 0, site);
  box(10, .14, 30, pave, 0, 0, 25, site);                                     // drive to the entrance
  const deck = std({ color: 0x9c7552, roughness: .8 }), water = std({ color: 0x3fa6c9, roughness: .1, metalness: .1, emissive: 0x0b4f6c, emissiveIntensity: .25 });
  box(26, .2, 14, deck, -24, 0, -26, site); box(20, .22, 8, water, -24, 0, -27, site);
  for (let k = 0; k < 4; k++) { const g = grp(-32 + k * 5, -20.6, Math.PI, site); box(.8, .3, 2, M.linen, 0, .2, 0, g); const b = box(.8, .6, .1, M.linen, 0, .4, -.95, g); b.rotation.x = -.6; }
  [[-12, 28], [12, 28], [28, -10], [28, 10], [-28, 8]].forEach(([x, z]) => box(x === 28 ? 1.2 : 10, 1, x === 28 ? 10 : 1.2, lawn, x, 0, z, site));
  for (let k = 0; k < 14; k++) treeSpots.push([-36 + rnd(k, 1) * 72, 31 + rnd(k, 2) * 5], [31 + rnd(k, 3) * 5, -30 + rnd(k, 4) * 60]);
  const palmSpots = [[-5.5, 14], [5.5, 14], [-5.5, 26], [5.5, 26], [-5.5, 36], [5.5, 36], [-37, -19], [-11, -19], [-37, -33], [-11, -33], [24, 20], [-24, 20]]
    .map(([x, z], k) => [x, z, rnd(k, 3) * 6.28, .85 + rnd(k, 4) * .3]);

  bake(stage);
  // near trees become real models (returned below); the procedural ones fill in the distance
  const near = [], far = [];
  // only realistic trees now (nearest first, capped for speed); the old procedural blob trees are dropped
  const cap = matchMedia('(pointer: coarse)').matches ? 60 : 140;            // trees are the biggest per-frame cost
  treeSpots.sort((a, b) => Math.hypot(a[0], a[1]) - Math.hypot(b[0], b[1])).forEach(p => (near.length < cap ? near : far).push(p));
  treeSpots.length = 0;

  // trees: one instanced trunk + one instanced crown, varied in size and colour
  const n = treeSpots.length, dummy = new THREE.Object3D(), col = new THREE.Color();
  const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(.18, .3, 3, 6), std({ color: 0x6d5642, roughness: 1 }), n);
  const crowns = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(2.4, 1), std({ color: 0xffffff, roughness: 1, flatShading: true }), n);
  treeSpots.forEach(([x, z], k) => {
    const s = .75 + rnd(k, 9) * .6;
    dummy.position.set(x, 1.5 * s, z); dummy.scale.setScalar(s); dummy.rotation.set(0, rnd(k, 4) * 6, 0); dummy.updateMatrix(); trunks.setMatrixAt(k, dummy.matrix);
    dummy.position.y = 3.6 * s; dummy.scale.set(s, s * (.9 + rnd(k, 5) * .5), s); dummy.updateMatrix(); crowns.setMatrixAt(k, dummy.matrix);
    crowns.setColorAt(k, col.setHSL(.24 + rnd(k, 6) * .08, .32 + rnd(k, 7) * .2, .3 + rnd(k, 8) * .12));
  });
  [trunks, crowns].forEach(m => { m.castShadow = true; scene.add(m); });

  // street lamps: pole + arm + head merged, instanced
  const lampGeo = THREE.mergeGeometries([
    new THREE.CylinderGeometry(.08, .12, 7, 6).translate(0, 3.5, 0),
    new THREE.BoxGeometry(1.4, .08, .08).translate(.7, 7, 0),
    new THREE.BoxGeometry(.5, .12, .25).translate(1.35, 6.92, 0),
  ]);
  const lampMesh = new THREE.InstancedMesh(lampGeo, std({ color: 0x3a3d42, roughness: .5, metalness: .5 }), lamps.length);
  lamps.forEach(([x, z, ry], k) => { dummy.position.set(x, 0, z); dummy.rotation.set(0, ry, 0); dummy.scale.setScalar(1); dummy.updateMatrix(); lampMesh.setMatrixAt(k, dummy.matrix); });
  scene.add(lampMesh);

  // traffic: cars drive along the lanes and wrap round at the edge of the city
  const carCount = 140, cars = [];
  const bodyGeo = THREE.mergeGeometries([new THREE.BoxGeometry(4.3, .75, 1.85).translate(0, .65, 0)]);
  const cabinGeo = THREE.mergeGeometries([new THREE.BoxGeometry(2.3, .62, 1.65).translate(-.2, 1.32, 0)]);
  const wheelGeo = THREE.mergeGeometries([-1.4, 1.4].flatMap(x => [-.9, .9].map(z => new THREE.CylinderGeometry(.34, .34, .25, 10).rotateX(Math.PI / 2).translate(x, .34, z))));
  const bodies = new THREE.InstancedMesh(bodyGeo, std({ color: 0xffffff, roughness: .35, metalness: .5 }), carCount);
  const cabins = new THREE.InstancedMesh(cabinGeo, std({ color: 0x22272f, roughness: .1, metalness: .6 }), carCount);
  const wheels = new THREE.InstancedMesh(wheelGeo, std({ color: 0x1a1a1a, roughness: .9 }), carCount);
  const paints = ['#f2f2f0', '#1c1f26', '#9aa1a8', '#b3261e', '#1c39bb', '#c9c3b6', '#2f4f3a'];
  for (let k = 0; k < carCount; k++) {
    const alongX = k % 2 === 0, line = lines[(k * 7) % lines.length], dir = rnd(k, 1) > .5 ? 1 : -1;
    cars.push({ alongX, lane: line + dir * 3.4, dir, t: (rnd(k, 2) - .5) * SPAN, v: 7 + rnd(k, 3) * 7 });
    bodies.setColorAt(k, col.set(paints[k % paints.length]));
  }
  [bodies, cabins, wheels].forEach(m => { m.castShadow = true; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); });
  const place = () => cars.forEach((c, k) => {
    if (c.alongX) dummy.position.set(c.t, 0, c.lane); else dummy.position.set(c.lane, 0, c.t);
    dummy.rotation.set(0, c.alongX ? (c.dir > 0 ? 0 : Math.PI) : (c.dir > 0 ? -Math.PI / 2 : Math.PI / 2), 0); dummy.scale.setScalar(1); dummy.updateMatrix();
    bodies.setMatrixAt(k, dummy.matrix); cabins.setMatrixAt(k, dummy.matrix); wheels.setMatrixAt(k, dummy.matrix);
  });
  place();
  return {
    sideSpots, palmSpots, realTreeSpots: near.map(([x, z], k) => [x, z, rnd(k, 7) * 6.28, (Math.hypot(x, z) < 60 ? .5 : .62) + rnd(k, 8) * .28]),   // 5-9 m, smaller on the site
    update(dt) {
      cars.forEach(c => { c.t += c.dir * c.v * dt; if (c.t > SPAN / 2) c.t -= SPAN; if (c.t < -SPAN / 2) c.t += SPAN; });
      place(); [bodies, cabins, wheels].forEach(m => m.instanceMatrix.needsUpdate = true);
    },
  };
}
