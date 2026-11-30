// ---------- projects: pick a project (tabs), browse its photos (scroll-snap carousel)
const picks = [...document.querySelectorAll('.pk')];
const selectProject = id => {
  picks.forEach(b => { const on = b.dataset.p === id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
  document.querySelectorAll('.pv').forEach(v => v.hidden = v.id !== 'pv-' + id);
  const tr = document.querySelector('#pv-' + id + ' .track'); if (tr) tr.dispatchEvent(new Event('scroll'));   // load its first photos now
};
picks.forEach((b, i) => {
  b.addEventListener('click', () => selectProject(b.dataset.p));
  b.addEventListener('keydown', e => {                                   // arrow keys move between project tabs
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
    const n = picks[(i + d + picks.length) % picks.length]; n.focus(); selectProject(n.dataset.p);
  });
});
document.querySelectorAll('.pv').forEach(pv => {
  const track = pv.querySelector('.track'), slides = [...track.children], thumbs = [...pv.querySelectorAll('.th')];
  const count = pv.querySelector('.count'), prev = pv.querySelector('.prev'), next = pv.querySelector('.next');
  const at = () => Math.round(track.scrollLeft / (slides[0].offsetWidth + parseFloat(getComputedStyle(track).columnGap || 0)));
  // scroll sideways only, never the page itself
  const go = i => { const sl = slides[Math.max(0, Math.min(slides.length - 1, i))]; track.scrollTo({left: sl.offsetLeft - slides[0].offsetLeft, behavior: 'smooth'}); };
  const sync = () => {
    const i = Math.max(0, Math.min(slides.length - 1, at()));
    slides.slice(Math.max(0, i - 1), i + 2).forEach(f => { const im = f.querySelector('img[data-src]'); if (im) { im.src = im.dataset.src; delete im.dataset.src; } });
    count.textContent = `${i + 1} / ${slides.length}`;
    thumbs.forEach((t, k) => t.classList.toggle('on', k === i));
    prev.disabled = i === 0; next.disabled = i === slides.length - 1;
    const th = thumbs[i], box = th && th.parentElement, x = th ? th.offsetLeft - thumbs[0].offsetLeft : 0;
    if (th && (x < box.scrollLeft || x + th.offsetWidth > box.scrollLeft + box.clientWidth)) box.scrollTo({left: x - box.clientWidth / 2 + th.offsetWidth / 2, behavior: 'smooth'});
  };
  let tick = 0; track.addEventListener('scroll', () => { cancelAnimationFrame(tick); tick = requestAnimationFrame(sync); }, {passive: true});
  prev.addEventListener('click', () => go(at() - 1)); next.addEventListener('click', () => go(at() + 1));
  thumbs.forEach((t, k) => t.addEventListener('click', () => go(k)));
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(at() + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(at() - 1); } });
  if (!pv.hidden) sync();                                                 // hidden projects load their photos when chosen
});
// "See photos" in the landmarks section opens that project here
document.querySelectorAll('a[data-tab]').forEach(a => a.addEventListener('click', () => selectProject(a.dataset.tab)));
