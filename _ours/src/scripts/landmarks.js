// skyline: tap a tower to show that project's render and details
const hero = document.querySelector('.spot'), q = s => hero.querySelector(s);
const P = JSON.parse(hero.dataset.items);
const sky = q('.sky'), towers = [...sky.querySelectorAll('button')], now = q('.now');
towers.forEach(b => b.insertAdjacentHTML('beforeend', '<i class="prog" aria-hidden="true"></i>'));
let cur = 0;
const show = (i, byUser) => {
  const b = towers[i], d = P[i]; cur = i;
  now.setAttribute('aria-live', byUser ? 'polite' : 'off');                    // don't announce automatic changes
  hero.querySelectorAll('[data-p]').forEach(el => el.classList.toggle('on', +el.dataset.p === i));
  towers.forEach(x => x.setAttribute('aria-pressed', x === b));
  [i, (i + 1) % towers.length].forEach(k => { const im = hero.querySelector(`.spot-media img[data-p="${k}"]`); if (im && im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } });
  q('.tower-sign').textContent = d.name.split(' ')[0];
  q('.now-name').textContent = d.name; q('.now-place').textContent = d.place; q('.now-desc').textContent = d.desc;
  q('.now .btn').dataset.tab = b.dataset.tab;
};
// autoplay: next project every 6s; pauses on mouse hover, keyboard focus, off-screen and background tabs
const DUR = 6000, holds = new Set();
let timer = 0, remaining = DUR, startedAt = 0;
const tick = () => { show((cur + 1) % towers.length, false); remaining = DUR; run(); };
const run = () => { clearTimeout(timer); if (holds.size) { sky.classList.add('paused'); return; }
  sky.classList.remove('paused'); startedAt = performance.now(); timer = setTimeout(tick, remaining); };
const hold = (why, on) => {
  if (on && !holds.has(why)) { if (!holds.size) remaining = Math.max(0, remaining - (performance.now() - startedAt)); holds.add(why); }
  else if (!on) holds.delete(why);
  run();
};
const restart = () => { remaining = DUR; sky.classList.remove('auto'); void sky.offsetWidth; sky.classList.add('auto'); run(); };
towers.forEach((b, i) => b.addEventListener('click', () => { show(i, true); restart(); }));
const copy = q('.spot-copy');
// hover pause for real mice only (phones fire a hover on tap that never ends); focus pause for keyboard users only
copy.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hold('hover', true); });
copy.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hold('hover', false); });
hero.addEventListener('focusin', e => hold('focus', e.target.matches(':focus-visible')));
hero.addEventListener('focusout', e => { if (!hero.contains(e.relatedTarget)) hold('focus', false); });
new IntersectionObserver(([e]) => hold('offscreen', !e.isIntersecting), {threshold: .25}).observe(hero);
document.addEventListener('visibilitychange', () => hold('hidden', document.hidden));
sky.style.setProperty('--dur', DUR + 'ms'); sky.classList.add('auto');
if (matchMedia('(prefers-reduced-motion: reduce)').matches) hold('motion', true);  // no auto-switching for people who turned motion off
// "See photos" opens the projects section on the same project
