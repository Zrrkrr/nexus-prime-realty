// Background animation: four building types (tower, office, villa, commercial hub) take turns. Each one's parts fly in
// from different directions, lock together, the lights come on, it holds, the parts drift apart, and the next one starts. Shows the finished tower (no motion) under reduced motion,
// and the photo if WebGL or the 3D library is unavailable.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = document.querySelector('.hero'), canvas = document.getElementById('tower');
  const noTower = () => { const im = hero.querySelector('.poster'); im.src = im.dataset.src; hero.classList.add('no3d'); };
  let THREE;
  const initTower = () => {
  let renderer;
  if (THREE && canvas) { try { renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true}); } catch (e) {} }
  if (!renderer) return noTower();
  {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, .1, 300);
    const BRONZE = 0x8a6424;
    scene.add(new THREE.HemisphereLight(0xfffaf0, 0xd8cbb4, .95));
    const sun = new THREE.DirectionalLight(0xfff1d6, .9); sun.position.set(14, 24, 10); scene.add(sun);
    const grid = new THREE.GridHelper(80, 40, BRONZE, 0xcfc2ab); grid.material.transparent = true; grid.material.opacity = .45; scene.add(grid);

    // ---- materials
    const facade = (seed, panes, base, lit, dark) => {                           // a strip of windows drawn on a canvas
      const c = document.createElement('canvas'); c.width = 512; c.height = 64; const g = c.getContext('2d');
      g.fillStyle = base; g.fillRect(0, 0, 512, 64); const pw = 512 / panes;
      for (let x = 0; x < panes; x++) { const h = Math.abs(Math.sin((x + 1) * 12.9898 + seed * 78.233)) % 1;
        g.fillStyle = h > .35 ? lit(h) : dark; g.fillRect(x * pw + pw * .08, 8, pw * .84, 48); }
      const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
    };
    const litMat = map => new THREE.MeshStandardMaterial({map, emissive: 0xf2c879, emissiveMap: map, emissiveIntensity: .2, roughness: .25, metalness: .25});
    const warm = [0, 1, 2, 3].map(i => litMat(facade(i, 12, '#2a3340', h => `rgba(240,205,140,${.35 + h * .55})`, 'rgba(120,140,165,.6)')));
    const cool = [0, 1, 2].map(i => litMat(facade(i + 7, 16, '#1f3346', h => `rgba(200,225,240,${.3 + h * .5})`, 'rgba(70,110,140,.7)')));
    const villaWall = [0, 1].map(i => litMat(facade(i + 3, 5, '#e9dfcd', h => `rgba(70,80,95,${.75 + h * .2})`, 'rgba(70,80,95,.85)')));
    const lights = [...warm, ...cool, ...villaWall];
    const stone = new THREE.MeshStandardMaterial({color: 0xd6c8af, roughness: .65});
    const bronze = new THREE.MeshStandardMaterial({color: BRONZE, metalness: .6, roughness: .35});
    const roofMat = new THREE.MeshStandardMaterial({color: 0x6b5244, roughness: .85});
    const leaf = new THREE.MeshStandardMaterial({color: 0x7d8a5a, roughness: .9});
    const edge = new THREE.LineBasicMaterial({color: BRONZE, transparent: true, opacity: .7});
    const add = (geo, mat, x, y, z, parent, lines = true) => {
      const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m);
      if (lines) { const l = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edge); l.position.copy(m.position); l.rotation.copy(m.rotation); parent.add(l); }
      return m;
    };
    const box = (w, h, d, mat, x, y, z, parent) => add(new THREE.BoxGeometry(w, h, d), mat, x, y + h / 2, z, parent);

    // ---- models: each is a list of parts that fly in one after another
    const model = (cam, build) => { const group = new THREE.Group(), parts = [];
      const part = (fn, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); fn(g); g.userData.home = new THREE.Vector3(x, y, z); group.add(g); parts.push(g); };
      build(part);
      parts.forEach((g, i) => { const a = i * 2.39996, r = 9 + (i % 3) * 3;   // golden-angle spread so parts come from all sides
        g.userData.from = new THREE.Vector3(Math.cos(a) * r, 6 + (i % 4) * 2.5, Math.sin(a) * r);
        g.userData.to = new THREE.Vector3(-Math.cos(a) * r * .8, 10 + (i % 5) * 2, -Math.sin(a) * r * .8);
        g.userData.spin = (i % 2 ? 1 : -1) * (1.2 + (i % 3) * .6); });
      group.visible = false; scene.add(group); return {group, parts, cam};
    };
    const models = [
      model({d: 44, dPhone: 42, y: 7}, part => {                                    // residential tower
        part(g => box(7, 1.2, 7, stone, 0, 0, 0, g));
        for (let i = 0; i < 16; i++) part(g => { box(4.5, .08, 4.5, stone, 0, 0, 0, g); box(4, .54, 4, warm[i % 4], 0, .08, 0, g); }, 0, 1.2 + i * .62);
        part(g => { box(3.2, .7, 3.2, stone, 0, 0, 0, g); box(2.2, .7, 2.2, stone, 0, .7, 0, g); box(1.2, .8, 1.2, stone, 0, 1.4, 0, g);
          add(new THREE.CylinderGeometry(.04, .09, 2, 8), bronze, 0, 3.2, 0, g, false); }, 0, 1.2 + 16 * .62);
      }),
      model({d: 44, dPhone: 48, y: 6}, part => {                                    // corporate office
        part(g => box(9, .4, 7, stone, 0, 0, 0, g));
        part(g => { box(8, 1.6, 6, cool[0], 0, 0, 0, g); box(8.6, .12, 6.6, stone, 0, 1.6, 0, g); }, 0, .4);
        for (let i = 0; i < 9; i++) part(g => { box(7, .66, 5, cool[i % 3], 0, 0, 0, g); box(7.2, .06, 5.2, stone, 0, .66, 0, g); }, 0, 2.12 + i * .72);
        for (let i = 0; i < 3; i++) part(g => { box(5, .66, 4, cool[(i + 1) % 3], 0, 0, 0, g); box(5.2, .06, 4.2, stone, 0, .66, 0, g); }, 0, 2.12 + 9 * .72 + i * .72);
        part(g => { box(2.4, .9, 2, stone, -.8, 0, 0, g); add(new THREE.CylinderGeometry(.05, .05, 1.6, 6), bronze, 1, .8, .5, g, false); }, 0, 2.12 + 12 * .72);
      }),
      model({d: 27, dPhone: 34, y: 2.2}, part => {                                  // villa
        part(g => box(9, .3, 7, stone, 0, 0, 0, g));
        part(g => box(5.6, 1.7, 4.2, villaWall[0], -.6, 0, 0, g), 0, .3);
        part(g => box(2.6, 1.2, 3.2, villaWall[1], 3, 0, .4, g), 0, .3);               // garage
        part(g => box(3, .1, 1.4, stone, 1, 0, 2.6, g), 0, 2);                          // balcony
        part(g => box(4.6, 1.5, 3.8, villaWall[1], -.9, 0, -.1, g), 0, 2);
        part(g => { const r = add(new THREE.ConeGeometry(3.6, 1.6, 4), roofMat, -.9, .8, -.1, g); r.rotation.y = Math.PI / 4; }, 0, 3.5);
        part(g => box(.5, 1.1, .5, stone, -2.2, 0, -.9, g), 0, 3.9);                  // chimney
        part(g => { add(new THREE.CylinderGeometry(.12, .16, 1, 6), roofMat, 0, .5, 0, g, false);
          add(new THREE.SphereGeometry(.9, 8, 6), leaf, 0, 1.6, 0, g, false); }, 4, .3, -2.4);  // garden tree
      }),
      model({d: 34, dPhone: 46, y: 2.4}, part => {                                  // commercial hub (G+2 with deco towers)
        part(g => box(15, .3, 7, stone, 0, 0, 0, g));
        for (let i = 0; i < 3; i++) part(g => { box(13, .95, 5.4, warm[(i + 1) % 4], 0, 0, 0, g); box(13.4, .1, 5.8, stone, 0, .95, 0, g); }, 0, .3 + i * 1.05);
        [-6.2, 6.2].forEach(x => part(g => { box(1.8, 3.6, 1.8, stone, 0, 0, 0, g); box(1.3, .7, 1.3, stone, 0, 3.6, 0, g);
          box(.8, .6, .8, stone, 0, 4.3, 0, g); add(new THREE.CylinderGeometry(.03, .07, 1.2, 6), bronze, 0, 5.5, 0, g, false); }, x, .3, 2.2));
        part(g => box(5, .5, .2, bronze, 0, 0, 0, g), 0, 3.5, 2.8);                     // sign band
      }),
    ];

    // ---- timing: assemble, hold, drift apart, next model
    const GAP = .2, ENTER = 1.3, HOLD = 3.4, EXIT = 1.4, REST = .5;
    const ease = t => 1 - Math.pow(1 - t, 3), easeIn = t => t * t * t, clamp = t => Math.max(0, Math.min(1, t));
    const span = m => m.parts.length * GAP + ENTER + HOLD + EXIT + m.parts.length * .05 + REST;
    let current = 0, phaseStart = performance.now(), camD = 44, camY = 7;
    const show = i => { models.forEach((m, k) => m.group.visible = k === i); current = i; };
    show(0);

    const fit = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
    addEventListener('resize', fit); fit();

    let visible = true, raf = 0, last = 0;
    const start = performance.now();
    function frame(now) {
      if (!still && now - last < 32) { raf = requestAnimationFrame(frame); return; }   // ~30 fps is plenty for a background
      last = now;
      let m = models[current], t = (now - phaseStart) / 1000;
      if (!still && t > span(m)) { show((current + 1) % models.length); phaseStart = now; m = models[current]; t = 0; }
      if (still) t = m.parts.length * GAP + ENTER + 1;
      const n = m.parts.length, exitAt = n * GAP + ENTER + HOLD;
      let built = 0;
      m.parts.forEach((g, i) => {
        const pin = ease(clamp((t - i * GAP) / ENTER));
        const pout = easeIn(clamp((t - exitAt - (n - i) * .05) / EXIT));             // top parts leave first
        const u = g.userData;
        g.visible = pin > 0 && pout < 1;
        g.position.set(u.home.x + u.from.x * (1 - pin) + u.to.x * pout, u.home.y + u.from.y * (1 - pin) + u.to.y * pout, u.home.z + u.from.z * (1 - pin) + u.to.z * pout);
        g.rotation.y = u.spin * ((1 - pin) + pout);
        built += pin * (1 - pout);
      });
      const lit = Math.pow(built / n, 4);
      lights.forEach(mat => mat.emissiveIntensity = .08 + lit * .55);             // lights come on once it is complete
      m.group.rotation.y = .7 + (still ? 0 : (now - start) / 1000 * .12);
      // re-frame for each building (a villa needs a closer camera than a tower)
      const phone = camera.aspect < 1, c = m.cam, k = still ? 1 : .06;
      camD += ((phone ? c.dPhone : c.d) - camD) * k; camY += (c.y - camY) * k;
      camera.position.set(camD * .7, camY + 4 + (phone ? 1 : 0), camD * .7); camera.lookAt(0, camY + (phone ? 1 : 0), 0);
      renderer.render(scene, camera);
      if (!still) raf = requestAnimationFrame(frame);
    }
    const run = () => { cancelAnimationFrame(raf); if (visible && !document.hidden) raf = requestAnimationFrame(frame); };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(hero);
    document.addEventListener('visibilitychange', run);
    hero.classList.add('ready'); run();
  }
  };
  // the 3D library loads (as its own small file) after the page has painted, so text and buttons appear instantly
  const load3d = () => import('./three-parts.js').then(m => { THREE = m; initTower(); }).catch(noTower);
  'requestIdleCallback' in window ? requestIdleCallback(load3d, {timeout: 1200}) : setTimeout(load3d, 300);

  // ---------- scroll-in effects (plain CSS transitions; skipped under reduced motion)
  if (still) return;
  const seen = (el, fn, margin = '0px 0px -15% 0px') => new IntersectionObserver((es, io) => es.forEach(e => { if (e.isIntersecting) { fn(); io.disconnect(); } }), {rootMargin: margin}).observe(el);
  const media = document.querySelector('.spot-media'); media.classList.add('wipe'); seen(media, () => media.classList.add('in'), '0px 0px -30% 0px');
  document.querySelectorAll('.stats b').forEach(b => {                 // count up once in view
    const m = b.textContent.match(/^(\d+)(.*)$/); if (!m) return;
    b.textContent = '0' + m[2];
    seen(b, () => { const t0 = performance.now(), to = +m[1];
      const step = now => { const p = Math.min(1, (now - t0) / 1400), v = Math.round(to * (1 - Math.pow(1 - p, 3))); b.textContent = v + m[2]; if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step); });
  });
})();
