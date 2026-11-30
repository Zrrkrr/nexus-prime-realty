// Header: turns solid once the page scrolls; Menu button and panel on phones
// header: solid once the page scrolls; menu button on phones
const bar = document.querySelector('.topbar'), menuBtn = bar.querySelector('.menu-btn');
const setSolid = () => bar.classList.toggle('solid', scrollY > 24);
addEventListener('scroll', setSolid, {passive: true}); setSolid();
const setMenu = open => { bar.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); };
menuBtn.addEventListener('click', () => setMenu(!bar.classList.contains('open')));
bar.querySelectorAll('#nav-links a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape' && bar.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
