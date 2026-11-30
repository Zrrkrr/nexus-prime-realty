// The front page: a logo splash, then a 20-floor tower assembles itself in a living city. Hover or tap a floor and
// enter it: the floors above lift away, that floor's facade sinks and its four furnished flats rise as a cut-away
// model while the camera glides down. Tap a flat and the camera flies in to eye level and the ceiling fades in; from
// there drag to look, tap the floor to walk, jump between rooms, switch interior styles or see how it is built.
// Every change of view is one continuous camera move in one scene, never a cut. Layouts are illustrative.
// Models live in tower-models.js. Reduced motion: no assembly, no traffic, the camera arrives instead of flying.
// No WebGL: a project photo and the headline. Touch devices: no shadows and a lower pixel ratio.
import gsap from 'gsap';
import { getLenis } from './lenis';
import { buildEnvironment, furnish, makeKit, makeTextures } from './tower-models.js';

const FLOORS = 20, NAMES = ['A', 'B', 'C', 'D'];
const H = 2.9, FH = 3.3, EYE = 1.6, CS = .5, T = .12, CORE = 4, BASE = 5;   // metres

// Rooms in metres (x across, z deep, balcony at negative z). Kitchens are open to the living room; doors are listed.
const LAYOUTS = {
  big: { type: '2 BHK + Study', area: 'approx. 1,290 sq ft', open: [['living', 'kitchen']],
    doors: [['living', 'study'], ['living', 'master'], ['living', 'bath'], ['living', 'bed2'], ['living', 'balcony']],
    rooms: [
      { id: 'study', name: 'Study', short: 'Study', x: 0, z: 0, w: 3, d: 5 },
      { id: 'living', name: 'Living room', short: 'Living', x: 3, z: 0, w: 6, d: 5 },
      { id: 'kitchen', name: 'Kitchen', short: 'Kitchen', x: 9, z: 0, w: 3, d: 5 },
      { id: 'master', name: 'Master bedroom', short: 'Master', x: 0, z: 5, w: 5, d: 5 },
      { id: 'bath', name: 'Bathroom', short: 'Bath', x: 5, z: 5, w: 2.5, d: 5 },
      { id: 'bed2', name: 'Second bedroom', short: 'Bed 2', x: 7.5, z: 5, w: 4.5, d: 5 },
      { id: 'balcony', name: 'Balcony', short: 'Balcony', x: 3, z: -2, w: 6, d: 2 },
    ] },
  small: { type: '2 BHK', area: 'approx. 970 sq ft', open: [['living', 'kitchen']],
    doors: [['living', 'master'], ['living', 'bath'], ['kitchen', 'bed2'], ['living', 'balcony']],
    rooms: [
      { id: 'living', name: 'Living room', short: 'Living', x: 0, z: 0, w: 6, d: 5 },
      { id: 'kitchen', name: 'Kitchen', short: 'Kitchen', x: 6, z: 0, w: 4, d: 5 },
      { id: 'master', name: 'Master bedroom', short: 'Master', x: 0, z: 5, w: 4, d: 4 },
      { id: 'bath', name: 'Bathroom', short: 'Bath', x: 4, z: 5, w: 2, d: 4 },
      { id: 'bed2', name: 'Second bedroom', short: 'Bed 2', x: 6, z: 5, w: 4, d: 4 },
      { id: 'balcony', name: 'Balcony', short: 'Balcony', x: 0, z: -2, w: 6, d: 2 },
    ] },
};
const LAYOUT_OF = ['big', 'small', 'small', 'big'];                     // corner flats A and D are the larger ones
// Where to stand in each room and what to look at (room-local metres), clear of the furniture
const VIEW = {
  living: r => [[r.w / 2, .7], [r.w / 2, r.d]], kitchen: r => [[r.w * .22, .8], [r.w - .3, r.d * .7]],
  master: r => [[r.w * .6, .8], [r.w / 2, r.d]], bed2: r => [[r.w * .6, .8], [r.w / 2, r.d]], bath: r => [[r.w * .3, .6], [r.w / 2, r.d]],
  study: r => [[r.w - .7, 1], [.3, r.d * .7]], balcony: r => [[r.w / 2, 1.6], [r.w / 2, -6]],
};

const STYLES = {
  warm:   { floor: '#c79b6d', wall: '#efe6d8', fabric: '#b5653f', fabric2: '#d9a441', wood: '#8a5a3b', accent: '#b8923f', tile: '#d8cfc2',
            rug: '#c9a27e', rug2: '#e3cdb0', cabinet: '#efe7da', counter: '#e8e2d6', curtain: '#e9dcc6' },
  nordic: { floor: '#e3d2b2', wall: '#f4f4f2', fabric: '#9aa3ab', fabric2: '#6f8f7a', wood: '#c8ae86', accent: '#2b2b2b', tile: '#e8eaec',
            rug: '#d6d1c6', rug2: '#ecebe6', cabinet: '#fbfbf9', counter: '#f0f0ee', curtain: '#f4f4f2' },
  dark:   { floor: '#6a4a35', wall: '#3a3d45', fabric: '#1c39bb', fabric2: '#b8923f', wood: '#3b2a20', accent: '#c9a24f', tile: '#4a4d55',
            rug: '#22252c', rug2: '#2f333c', cabinet: '#2b2e35', counter: '#1d1f24', curtain: '#3a3f4b' },
};

const clamp = (t, a = 0, b = 1) => Math.max(a, Math.min(b, t));

// Rasterise a layout onto a 0.5 m grid so walls can be found between cells of different rooms
export function planGrid(L) {
  const R = L.rooms, z0 = Math.min(...R.map(r => r.z));
  const nx = Math.round(Math.max(...R.map(r => r.x + r.w)) / CS), nz = Math.round((Math.max(...R.map(r => r.z + r.d)) - z0) / CS);
  const g = new Int8Array(nx * nz).fill(-1);
  R.forEach((r, k) => {
    for (let i = Math.round(r.x / CS); i < Math.round((r.x + r.w) / CS); i++)
      for (let j = Math.round((r.z - z0) / CS); j < Math.round((r.z + r.d - z0) / CS); j++) g[i + j * nx] = k;
  });
  return { nx, nz, z0, w: nx * CS, d: nz * CS, at: (i, j) => (i < 0 || j < 0 || i >= nx || j >= nz ? -1 : g[i + j * nx]) };
}

// Straight wall runs between two different spaces (room/room or room/outside), skipping open pairs
export function wallRuns(L, P) {
  const idx = id => L.rooms.findIndex(r => r.id === id);
  const key = (a, b) => (a < b ? `${a},${b}` : `${b},${a}`);
  const open = new Set(L.open.map(([a, b]) => key(idx(a), idx(b)))), doors = new Set(L.doors.map(([a, b]) => key(idx(a), idx(b))));
  const runs = [];
  for (const vertical of [true, false]) {
    const lines = vertical ? P.nx : P.nz, len = vertical ? P.nz : P.nx;
    for (let l = 0; l <= lines; l++) {
      let start = 0, cur = null, pair = null;
      for (let s = 0; s <= len; s++) {
        let k = null, a = -1, b = -1;
        if (s < len) {
          a = vertical ? P.at(l - 1, s) : P.at(s, l - 1); b = vertical ? P.at(l, s) : P.at(s, l);
          if (a !== b && !open.has(key(a, b))) k = key(a, b);
        }
        if (k !== cur) {
          if (cur !== null) runs.push({ vertical, l, s0: start, s1: s, a: pair[0], b: pair[1], door: doors.has(cur) });
          cur = k; start = s; pair = [a, b];
        }
      }
    }
  }
  return runs;
}

// Where flat k sits on the floor plate: balconies face outward, the flats meet around the lift core.
// South flats (C, D) are turned half a circle. Returns the flat-local -> floor transform.
export function placement(k) {
  const P = planGrid(LAYOUTS[LAYOUT_OF[k]]), W = P.w, Dm = P.d + P.z0, south = k >= 2, west = k % 2 === 0, c = CORE / 2;
  return { x: west ? (south ? -c : -c - W) : (south ? c + W : c), z: south ? c + Dm : -c - Dm, rot: south ? Math.PI : 0, W, Dm, P };
}

export function initTowerExplorer() {
  const section = document.querySelector('[data-explorer]');
  if (!section) return;
  const $ = s => section.querySelector(s);
  const splash = document.querySelector('[data-splash]');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = matchMedia('(pointer: coarse)').matches;
  const D = s => (still ? 0 : s);
  const started = performance.now();

  // ---- splash: hold the logo for a moment (and until the 3D is ready, at most 6 s), then fade into the tower
  let reveal = null, splashOut = false;
  function endSplash() {
    if (splashOut) return; splashOut = true;
    setTimeout(() => {
      splash?.classList.add('is-out');
      document.documentElement.classList.remove('is-splash');
      setTimeout(() => splash?.remove(), still ? 50 : 1000);
      reveal?.();
    }, Math.max(0, (still ? 300 : 1800) - (performance.now() - started)));
  }
  setTimeout(endSplash, 6000);
  const fail = () => { section.classList.add('is-no3d'); section.dataset.mode = 'tower'; endSplash(); };
  import('./three-parts.js').then(build).catch(e => { console.error(e); fail(); });

  function build(THREE) {
    const canvas = $('[data-explorer-canvas]');
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !touch, powerPreference: 'high-performance' }); } catch (e) { return fail(); }
    renderer.setPixelRatio(Math.min(devicePixelRatio, touch ? 1.25 : 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .82;
    renderer.shadowMap.enabled = !touch; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const V3 = THREE.Vector3, kit = makeKit(THREE), Tx = makeTextures(THREE);
    const { box, tiled, cyl, bake } = kit;

    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(35, 1, .05, 4000);
    scene.fog = new THREE.Fog(0xece6da, 320, 1500);
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new THREE.RoomEnvironment(), .04).texture; scene.environmentIntensity = .4;
    scene.add(new THREE.HemisphereLight(0xdfeaff, 0xb9ad94, .5));
    const sun = new THREE.DirectionalLight(0xfff0d8, 2.4); scene.add(sun, sun.target);
    sun.castShadow = !touch; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .04;
    const aimSun = (y, size) => {
      sun.position.set(70, y + 120, 50); sun.target.position.set(0, y, 0);
      const c = sun.shadow.camera; c.left = c.bottom = -size; c.right = c.top = size; c.near = 1; c.far = 420; c.updateProjectionMatrix();
    };
    aimSun(30, 70);
    const roomLight = new THREE.PointLight(0xffe0b0, 0, 9, 1.6); scene.add(roomLight);   // warm fill inside a flat

    // ---- materials
    const std = o => new THREE.MeshStandardMaterial(o);
    const planks = Tx.tex(256, 256, (g, w, h) => { for (let r = 0; r < 8; r++) { const l = 205 + ((r * 37) % 40);
      g.fillStyle = `rgb(${l},${l},${l})`; g.fillRect(0, r * 32, w, 31); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, r * 32 + 31, w, 1);
      g.fillRect(((r * 97) % 200) + 20, r * 32, 1, 31); for (let k = 0; k < 30; k++) { g.fillStyle = `rgba(80,50,20,${.03 + (k % 4) * .015})`; g.fillRect((k * 53 + r * 17) % w, r * 32 + (k % 30), 40, 1); } } });
    const tiles = Tx.tex(128, 128, (g, w, h) => { g.fillStyle = '#f2f2f2'; g.fillRect(0, 0, w, h); g.fillStyle = '#cfcfcf';
      for (let i = 0; i <= 4; i++) { g.fillRect(i * 32 - 1, 0, 2, h); g.fillRect(0, i * 32 - 1, w, 2); } });
    const facades = [0, 1, 2, 3].map(i => { const map = Tx.facade(i + 11); return std({ map, emissive: 0xffd9a0, emissiveMap: map, emissiveIntensity: .12, roughness: .2, metalness: .35 }); });
    const hlMat = std({ color: 0x2a4fd6, emissive: 0x1c39bb, emissiveIntensity: .7, roughness: .25, metalness: .3 });
    const stone = std({ color: 0xe9e6df, roughness: .65 }), bronze = std({ color: 0xb8923f, metalness: .85, roughness: .3 });
    const darkGlass = std({ color: 0x1d2a3f, roughness: .05, metalness: .6 }), fin = std({ color: 0xcfc8ba, metalness: .4, roughness: .45 });
    const M = {
      floor: std({ map: planks, roughness: .45 }), wall: std({ roughness: .92 }), fabric: std({ roughness: .95 }), fabric2: std({ roughness: .95 }),
      wood: std({ roughness: .55 }), accent: std({ roughness: .3, metalness: .8 }), tile: std({ map: tiles, roughness: .25 }),
      rug: std({ roughness: 1 }), rug2: std({ roughness: 1 }), cabinet: std({ roughness: .4 }), counter: std({ roughness: .15 }), curtain: std({ roughness: 1 }),
      woodLight: std({ color: 0xc9a77c, roughness: .6 }), linen: std({ color: 0xf3efe7, roughness: .95 }),
      ceiling: std({ color: 0xf7f5f0, emissive: 0xf3efe6, emissiveIntensity: .35, roughness: 1, transparent: true, opacity: 0, side: THREE.DoubleSide }),
      glass: std({ color: 0xcfe0ee, transparent: true, opacity: .2, roughness: .02, metalness: .2, depthWrite: false }),
      white: std({ color: 0xf4f3ef, roughness: .2 }), chrome: std({ color: 0xe4e7ea, metalness: 1, roughness: .12 }),
      steel: std({ color: 0xc4c9ce, metalness: .9, roughness: .3 }), black: std({ color: 0x1d1f23, roughness: .45 }),
      blackGlass: std({ color: 0x0d0e10, roughness: .05, metalness: .4 }), mirror: std({ color: 0xeef3f7, metalness: 1, roughness: .02 }),
      shade: std({ color: 0xf6ead2, emissive: 0xffd49a, emissiveIntensity: .9, roughness: .9 }),
      bulb: std({ color: 0xfff6e5, emissive: 0xfff0d0, emissiveIntensity: 1.8 }),
      screen: std({ color: 0x0f1a3d, emissive: 0x3a5ec0, emissiveIntensity: .7, roughness: .1 }),
      pot: std({ color: 0xcfc6b8, roughness: .8 }), soil: std({ color: 0x3b2e24, roughness: 1 }), leaf: std({ color: 0x55743f, roughness: .8 }),
      fruit: std({ color: 0xe08a2e, roughness: .5 }), towel: std({ color: 0xf1ece2, roughness: 1 }),
      books: ['#7a2e2e', '#1c39bb', '#d9cbb0', '#2f4f3a', '#b8923f', '#3b3f46'].map(c => std({ color: c, roughness: .8 })),
      art: [0, 1].map(i => std({ map: Tx.art(i), roughness: .8 })),
      column: std({ color: 0x8e9099, roughness: .8 }), cold: std({ color: 0x2f6fd6 }), hot: std({ color: 0xc8463a }), wire: std({ color: 0xe0b52c }),
    };

    // ---- the city around the site
    const city = buildEnvironment(THREE, kit, scene, Tx, M);

    // ---- podium: glass lobby, columns, canopy over the entrance, the lit brand sign
    const logoTex = new THREE.TextureLoader().load('/logo.webp'); logoTex.colorSpace = THREE.SRGBColorSpace;
    const signMat = std({ map: Tx.sign(null), emissive: 0xffffff, emissiveMap: null, emissiveIntensity: .25, roughness: .4 });
    const pod = new THREE.Group(); scene.add(pod);
    box(36, .4, 36, stone, 0, 0, 0, pod); box(32, BASE - .9, 32, darkGlass, 0, .4, 0, pod); box(36, .5, 36, stone, 0, BASE - .5, 0, pod);
    for (let k = -3; k <= 3; k++) [[k * 5, 16.2], [k * 5, -16.2], [16.2, k * 5], [-16.2, k * 5]].forEach(([x, z]) => box(.5, BASE - .9, .5, stone, x, .4, z, pod));
    box(14, .35, 7, stone, 0, 3.6, 19.5, pod); [-6, 6].forEach(x => cyl(.18, .18, 3.6, bronze, x, 0, 22.5, pod, 10)); box(14.1, .1, 7.1, bronze, 0, 3.55, 19.5, pod);
    bake(pod);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(13, 2.4), signMat); sign.position.set(0, 3.95 + 1.25, 18.05); pod.add(sign);
    const img = new Image(); img.src = '/logo.webp';
    Promise.all([img.decode().catch(() => {}), document.fonts?.ready]).then(() => { signMat.map = Tx.sign(img); signMat.emissiveMap = signMat.map; signMat.needsUpdate = true; });

    // ---- the tower: 20 floors (slab + gold edge, lift core, corridors; a facade body with fins and balcony rails)
    const PL = [0, 1, 2, 3].map(placement);
    const place = (g, k) => { g.position.set(PL[k].x, 0, PL[k].z); g.rotation.y = PL[k].rot; return g; };
    const pickable = [];
    const floors = Array.from({ length: FLOORS }, (_, i) => {
      const group = new THREE.Group(), y = BASE + i * FH, plate = new THREE.Group(), body = new THREE.Group(), mat = facades[i % 4];
      group.add(plate, body);
      box(28, .25, CORE, stone, 0, 0, 0, plate); box(CORE, .25, 24, stone, 0, 0, 0, plate); box(CORE - .4, FH - .25, CORE - .4, stone, 0, .25, 0, plate);
      PL.forEach((p, k) => {
        const pg = place(new THREE.Group(), k), bg = place(new THREE.Group(), k); plate.add(pg); body.add(bg);
        const bal = LAYOUTS[LAYOUT_OF[k]].rooms.find(r => r.id === 'balcony');
        box(p.W + .4, .25, p.Dm + .4, stone, p.W / 2, 0, p.Dm / 2, pg); box(p.W + .44, .07, p.Dm + .44, bronze, p.W / 2, .12, p.Dm / 2, pg);
        box(bal.w, .25, bal.d, stone, bal.x + bal.w / 2, 0, bal.z + bal.d / 2, pg); box(bal.w + .04, .07, bal.d + .04, bronze, bal.x + bal.w / 2, .12, bal.z + bal.d / 2, pg);
        tiled(p.W, FH - .3, p.Dm, mat, p.W / 2, .25, p.Dm / 2, bg, 6, FH - .3);
        for (let x = .75; x < p.W; x += 1.5) { box(.07, FH - .3, .3, fin, x, .25, -.15, bg); box(.07, FH - .3, .3, fin, x, .25, p.Dm + .15, bg); }
        for (let z = .75; z < p.Dm; z += 1.5) { box(.3, FH - .3, .07, fin, -.15, .25, z, bg); box(.3, FH - .3, .07, fin, p.W + .15, .25, z, bg); }
        box(bal.w, 1.05, .03, M.glass, bal.x + bal.w / 2, .25, bal.z + .02, bg); box(bal.w + .05, .05, .07, bronze, bal.x + bal.w / 2, 1.3, bal.z + .02, bg);
        [bal.x + .02, bal.x + bal.w - .02].forEach(x => { box(.03, 1.05, bal.d, M.glass, x, .25, bal.z + bal.d / 2, bg); box(.07, .05, bal.d, bronze, x, 1.3, bal.z + bal.d / 2, bg); });
      });
      bake(plate);
      const main = bake(body).find(m => m.material === mat);
      main.userData.floor = i + 1; pickable.push(main);
      group.position.y = y; scene.add(group);
      return { group, y, body, main, mat };
    });
    // crown: two set-back tiers, plant on the roof, the logo on all four faces, a mast with a beacon
    const crown = new THREE.Group(), crownY = BASE + FLOORS * FH;
    box(30, .35, 30, stone, 0, 0, 0, crown); box(30.3, .1, 30.3, bronze, 0, .3, 0, crown);
    [[-15, 0, .2, 30], [15, 0, .2, 30], [0, -15, 30, .2], [0, 15, 30, .2]].forEach(([x, z, w, d]) => box(w, 1.1, d, M.glass, x, .35, z, crown));
    box(14, 4, 14, stone, 0, .35, 0, crown); box(14.2, .12, 14.2, bronze, 0, 4.3, 0, crown); box(8, 3, 8, darkGlass, 0, 4.35, 0, crown); box(8.6, .5, 8.6, stone, 0, 7.35, 0, crown);
    [[-10, -9], [-7, -9], [9, 9]].forEach(([x, z]) => cyl(1.1, 1.1, 2.4, std({ color: 0xd9dde2, metalness: .6, roughness: .4 }), x, .35, z, crown, 14));
    [[10, -8], [10, -5], [-9, 8]].forEach(([x, z]) => box(2, 1.2, 1.4, fin, x, .35, z, crown));
    bake(crown);
    const logoMat = std({ map: logoTex, emissive: 0xffffff, emissiveMap: logoTex, emissiveIntensity: .35, roughness: .35, metalness: .2 });
    [0, 1, 2, 3].forEach(k => { const disc = new THREE.Mesh(new THREE.CircleGeometry(1.75, 40), logoMat), a = k * Math.PI / 2;
      disc.position.set(Math.sin(a) * 7.06, 2.35, Math.cos(a) * 7.06); disc.rotation.y = a; crown.add(disc); });
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(.12, .3, 10, 8), bronze); mast.position.y = 12.8; crown.add(mast);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(.25, 10, 8), std({ color: 0xff4a3d, emissive: 0xff2a1d, emissiveIntensity: 2 })); beacon.position.y = 17.9; crown.add(beacon);
    crown.position.y = crownY; scene.add(crown);
    crown.traverse(o => { if (o.isMesh) o.castShadow = true; });

    // ---- the four flats of a floor, built once in full detail
    const detail = new THREE.Group(); detail.visible = false; scene.add(detail);
    let flats = null, xray = false, style = 'warm';
    const labelsEl = $('[data-labels]');
    function ensureFlats() {
      if (flats) return;
      flats = PL.map((p, k) => buildFlat(LAYOUTS[LAYOUT_OF[k]], place(new THREE.Group(), k), k));
      labelsEl.innerHTML = NAMES.map((n, k) => `<button type="button" class="explorer__flat-label" data-flat="${k}">
        <span class="explorer__flat-name"></span><span class="explorer__flat-meta">${flats[k].L.type} · ${flats[k].L.area}</span></button>`).join('');
    }

    const tiledPlane = (w, d, tile) => { const g = new THREE.PlaneGeometry(w, d), uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / tile, uv.getY(i) * d / tile); return g; };
    function buildFlat(L, group, k) {
      const P = planGrid(L), W = P.w, z0 = P.z0, balc = L.rooms.findIndex(r => r.id === 'balcony'), stage = new THREE.Group();
      const f = { L, group, floors: [], walls: [], ceilings: [], structure: new THREE.Group(), centre: new V3(W / 2, 1.4, (P.d + z0) / 2) };
      group.add(stage);
      L.rooms.forEach((r, j) => {
        const bath = r.id === 'bath', mat = bath ? M.tile : r.id === 'balcony' ? M.woodLight : M.floor;
        const fl = new THREE.Mesh(tiledPlane(r.w, r.d, bath ? .6 : 2.4), mat);
        fl.rotation.x = -Math.PI / 2; fl.position.set(r.x + r.w / 2, 0, r.z + r.d / 2); fl.userData = { flat: k, room: j }; fl.receiveShadow = true;
        group.add(fl); f.floors.push(fl);
        if (r.id !== 'balcony') {
          const c = new THREE.Mesh(new THREE.PlaneGeometry(r.w, r.d), M.ceiling);
          c.rotation.x = Math.PI / 2; c.position.set(r.x + r.w / 2, H, r.z + r.d / 2); group.add(c); f.ceilings.push(c);
        }
        furnish(THREE, kit, M, r, stage, H);
      });

      const KINDS = {
        wall: [[0, H, 'wall']], window: [[0, .9, 'wall'], [.9, 2.3, 'glass'], [2.3, H, 'wall']],
        glass: [[0, 2.3, 'glass'], [2.3, H, 'wall']], door: [[2.1, H, 'wall']], slide: [[2.3, H, 'wall']], rail: [[0, 1, 'glass'], [1, 1.05, 'accent']],
      };
      const piece = (vertical, c, a, b, kind) => KINDS[kind].forEach(([y0, y1, m]) => {
        const len = b - a + (kind === 'door' || kind === 'slide' ? 0 : T), mid = (a + b) / 2, h = y1 - y0;
        vertical ? box(T, h, len, M[m], c, y0, mid, stage) : box(len, h, T, M[m], mid, y0, c, stage);
        if (kind === 'window' && m === 'glass') vertical ? box(T + .06, .04, len, M.white, c, y0 - .02, mid, stage) : box(len, .04, T + .06, M.white, mid, y0 - .02, c, stage);   // sill
        if (m === 'wall' && y0 === 0) vertical ? box(T + .03, .08, len, M.white, c, 0, mid, stage) : box(len, .08, T + .03, M.white, mid, 0, c, stage);                 // skirting
      });
      wallRuns(L, P).forEach(run => {
        const outside = run.a < 0 || run.b < 0, onBalc = run.a === balc || run.b === balc;
        const kind = onBalc ? (outside ? 'rail' : 'glass') : outside ? 'window' : 'wall';
        const c = run.vertical ? run.l * CS : run.l * CS + z0, off = run.vertical ? z0 : 0, n = run.s1 - run.s0;
        const seg = (s0, s1, kd) => s1 > s0 && piece(run.vertical, c, s0 * CS + off, s1 * CS + off, kd);
        if (run.door && n >= 3) {
          const m = run.s0 + Math.floor((n - 2) / 2);
          seg(run.s0, m, kind); seg(m, m + 2, kind === 'glass' ? 'slide' : 'door'); seg(m + 2, run.s1, kind);
          if (kind === 'wall') {                                               // door frame
            const a = m * CS + off, b = (m + 2) * CS + off;
            [a, b].forEach(e => run.vertical ? box(T + .04, 2.1, .05, M.white, c, 0, e, stage) : box(.05, 2.1, T + .04, M.white, e, 0, c, stage));
          }
        } else seg(run.s0, run.s1, kind);
      });
      f.walls = bake(stage).filter(m => !m.material.transparent);

      // "how it's built": perimeter columns and beams, water pipes, wiring
      const S = f.structure, Dm = P.d + z0, xs = [0, W / 2, W], zs = [0, Dm / 2, Dm];
      S.visible = xray;
      xs.forEach(x => zs.forEach(z => (x !== W / 2 || z !== Dm / 2) && box(.35, H, .35, M.column, x, 0, z, S)));
      zs.forEach(z => box(W, .35, .3, M.column, W / 2, H - .35, z, S));
      xs.forEach(x => box(.3, .35, Dm, M.column, x, H - .35, Dm / 2, S));
      const pipe = (a, b, r, mat) => {
        const corner = new V3(b.x, a.y, a.z);
        [[a, corner], [corner, b]].forEach(([p, q]) => {
          const len = p.distanceTo(q); if (len < .01) return;
          const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), mat);
          m.position.copy(p).add(q).multiplyScalar(.5);
          if (Math.abs(p.x - q.x) > .01) m.rotation.z = Math.PI / 2; else m.rotation.x = Math.PI / 2;
          S.add(m);
        });
      };
      const centre = id => { const r = L.rooms.find(q => q.id === id); return new V3(r.x + r.w / 2, H - .55, r.z + r.d / 2); };
      const shaft = new V3(W - .3, H - .55, Dm - .3);
      ['bath', 'kitchen'].forEach(id => { pipe(centre(id), shaft, .05, M.cold); pipe(centre(id).add(new V3(.15, 0, .15)), shaft, .05, M.hot); });
      const board = new V3(L.rooms.find(q => q.id === 'living').x + .3, H - .2, 4.7);
      L.rooms.filter(r => r.id !== 'balcony').forEach(r => pipe(board, new V3(r.x + r.w / 2, H - .2, r.z + r.d / 2), .02, M.wire));
      group.add(S);
      detail.add(group);
      return f;
    }

    function setStyle(k) {
      style = k; const s = STYLES[k];
      ['floor', 'wall', 'fabric', 'fabric2', 'wood', 'accent', 'tile', 'rug', 'rug2', 'cabinet', 'counter', 'curtain'].forEach(n => M[n].color.set(s[n]));
      section.querySelectorAll('[data-style]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.style === k)));
    }
    function setXray(on) {
      xray = on;
      M.wall.transparent = on; M.wall.opacity = on ? .14 : 1; M.wall.depthWrite = !on; M.wall.needsUpdate = true;
      flats?.forEach(f => { f.structure.visible = on; f.ceilings.forEach(c => c.visible = !on); });
      $('[data-xray]').setAttribute('aria-pressed', String(on));
    }
    setStyle('warm');

    // ================= camera: one rig, every change of view is a flight =================
    const rig = { p: new V3(), t: new V3() };
    let move = null, angle = .4, lastDrag = -1e9;
    const frameShift = { k: 1 };   // building view on wide screens: tower sits right of centre, clear of the headline
    const narrow = () => camera.aspect < 1;
    const floorY = n => BASE + (n - 1) * FH;
    const towerView = () => {
      const d = narrow() ? 345 : 190, ty = BASE + FLOORS * FH * .47;
      return { p: new V3(Math.sin(angle) * d, ty + 30, Math.cos(angle) * d), t: new V3(0, ty + (narrow() ? 0 : 2), 0) };
    };
    const floorView = () => {
      // far enough that the whole ~30 m floor fits across the screen, whatever its shape
      const fy = floorY(chosen), half = Math.atan(Math.tan(35 / 2 * Math.PI / 180) * Math.min(camera.aspect, 1.2)), reach = 20 / Math.tan(half);
      return { p: new V3(Math.sin(angle) * reach * .62, fy + reach * .78, Math.cos(angle) * reach * .62), t: new V3(0, fy, 0) };
    };
    const forward = () => new V3(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
    function flyTo(dest, dur, done, via) {
      move = { p0: rig.p.clone(), t0: rig.t.clone(), dest, via, k: 0 };
      gsap.to(move, { k: 1, duration: D(dur), ease: 'power2.inOut', onComplete: () => { move = null; done?.(); } });
    }
    function applyMove() {
      const { p0, t0, dest, via, k } = move, d = dest();
      if (via) { const a = (1 - k) * (1 - k), b = 2 * (1 - k) * k, c = k * k;   // gentle curve through a point above the flat
        rig.p.set(a * p0.x + b * via.x + c * d.p.x, a * p0.y + b * via.y + c * d.p.y, a * p0.z + b * via.z + c * d.p.z);
      } else rig.p.lerpVectors(p0, d.p, k);
      rig.t.lerpVectors(t0, d.t, k);
    }

    // ================= modes: tower -> floor -> flat, and back =================
    let mode = 'loading', floor = 0, chosen = 0, flat = null, room = 0;
    let yaw = 0, pitch = 0;
    const pos = new V3(), goal = new V3();
    const setMode = m => { mode = m; section.dataset.mode = m; };
    const ui = { num: $('[data-floor-num]'), enter: $('[data-enter-floor]') };
    const lock = on => { const l = getLenis(); on ? l?.stop() : l?.start(); document.documentElement.style.overflow = on ? 'hidden' : '';
      document.documentElement.classList.toggle('explorer-open', on); };   // the site header would sit above the 3D view

    function highlight(n) {
      n = clamp(n, 1, FLOORS);
      if (n === floor) return;
      if (floor) floors[floor - 1].main.material = floors[floor - 1].mat;
      floor = n; floors[n - 1].main.material = hlMat;
      ui.num.textContent = n; ui.enter.textContent = `Enter floor ${n}`;
    }

    function enterFloor() {
      if (mode !== 'tower' || !floor) return;
      ensureFlats(); setMode('moving');
      const go = () => {
        lock(true); section.classList.add('is-focus');
        chosen = floor;
        const f = floors[chosen - 1];
        f.main.material = f.mat;
        flats.forEach((fl, k) => labelsEl.children[k].querySelector('.explorer__flat-name').textContent = `Flat ${chosen}${NAMES[k]}`);
        $('[data-floor-title]').textContent = `Floor ${chosen}`;
        aimSun(f.y, 26);
        detail.position.y = f.y + .26; detail.scale.y = .001; detail.visible = true;
        floors.slice(chosen).forEach((u, i) => gsap.to(u.group.position, { y: u.y + 160, duration: D(1.1), delay: D(i * .025), ease: 'power2.in', onComplete: () => u.group.visible = false }));
        gsap.to(crown.position, { y: crownY + 160, duration: D(1), ease: 'power2.in', onComplete: () => crown.visible = false });
        gsap.to(f.body.scale, { y: .001, duration: D(.9), delay: D(.6), ease: 'power2.inOut', onComplete: () => f.body.visible = false });
        gsap.to(detail.scale, { y: 1, duration: D(1), delay: D(.8), ease: 'power2.out' });
        gsap.to(frameShift, { k: 0, duration: D(2), ease: 'power2.inOut' });
        flyTo(floorView, 2, () => setMode('floor'));
      };
      const l = getLenis();
      if (scrollY > 2 && !still) l ? l.scrollTo(0, { duration: .6, onComplete: go }) : (scrollTo(0, 0), go());
      else { l ? l.scrollTo(0, { immediate: true }) : scrollTo(0, 0); go(); }
    }

    function leaveFloor() {
      if (mode !== 'floor') return;
      setMode('moving');
      const f = floors[chosen - 1];
      gsap.to(detail.scale, { y: .001, duration: D(.8), ease: 'power2.in', onComplete: () => detail.visible = false });
      f.body.visible = true; gsap.to(f.body.scale, { y: 1, duration: D(.9), delay: D(.5), ease: 'power2.out' });
      floors.slice(chosen).forEach((u, i, all) => { u.group.visible = true;
        gsap.to(u.group.position, { y: u.y, duration: D(1.1), delay: D(.6 + (all.length - i) * .02), ease: 'power3.out' }); });
      crown.visible = true; gsap.to(crown.position, { y: crownY, duration: D(1.1), delay: D(.6), ease: 'power3.out' });
      gsap.to(frameShift, { k: 1, duration: D(2.1), ease: 'power2.inOut' });
      flyTo(towerView, 2.1, () => {
        section.classList.remove('is-focus'); lock(false); setMode('tower'); aimSun(30, 70);
        const n = chosen; floor = 0; highlight(n); ui.enter.focus();
      });
    }

    const roomsEl = $('[data-rooms]'), roomName = $('[data-room-name]');
    const look = { yaw: 0 };
    function goRoom(j, x, z, turn = true) {
      const r = flat.L.rooms[j]; room = j;
      if (x === undefined) {                                                   // a room button: stand somewhere sensible and face the room
        const [[sx, sz], [lx, lz]] = VIEW[r.id](r), s = flat.group.localToWorld(new V3(r.x + sx, 0, r.z + sz)), t = flat.group.localToWorld(new V3(r.x + lx, 0, r.z + lz));
        x = r.x + sx; z = r.z + sz;
        const target = Math.atan2(-(t.x - s.x), -(t.z - s.z)), diff = Math.atan2(Math.sin(target - yaw), Math.cos(target - yaw));   // shortest turn
        if (turn && !still) { look.yaw = yaw; gsap.to(look, { yaw: yaw + diff, duration: 1.1, ease: 'power2.inOut', onUpdate: () => yaw = look.yaw }); gsap.to({ p: pitch }, { p: -.06, duration: 1.1, onUpdate() { pitch = this.targets()[0].p; } }); }
        else { yaw += diff; pitch = -.06; }
      }
      goal.copy(flat.group.localToWorld(new V3(clamp(x ?? r.x + r.w / 2, r.x + .4, r.x + r.w - .4), EYE, clamp(z ?? r.z + r.d / 2, r.z + .4, r.z + r.d - .4))));
      roomLight.position.copy(flat.group.localToWorld(new V3(r.x + r.w / 2, H - .5, r.z + r.d / 2)));
      if (still) pos.copy(goal);
      roomName.textContent = r.name;
      roomsEl.querySelectorAll('[data-room]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.room === j)));
    }
    roomsEl.addEventListener('click', e => { const b = e.target.closest('[data-room]'); if (b && mode === 'flat') goRoom(+b.dataset.room); });

    function enterFlat(k) {
      if (mode !== 'floor') return;
      setMode('moving'); flat = flats[k];
      $('[data-inside-title]').textContent = `Flat ${chosen}${NAMES[k]} · ${flat.L.type}`;
      roomsEl.innerHTML = flat.L.rooms.map((r, j) => `<button type="button" class="explorer__room-btn" data-room="${j}">${r.short}</button>`).join('');
      detail.updateMatrixWorld(true);
      const living = flat.L.rooms.findIndex(r => r.id === 'living');
      goRoom(living, undefined, undefined, false); pos.copy(goal);               // by the balcony doors, facing into the home
      const eye = goal.clone(), via = eye.clone().add(new V3(0, 16, 0)).sub(forward().setY(0).multiplyScalar(4));
      gsap.to(M.ceiling, { opacity: 1, duration: D(.7), delay: D(1.6) });
      gsap.to(roomLight, { intensity: 5, duration: D(1), delay: D(1.4) });
      gsap.to(camera, { fov: narrow() ? 85 : 68, duration: D(2.4), ease: 'power2.inOut' });   // a room needs a wider lens than a tower
      flyTo(() => ({ p: eye, t: eye.clone().add(forward()) }), 2.4, () => { setMode('flat'); $('[data-exit-flat]').focus(); }, via);
    }

    function leaveFlat() {
      if (mode !== 'flat') return;
      setMode('moving');
      gsap.to(M.ceiling, { opacity: 0, duration: D(.5) });
      gsap.to(roomLight, { intensity: 0, duration: D(.6) });
      gsap.to(camera, { fov: 35, duration: D(2.2), ease: 'power2.inOut' });
      flyTo(floorView, 2.2, () => { setMode('floor'); labelsEl.children[flats.indexOf(flat)]?.focus(); }, pos.clone().add(new V3(0, 18, 0)));
    }

    // ---- buttons and keys
    ui.enter.addEventListener('click', enterFloor);
    section.querySelectorAll('[data-floor-step]').forEach(b => b.addEventListener('click', () => mode === 'tower' && highlight(floor + +b.dataset.floorStep)));
    $('[data-leave-floor]').addEventListener('click', leaveFloor);
    $('[data-exit-flat]').addEventListener('click', leaveFlat);
    labelsEl.addEventListener('click', e => { const b = e.target.closest('[data-flat]'); if (b) enterFlat(+b.dataset.flat); });
    section.querySelectorAll('[data-style]').forEach(b => b.addEventListener('click', () => setStyle(b.dataset.style)));
    $('[data-xray]').addEventListener('click', () => setXray(!xray));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { if (mode === 'flat') leaveFlat(); else if (mode === 'floor') leaveFloor(); return; }
      if (mode !== 'flat' || (e.target.closest?.('button') && (e.key === 'Enter' || e.key === ' '))) return;
      const step = e.key === 'ArrowUp' ? .6 : e.key === 'ArrowDown' ? -.6 : 0;
      if (e.key === 'ArrowLeft') yaw += .25;
      else if (e.key === 'ArrowRight') yaw -= .25;
      else if (step) { const p = flat.group.worldToLocal(goal.clone().add(forward().setY(0).normalize().multiplyScalar(step))); goRoom(room, p.x, p.z); }
      else return;
      e.preventDefault();
    });

    // ---- pointer: hover/tap to pick, drag to turn (tower/floor) or look (flat)
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
    const hit = (e, list) => { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
      ray.setFromCamera(ndc, camera); return ray.intersectObjects(list)[0]; };
    const flatFloors = () => flats.flatMap(f => f.floors);
    let drag = null;
    canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, yaw, pitch, angle, moved: false }; });
    canvas.addEventListener('pointermove', e => {
      if (drag) {
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (Math.abs(dx) + Math.abs(dy) > 6) { drag.moved = true; lastDrag = performance.now(); }
        if (drag.moved) {
          if (mode === 'flat') { yaw = drag.yaw + dx * .005; pitch = clamp(drag.pitch + dy * .004, -.7, .7); }
          else if (mode === 'tower' || mode === 'floor') angle = drag.angle - dx * .006;
        }
        return;
      }
      if (e.pointerType !== 'mouse') return;
      if (mode === 'tower') { const h = hit(e, pickable); if (h) { highlight(h.object.userData.floor); lastDrag = performance.now(); } canvas.style.cursor = h ? 'pointer' : ''; }
      else if (mode === 'floor') { const h = hit(e, flatFloors()), k = h ? h.object.userData.flat : -1;
        [...labelsEl.children].forEach((b, i) => b.classList.toggle('is-hover', i === k)); canvas.style.cursor = k >= 0 ? 'pointer' : ''; }
      else canvas.style.cursor = '';
    });
    canvas.addEventListener('pointerup', e => {
      const tap = drag && !drag.moved; drag = null;
      if (!tap) return;
      if (mode === 'tower') {
        const h = hit(e, pickable); if (!h) return;
        const n = h.object.userData.floor;
        if (e.pointerType === 'mouse' || n === floor) { highlight(n); enterFloor(); } else highlight(n);   // touch: first tap picks, second enters
      } else if (mode === 'floor') {
        const h = hit(e, flatFloors()); if (h) enterFlat(h.object.userData.flat);
      } else if (mode === 'flat') {
        const h = hit(e, [...flat.floors, ...flat.walls]);
        if (h && h.object.userData.room !== undefined && h.object.userData.flat === flats.indexOf(flat)) {
          const p = flat.group.worldToLocal(h.point.clone()); goRoom(h.object.userData.room, p.x, p.z);
        }
      }
    });
    canvas.addEventListener('pointercancel', () => drag = null);
    canvas.addEventListener('pointerleave', () => drag = null);

    // ---- render loop (paused while the hero is scrolled away in the building view)
    let visible = true, last = performance.now();
    new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(section);
    const tmp = new V3();
    function frame(now) {
      requestAnimationFrame(frame);
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      if (!visible && mode === 'tower') return;
      if ((mode === 'tower' || mode === 'loading') && !still && now - lastDrag > 3000) angle += dt * .06;
      if (!still) city.update(dt);
      beacon.material.emissiveIntensity = 1 + Math.sin(now / 400) * 1;
      if (move) applyMove();
      else if (mode === 'tower' || mode === 'loading') { const v = towerView(); rig.p.copy(v.p); rig.t.copy(v.t); }
      else if (mode === 'floor') { const v = floorView(); rig.p.copy(v.p); rig.t.copy(v.t); }
      else if (mode === 'flat') { pos.lerp(goal, 1 - Math.pow(.002, dt)); rig.p.copy(pos); rig.t.copy(pos).add(forward()); }
      camera.position.copy(rig.p); camera.lookAt(rig.t);
      // near plane follows the view: 5 cm inside a flat, up to 1 m over the city, so distant surfaces keep depth precision
      camera.near = clamp(rig.p.distanceTo(rig.t) * .006, .05, 1);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!narrow() && w) camera.setViewOffset(w, h, -w * (camera.aspect > 1.3 ? .15 : .1) * frameShift.k, 0, w, h); else camera.clearViewOffset();   // both refresh the projection (fov tweens too)
      if (mode === 'floor') {
        flats.forEach((f, k) => { tmp.copy(f.centre); f.group.localToWorld(tmp).project(camera);
          labelsEl.children[k].style.transform = `translate(${(tmp.x + 1) / 2 * w}px, ${(1 - tmp.y) / 2 * h}px) translate(-50%, -50%)`; });
      }
      renderer.render(scene, camera);
    }

    function fit() {
      const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    addEventListener('resize', fit); fit();

    // ---- the reveal after the splash: floors drop into place one after another
    floors.forEach(f => { f.group.visible = false; f.group.position.y = f.y + 90; });
    crown.visible = false; crown.position.y = crownY + 90;
    let revealed = false;
    reveal = () => {
      if (revealed) return; revealed = true;
      const each = .07, settle = .2 + FLOORS * each + .9;
      floors.forEach((f, i) => gsap.to(f.group.position, { y: f.y, duration: D(.9), delay: D(.2 + i * each), ease: 'power3.out', onStart: () => f.group.visible = true }));
      gsap.to(crown.position, { y: crownY, duration: D(.9), delay: D(.2 + FLOORS * each), ease: 'power3.out', onStart: () => crown.visible = true });
      gsap.delayedCall(D(settle), () => {
        setMode('tower'); highlight(10);
        // build the furnished flats while the visitor looks at the tower, so the first "enter floor" doesn't stall
        (window.requestIdleCallback ?? (cb => setTimeout(cb, 300)))(() => { ensureFlats(); detail.visible = true; detail.scale.y = .001; renderer.compile(scene, camera); detail.visible = false; }, { timeout: 2000 });
      });
    };
    section.classList.add('is-3d');
    requestAnimationFrame(frame);
    if (splashOut) reveal(); else endSplash();
  }
}
