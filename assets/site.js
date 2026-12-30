// 휴대폰 메뉴, 회사소개 탭, 화면에 보일 때만 영상 재생
{
  const btn = document.querySelector('.menu');
  const nav = document.querySelector('.nav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? btn.dataset.close : btn.dataset.open;
  };
  btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); }
  });
  document.addEventListener('click', e => { if (!e.target.closest('.top')) setMenu(false); });

  const panels = [...document.querySelectorAll('[data-panel]')];
  if (panels.length) {
    const tabs = [...document.querySelectorAll('.tabs a')];
    const show = jump => {
      const id = location.hash.slice(1);
      const name = panels.some(p => p.dataset.panel === id) ? id : panels[0].dataset.panel;
      panels.forEach(p => p.classList.toggle('on', p.dataset.panel === name));
      tabs.forEach(t => t.hash === '#' + name ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'));
      if (jump) document.querySelector('.tabs').parentElement.scrollIntoView({ block: 'start', behavior: 'instant' });
    };
    addEventListener('hashchange', () => show(true));
    show(!!location.hash);
  }

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('video[data-auto]').forEach(v => {
    if (still) { v.controls = true; return; }
    new IntersectionObserver(([e]) => { e.isIntersecting ? v.play().catch(() => { v.controls = true; }) : v.pause(); }).observe(v);
  });
}
