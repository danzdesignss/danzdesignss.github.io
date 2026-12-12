(() => {
  const nav = document.querySelector('.nav');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero: video shrinks into a framed card as you scroll, revealing the marquee behind it.
  const hero = document.querySelector('.hero');
  const media = hero && hero.querySelector('.hero__media');
  const title = hero && hero.querySelector('.hero__title');
  const marquee = hero && hero.querySelector('.hero__marquee');

  const onScroll = () => {
    const y = window.scrollY;
    if (nav) nav.classList.toggle('scrolled', y > 40 && (!hero || y > hero.offsetHeight - innerHeight));
    if (nav && hero && reduce) nav.classList.remove('ink');
    if (!hero || reduce) return;
    const span = hero.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, (y - hero.offsetTop) / (span * 0.7)));
    const e = 1 - Math.pow(1 - p, 3);
    const v = (e * 15).toFixed(2), h = (e * (innerWidth < 600 ? 8 : 15)).toFixed(2);
    media.style.inset = `${v}% ${h}% ${v}% ${h}%`;
    if (nav) nav.classList.toggle('ink', p > 0.04 && y < hero.offsetTop + span);
    title.style.transform = `scale(${1 - e * 0.55})`;
    marquee.style.opacity = p > 0.04 ? 1 : 0;
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  // Fade-up reveal
  const io = 'IntersectionObserver' in window && new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach((el) => io ? io.observe(el) : el.classList.add('in'));

  // Pause off-screen videos to save battery/data
  const vio = 'IntersectionObserver' in window && new IntersectionObserver((entries) => {
    entries.forEach((en) => { const v = en.target; if (en.isIntersecting) { v.play().catch(() => {}); } else { v.pause(); } });
  });
  document.querySelectorAll('video[autoplay]').forEach((v) => vio && vio.observe(v));
})();
