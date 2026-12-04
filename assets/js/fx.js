(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const bar = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'fx-bar' }));
  addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  }, { passive: true });

  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('fx-in');
    io.unobserve(e.target);
  }), { threshold: 0.12 });
  document.querySelectorAll('.pl-card:not(.nf-card), .nf-row, .cs, .pl h2, .pl details').forEach((el, i) => {
    el.classList.add('fx');
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    io.observe(el);
  });

  document.querySelectorAll('.pl-card:not(.nf-card), .cs img, .cs video').forEach((el) => {
    el.addEventListener('pointermove', (ev) => {
      const r = el.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5;
      const y = (ev.clientY - r.top) / r.height - 0.5;
      el.style.transitionDelay = '0ms';
      el.style.transform = `perspective(800px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  const heroi = document.querySelector('.pl-hero');
  if (heroi) heroi.addEventListener('pointermove', (ev) => {
    const x = (ev.clientX / innerWidth - 0.5) * -4;
    const y = (ev.clientY / innerHeight - 0.5) * -4;
    heroi.style.backgroundPosition = `${70 + x}% ${50 + y}%`;
  });
})();
