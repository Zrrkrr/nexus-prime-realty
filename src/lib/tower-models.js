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
    grd.addColorStop(0, '#6f9fd1'); grd.addColorStop(.38, '#a9c7e4'); grd.addColorStop(.5, '#ece6da'); grd.addColorStop(1, '#ece6da');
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
  const treeSpots = [];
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

  bake(stage);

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
    update(dt) {
      cars.forEach(c => { c.t += c.dir * c.v * dt; if (c.t > SPAN / 2) c.t -= SPAN; if (c.t < -SPAN / 2) c.t += SPAN; });
      place(); [bodies, cabins, wheels].forEach(m => m.instanceMatrix.needsUpdate = true);
    },
  };
}

// ---------- furniture ----------
// r: room rect (local metres), g: the flat's bake stage. Each room's own origin is its corner (r.x, r.z).
export function furnish(THREE, kit, M, r, g, H) {
  const room = kit.grp(r.x, r.z, 0, g);
  const { box, rbox, cyl, sph, tor, grp } = kit;
  const { w, d } = r, seed = Math.round(r.x * 7 + r.z * 13);

  const plant = (p, x, z, s = 1) => {
    cyl(.2 * s, .15 * s, .42 * s, M.pot, x, 0, z, p); cyl(.18 * s, .18 * s, .02, M.soil, x, .4 * s, z, p);
    for (let i = 0; i < 6; i++) sph((.16 + rnd(seed, i) * .12) * s, M.leaf, x + (rnd(i, seed) - .5) * .35 * s, (.6 + rnd(seed + 1, i) * .7) * s, z + (rnd(seed + 2, i) - .5) * .35 * s, p, 8, 6);
    cyl(.015, .02, .7 * s, M.wood, x, .4 * s, z, p, 5);
  };
  const ceilingLight = (x, z) => { cyl(.22, .22, .03, M.white, x, H - .04, z, room); cyl(.18, .18, .01, M.bulb, x, H - .05, z, room); };
  const pendant = (p, x, z, drop) => { cyl(.005, .005, drop, M.black, x, H - drop, z, p, 4); cyl(.05, .26, .22, M.accent, x, H - drop - .22, z, p); sph(.06, M.bulb, x, H - drop - .2, z, p); };
  const tableLamp = (p, x, y, z) => { cyl(.06, .09, .05, M.accent, x, y, z, p); cyl(.012, .012, .26, M.accent, x, y + .05, z, p, 6); cyl(.12, .17, .2, M.shade, x, y + .28, z, p); };
  const chair = (p, x, z, ry) => { const c = grp(x, z, ry, p);
    [[-.19, -.19], [.19, -.19], [-.19, .19], [.19, .19]].forEach(([a, b]) => cyl(.018, .015, .44, M.wood, a, 0, b, c, 6));
    rbox(.46, .05, .46, .015, M.wood, 0, .44, 0, c); rbox(.42, .04, .4, .02, M.fabric2, 0, .49, 0, c);
    rbox(.46, .42, .04, .015, M.wood, 0, .5, .21, c); };
  const books = (p, x0, x1, y, z, depth) => { let x = x0, i = 0;
    while (x < x1 - .03) { const t = .025 + rnd(seed + i, 3) * .035, h = .2 + rnd(i, seed) * .12;
      if (rnd(seed, i * 3) > .9) { x += .08; i++; continue; }
      box(t, h, depth * (.75 + rnd(i, 7) * .2), M.books[i % M.books.length], x + t / 2, y, z, p); x += t + .003; i++; } };
  const curtains = (p, x0, x1, z, rodY = 2.72) => { box(x1 - x0 + .3, .025, .025, M.accent, (x0 + x1) / 2, rodY, z, p);
    [x0 + .05, x1 - .35].forEach(cx => { for (let k = 0; k < 4; k++) cyl(.055, .065, rodY - .05, M.curtain, cx + k * .1, .03, z + (k % 2 ? .03 : -.03), p, 8); }); };
  const rug = (p, rw, rd, x, z) => { box(rw, .012, rd, M.rug, x, 0, z, p); box(rw - .2, .013, rd - .2, M.rug2, x, 0, z, p); };

  if (r.id === 'living') {
    rug(room, 3.4, 2.4, w / 2, d - 2.35);
    // sofa facing the balcony: base, three seat and back cushions, arms, legs, cushions, a throw
    const s = grp(w / 2, d - 1.2, 0, room);
    [-1.15, 1.15].forEach(x => [-.36, .36].forEach(z => cyl(.025, .02, .1, M.accent, x, 0, z, s, 6)));
    rbox(2.5, .3, .95, .05, M.fabric, 0, .1, 0, s);
    [-1, 0, 1].forEach(i => { rbox(.76, .17, .72, .07, M.fabric, i * .77, .4, -.08, s); rbox(.74, .5, .2, .09, M.fabric, i * .77, .4, .34, s); });
    [-1, 1].forEach(i => rbox(.2, .62, .95, .07, M.fabric, i * 1.2, .1, 0, s));
    [-.82, .82].forEach((x, i) => { const c = rbox(.42, .42, .12, .05, M.fabric2, x, .55, .18, s); c.rotation.z = (i ? -1 : 1) * .18; c.rotation.x = -.15; });
    box(.55, .02, .75, M.fabric2, 1.0, .575, -.05, s);
    // coffee table with a shelf, books, a vase of flowers and a tray
    const t = grp(w / 2, d - 2.55, 0, room);
    rbox(1.2, .05, .65, .02, M.wood, 0, .36, 0, t); box(1.1, .02, .55, M.wood, 0, .1, 0, t);
    [[-.55, -.27], [.55, -.27], [-.55, .27], [.55, .27]].forEach(([a, b]) => cyl(.02, .02, .36, M.accent, a, 0, b, t, 6));
    [0, 1, 2].forEach(i => box(.3 - i * .03, .035, .22 - i * .02, M.books[i], -.3, .41 + i * .035, 0, t));
    cyl(.06, .08, .24, M.white, .32, .41, -.05, t); [0, 1, 2, 3].forEach(i => { cyl(.004, .004, .2, M.leaf, .32 + (i - 1.5) * .02, .6, -.05, t, 3); sph(.035, M.fabric2, .32 + (i - 1.5) * .03, .82, -.05 + (i % 2) * .03, t, 6, 4); });
    box(.34, .02, .22, M.accent, .1, .41, .12, t);
    [0, 1].forEach(i => box(.12, .12, .14, M.books[i + 2], .09 + i * .03, .43, .12, t));
    books(t, -.5, 0, .12, 0, .2);
    // armchair across from the sofa, side table with a lamp, an arc floor lamp, a pendant
    const a = grp(w / 2 - 1.3, 1.25, Math.PI + .35, room);
    rbox(.85, .3, .8, .05, M.fabric2, 0, .12, 0, a); rbox(.85, .55, .18, .07, M.fabric2, 0, .4, .32, a);
    [-1, 1].forEach(i => rbox(.15, .5, .8, .06, M.fabric2, i * .38, .12, 0, a));
    [-.35, .35].forEach(x => [-.32, .32].forEach(z => cyl(.02, .015, .12, M.wood, x, 0, z, a, 6)));
    cyl(.24, .24, .03, M.wood, w / 2 + 1.55, .52, d - 1.2, room); cyl(.025, .025, .52, M.accent, w / 2 + 1.55, 0, d - 1.2, room, 6); cyl(.18, .18, .02, M.accent, w / 2 + 1.55, 0, d - 1.2, room);
    tableLamp(room, w / 2 + 1.55, .55, d - 1.2);
    const fl = grp(w / 2 - 1.62, d - .9, 0, room);
    cyl(.18, .2, .03, M.black, 0, 0, 0, fl); cyl(.012, .012, 1.6, M.accent, 0, .03, 0, fl, 6);
    box(.6, .02, .02, M.accent, .29, 1.7, -.1, fl).rotation.z = .28;          // arm rising from the pole top to the shade
    cyl(.008, .008, .12, M.accent, .58, 1.67, -.1, fl, 4); cyl(.1, .22, .22, M.shade, .58, 1.45, -.1, fl);
    pendant(room, w / 2, d - 2.55, .55);
    plant(room, .5, .5, 1.3);
    // dining table by the kitchen with four chairs, plates, glasses and a fruit bowl
    const dn = grp(w - 1.15, 1.55, 0, room);
    rbox(.95, .05, 1.7, .02, M.wood, 0, .72, 0, dn);
    [[-.4, -.75], [.4, -.75], [-.4, .75], [.4, .75]].forEach(([a2, b]) => box(.05, .72, .05, M.wood, a2, 0, b, dn));
    [[-.62, -.4, Math.PI / 2], [-.62, .4, Math.PI / 2], [.62, -.4, -Math.PI / 2], [.62, .4, -Math.PI / 2]].forEach(([x, z, ry]) => {
      chair(dn, x, z, ry); cyl(.12, .12, .012, M.white, x * .45, .77, z, dn, 20); cyl(.032, .028, .11, M.glass, x * .45 + (x > 0 ? -.1 : .1), .77, z + .18, dn, 10); });
    cyl(.16, .09, .08, M.white, 0, .77, 0, dn, 16); [0, 1, 2].forEach(i => sph(.045, M.fruit, (i - 1) * .06, .86, (i % 2) * .05, dn, 8, 6));
    pendant(room, w - 1.15, 1.55, .9);
    curtains(room, .1, w - .1 > 5 ? 1.1 : .9, .14); curtains(room, w - (w > 5 ? 1.1 : .9), w - .1, .14);
    ceilingLight(w / 2, d / 2);
  } else if (r.id === 'kitchen') {
    // a run of base and wall cabinets along the outside wall: sink, hob, hood, fridge, and the clutter of a used kitchen
    const z0 = 1.25, z1 = d - .07, L = z1 - z0, zc = (z0 + z1) / 2, X = w - .06;     // X: inner face of the wall
    const zs = z0 + L * .28, zh = z0 + L * .72;
    box(.55, .1, L, M.black, X - .3, 0, zc, room);
    box(.6, .78, L, M.cabinet, X - .3, .1, zc, room);
    for (let z = z0; z < z1 - .05; z += .6) { box(.006, .72, .006, M.black, X - .603, .13, z, room); box(.02, .02, .28, M.chrome, X - .62, .78, z + .3, room); }
    box(.64, .04, L + .02, M.counter, X - .32, .88, zc, room);
    box(.02, .62, L, M.tile, X - .01, .92, zc, room);                            // splashback
    // wall cabinets, leaving room for the hood
    [[z0, zh - .4], [zh + .4, z1]].forEach(([a, b]) => { if (b - a < .2) return; box(.36, .72, b - a, M.cabinet, X - .18, 1.55, (a + b) / 2, room);
      for (let z = a; z < b - .05; z += .5) box(.02, .02, .2, M.chrome, X - .37, 1.6, z + .25, room); });
    // sink and tap
    box(.42, .012, .56, M.steel, X - .33, .905, zs, room); box(.38, .01, .5, M.black, X - .33, .9, zs, room);
    cyl(.018, .022, .32, M.chrome, X - .08, .92, zs, room, 8); box(.2, .025, .025, M.chrome, X - .18, 1.23, zs, room); cyl(.012, .012, .06, M.chrome, X - .28, 1.18, zs, room, 6);
    // hob with four burners, a pot and a pan; hood and chimney
    box(.55, .012, .6, M.blackGlass, X - .33, .92, zh, room);
    [[-.13, -.14], [.13, -.14], [-.13, .14], [.13, .14]].forEach(([a, b]) => tor(.065, .01, M.steel, X - .33 + a, .935, zh + b, room));
    cyl(.12, .11, .15, M.steel, X - .46, .935, zh - .14, room, 18); cyl(.125, .125, .015, M.steel, X - .46, 1.085, zh - .14, room, 18); sph(.02, M.black, X - .46, 1.11, zh - .14, room, 6, 4);
    [-1, 1].forEach(sd => box(.05, .02, .03, M.black, X - .46, 1.05, zh - .14 + sd * .14, room));
    cyl(.13, .11, .04, M.black, X - .2, .935, zh + .14, room, 18); box(.26, .02, .035, M.black, X - .45, .96, zh + .14, room);
    box(.5, .1, .72, M.steel, X - .27, 1.72, zh, room); box(.26, 1.08, .3, M.steel, X - .13, 1.82, zh, room);
    // kettle, toaster, coffee machine, knife block, chopping board, fruit, utensil pot, mugs, jars
    const top = .92;
    cyl(.075, .095, .2, M.chrome, X - .3, top, z0 + .25, room, 14); sph(.03, M.black, X - .3, top + .22, z0 + .25, room, 6, 4); const kh = tor(.06, .012, M.black, X - .3, top + .14, z0 + .35, room); kh.rotation.set(0, 0, 0);
    rbox(.16, .18, .27, .03, M.steel, X - .3, top, z0 + .6, room); box(.12, .01, .02, M.black, X - .3, top + .18, z0 + .55, room); box(.12, .01, .02, M.black, X - .3, top + .18, z0 + .65, room);
    box(.25, .34, .2, M.black, X - .16, top, zs + .55, room); cyl(.06, .055, .12, M.glass, X - .3, top + .02, zs + .55, room, 12);
    const kb = box(.1, .2, .14, M.wood, X - .15, top, zs - .45, room); kb.rotation.z = .25; [0, 1, 2].forEach(i => cyl(.012, .012, .1, M.black, X - .17 + i * .01, top + .2, zs - .49 + i * .04, room, 6));
    box(.38, .02, .26, M.woodLight, X - .36, top, zs + .9 < zh - .5 ? zs + .9 : zs - .8, room);
    cyl(.15, .08, .08, M.white, X - .4, top, zh + .6 < z1 - .1 ? zh + .6 : zh - .62, room, 16);
    [0, 1, 2].forEach(i => sph(.045, M.fruit, X - .4 + (i - 1) * .05, top + .09, (zh + .6 < z1 - .1 ? zh + .6 : zh - .62) + (i % 2) * .04, room, 8, 6));
    cyl(.05, .05, .14, M.white, X - .12, top, zh + .45, room, 10); [0, 1, 2, 3].forEach(i => cyl(.008, .008, .26, i % 2 ? M.wood : M.chrome, X - .12 + (i - 1.5) * .015, top + .08, zh + .45, room, 4));
    [0, 1, 2].forEach(i => { cyl(.045, .045, .12, M.white, X - .3 + (i - 1) * .1, 1.56, z0 + .3, room, 10); });   // mugs on a shelf
    box(.25, .02, .6, M.wood, X - .13, 1.5, z0 + .45, room);
    [0, 1, 2, 3].forEach(i => cyl(.045, .045, .16 + (i % 2) * .05, M.glass, X - .13, 1.52, z0 + .25 + i * .13, room, 10));
    // fridge
    rbox(.74, 1.95, .7, .03, M.steel, X - .38, 0, .45, room); box(.006, .006, .66, M.black, X - .755, 1.2, .45, room);
    [.9, 1.5].forEach(y => box(.03, .5, .03, M.chrome, X - .77, y - .2, .3, room));
    // island with stools and pendants when the kitchen is wide enough; otherwise a herb shelf on the window
    if (w >= 3.8) {
      const ix = w / 2 - .45;
      rbox(.9, .86, 1.6, .02, M.cabinet, ix, 0, d / 2, room); box(1.02, .04, 1.72, M.counter, ix, .86, d / 2, room);
      [-.5, 0, .5].forEach(z => { const st = grp(ix - .72, d / 2 + z, 0, room);
        cyl(.2, .22, .02, M.black, 0, 0, 0, st); cyl(.025, .025, .68, M.chrome, 0, .02, 0, st, 6); tor(.14, .01, M.chrome, 0, .3, 0, st);
        cyl(.19, .17, .06, M.fabric2, 0, .7, 0, st); });
      [-.4, .4].forEach(z => pendant(room, ix, d / 2 + z, .62));
      [0, 1, 2].forEach(i => cyl(.11, .11, .012, M.white, ix + .1, .9 + i * .014, d / 2 - .45, room, 18));
      cyl(.15, .08, .08, M.woodLight, ix, .9, d / 2 + .3, room, 16); [0, 1, 2, 3].forEach(i => sph(.04, M.fruit, ix + (i - 1.5) * .04, .99, d / 2 + .3, room, 8, 6));
    } else {
      box(w - .4, .03, .2, M.wood, w / 2, 1.0, .16, room); [0, 1, 2].forEach(i => { cyl(.06, .05, .1, M.pot, .7 + i * .6, 1.03, .16, room, 10); sph(.08, M.leaf, .7 + i * .6, 1.2, .16, room, 8, 6); });
    }
    ceilingLight(w / 2, d / 2);
  } else if (r.id === 'master' || r.id === 'bed2') {
    const master = r.id === 'master', bw = master ? 1.8 : 1.5, L = 2.1;
    const b = grp(w / 2, d - 1.15, 0, room);
    rug(b, bw + 1.3, 2.3, 0, -.3);
    [-1, 1].forEach(sx => [-1, 1].forEach(sz => cyl(.03, .03, .1, M.wood, sx * bw / 2, 0, sz * L / 2, b, 6)));
    rbox(bw + .1, .26, L + .05, .03, M.wood, 0, .1, 0, b);
    rbox(bw, .22, L - .05, .06, M.linen, 0, .36, 0, b);
    rbox(bw + .06, .07, L * .66, .03, M.fabric, 0, .56, -L * .16, b);                     // duvet
    rbox(bw + .04, .05, .28, .02, M.linen, 0, .58, L * .2, b);                            // folded sheet
    [-1, 1].forEach(sx => { const p = rbox(bw / 2 - .12, .15, .42, .07, M.linen, sx * bw / 4, .58, L / 2 - .3, b); p.rotation.x = -.25; });
    const ac = rbox(.5, .32, .1, .05, M.fabric2, 0, .62, L / 2 - .55, b); ac.rotation.x = -.3;
    box(bw + .14, .025, .45, M.fabric2, 0, .63, -L / 2 + .3, b);                          // throw
    rbox(bw + .45, 1.2, .1, .04, M.fabric2, 0, .12, L / 2 + .04, b);                      // headboard
    [-1, 1].forEach(sx => { const x = sx * (bw / 2 + .42);
      rbox(.46, .5, .4, .02, M.wood, x, 0, L / 2 - .22, b); box(.4, .005, .005, M.black, x, .3, L / 2 - .425, b); sph(.018, M.accent, x, .4, L / 2 - .43, b, 6, 4);
      sph(.08, M.white, x, .58, L / 2 - .2, b); cyl(.11, .15, .2, M.shade, x, .64, L / 2 - .2, b);
      if (sx > 0) box(.14, .03, .2, M.books[1], x - .1, .5, L / 2 - .3, b); });
    curtains(room, .12, w - .12, d - .16);                                                // the bed wall is the window wall
    if (master) { rbox(1.3, .42, .42, .05, M.fabric, 0, 0, -L / 2 - .38, b); [-.55, .55].forEach(x => cyl(.02, .02, .05, M.accent, x, 0, -L / 2 - .38, b, 6)); }
    // wardrobe on the side wall with three doors and long handles
    const wl = 1.8, wz = Math.max(.95, d / 2 - .6);
    box(.6, 2.3, wl, M.cabinet, .36, 0, wz, room);
    [-wl / 6, wl / 6].forEach(o => box(.006, 2.2, .006, M.black, .663, .05, wz + o, room));
    [-wl / 3 + .1, -.1, .1, wl / 3 - .1].forEach(o => box(.02, .6, .02, M.accent, .68, .95, wz + o, room));
    if (master && w >= 4.8) { rbox(1.1, .8, .45, .02, M.wood, w - .3, 0, .9, room).rotation.y = Math.PI / 2; box(.03, .9, .7, M.mirror, w - .08, 1.05, .9, room); plant(room, w - .35, 1.85, .8); }
    ceilingLight(w / 2, d / 2 - .3);
  } else if (r.id === 'bath') {
    // floating vanity with basin, tap, mirror and light; WC; walk-in shower; towels; mat
    const v = grp(w / 2, d - .3, 0, room);
    box(Math.min(1.0, w - .4), .42, .48, M.wood, 0, .42, 0, v); box(Math.min(1.05, w - .35), .03, .5, M.counter, 0, .84, 0, v);
    cyl(.17, .12, .11, M.white, 0, .87, -.02, v, 20); cyl(.13, .13, .005, M.black, 0, .975, -.02, v, 16);
    cyl(.012, .016, .22, M.chrome, 0, .87, .2, v, 8); box(.02, .02, .12, M.chrome, 0, 1.08, .14, v);
    box(Math.min(.8, w - .6), .9, .02, M.mirror, 0, 1.2, .23, v); box(Math.min(.82, w - .58), .02, .03, M.bulb, 0, 2.12, .22, v);
    [0, 1, 2].forEach(i => cyl(.025, .025, .1 + i * .03, [M.white, M.fabric2, M.glass][i], .3 + i * .06, .87, .1, v, 8));
    const wc = grp(.42, d - 1.45, -Math.PI / 2, room);
    cyl(.16, .19, .38, M.white, 0, 0, -.05, wc, 18); cyl(.19, .19, .03, M.white, 0, .38, -.05, wc, 18); box(.38, .42, .17, M.white, 0, .4, .22, wc); box(.08, .01, .04, M.chrome, 0, .82, .22, wc);
    const sx = w - .55, sz = d - 1.95;
    box(1.0, .05, 1.0, M.white, sx, 0, sz, room); box(.015, 2.0, 1.0, M.glass, w - 1.06, .05, sz, room); box(.03, 2.0, .03, M.chrome, w - 1.06, .05, sz - .5, room);
    box(.02, 2.2, 1.0, M.tile, w - .07, 0, sz, room);
    cyl(.012, .012, 1.0, M.chrome, w - .1, 1.1, sz, room, 6); box(.3, .015, .015, M.chrome, w - .25, 2.1, sz, room); cyl(.11, .11, .015, M.chrome, w - .4, 2.08, sz, room, 18);
    box(.03, .03, .6, M.chrome, .08, 1.15, d - 2.55, room); box(.06, .7, .45, M.towel, .1, .45, d - 2.55, room);
    box(.6, .012, .4, M.towel, w / 2, 0, d - .95, room);
    ceilingLight(w / 2, d / 2);
  } else if (r.id === 'study') {
    // desk with monitor, keyboard, lamp, books; office chair; full bookcase; reading corner
    const z = d / 2 - .3;
    rbox(.7, .04, 1.4, .01, M.wood, .4, .72, z, room); [-.68, .68].forEach(o => box(.66, .72, .03, M.accent, .4, 0, z + o, room));
    box(.18, .01, .2, M.black, .18, .76, z, room); box(.03, .22, .03, M.black, .15, .77, z, room); box(.03, .36, .62, M.black, .18, .9, z, room); box(.004, .33, .58, M.screen, .2, .915, z, room);
    box(.15, .015, .42, M.white, .5, .76, z, room); sph(.025, M.white, .52, .77, z + .3, room, 8, 4);
    cyl(.06, .07, .02, M.black, .2, .76, z - .55, room); const da = cyl(.008, .008, .4, M.black, .22, .78, z - .55, room, 4); da.rotation.z = -.4; cyl(.04, .08, .1, M.black, .36, 1.07, z - .55, room);
    [0, 1, 2].forEach(i => box(.22, .035, .3, M.books[i + 1], .45, .76 + i * .035, z + .5, room)); cyl(.04, .04, .1, M.white, .65, .76, z - .4, room, 10);
    const c = grp(1.05, z, 0, room);
    for (let k = 0; k < 5; k++) { const sp = box(.32, .03, .04, M.black, Math.cos(k * 1.2566) * .16, .06, Math.sin(k * 1.2566) * .16, c); sp.rotation.y = -k * 1.2566; sph(.03, M.black, Math.cos(k * 1.2566) * .3, .03, Math.sin(k * 1.2566) * .3, c, 6, 4); }
    cyl(.025, .025, .35, M.chrome, 0, .08, 0, c, 6); rbox(.5, .08, .5, .03, M.fabric, 0, .43, 0, c); rbox(.46, .55, .07, .03, M.fabric, .24, .55, 0, c).rotation.y = Math.PI / 2;
    // bookcase on the back wall
    const bc = grp(w / 2, d - .22, 0, room);
    [-.92, .92].forEach(x => box(.03, 2.1, .36, M.wood, x, 0, 0, bc)); box(1.87, .03, .36, M.wood, 0, 2.07, 0, bc);
    [.02, .44, .86, 1.28, 1.7].forEach((y, i) => { box(1.84, .025, .36, M.wood, 0, y, 0, bc); if (i < 4) books(bc, -.9, .9, y + .025, 0, .3); });
    box(.12, .2, .12, M.white, .6, 1.725, 0, bc); sph(.07, M.accent, -.6, 1.8, 0, bc, 10, 8);
    rug(room, 2, 1.4, w / 2 + .3, d / 2 + .6);
    plant(room, w - .4, .5);
    ceilingLight(w / 2, d / 2);
  } else if (r.id === 'balcony') {
    rug(room, w - 1.2, 1.3, w / 2, d / 2 + .1);
    [-1, 1].forEach(s => { const c = grp(w / 2 + s * .95, d / 2 + .1, s * .4, room);
      rbox(.75, .3, .8, .04, M.woodLight, 0, .08, 0, c); rbox(.68, .1, .7, .04, M.linen, 0, .38, -.02, c); rbox(.68, .45, .12, .05, M.linen, 0, .42, .33, c);
      [-.32, .32].forEach(x => [-.35, .35].forEach(z => cyl(.02, .02, .08, M.wood, x, 0, z, c, 6))); });
    cyl(.28, .28, .03, M.woodLight, w / 2, .42, d / 2 + .1, room, 20); cyl(.04, .04, .42, M.accent, w / 2, 0, d / 2 + .1, room, 6); cyl(.035, .03, .1, M.glass, w / 2 + .1, .45, d / 2 + .1, room, 10);
    [.5, w - .5].forEach(x => plant(room, x, .45, 1.1));
    box(1.4, .38, .3, M.pot, w / 2, 0, .2, room); for (let i = 0; i < 6; i++) sph(.14, M.leaf, w / 2 - .6 + i * .24, .48, .2, room, 8, 6);
    cyl(.07, .07, .22, M.black, w - 1, 0, d - .4, room, 6); cyl(.05, .05, .1, M.bulb, w - 1, .06, d - .4, room, 8);
  }
}
