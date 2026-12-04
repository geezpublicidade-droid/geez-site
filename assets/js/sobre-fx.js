(function () {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Manifesto: palavras acendem conforme a rolagem
  const mani = document.querySelector('.mani');
  const palavras = mani ? [...mani.querySelectorAll('.mani-w')] : [];
  function acenderManifesto() {
    const r = mani.getBoundingClientRect();
    const total = mani.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / Math.max(total, 1)));
    const n = Math.round(p * palavras.length * 1.08);
    palavras.forEach((w, i) => w.classList.toggle('on', i < n));
  }

  // Linha do tempo desenhada pela rolagem
  const tl = document.querySelector('.timeline');
  function desenharLinha() {
    const r = tl.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
    tl.style.setProperty('--tl', p.toFixed(3));
  }

  function aoRolar() {
    if (mani) acenderManifesto();
    if (tl) desenharLinha();
  }
  if (calmo) { palavras.forEach((w) => w.classList.add('on')); if (tl) tl.style.setProperty('--tl', '1'); }
  else { addEventListener('scroll', aoRolar, { passive: true }); aoRolar(); }

  // Números contando
  const nums = document.querySelectorAll('.ab-stat__num');
  const io = new IntersectionObserver((entradas) => entradas.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const alvo = parseInt(e.target.textContent, 10);
    const sufixo = e.target.textContent.replace(/[0-9]/g, '');
    if (calmo || !alvo) return;
    const inicio = performance.now();
    const passo = (t) => {
      const k = Math.min(1, (t - inicio) / 1400);
      e.target.textContent = Math.round(alvo * (1 - Math.pow(1 - k, 3))) + sufixo;
      if (k < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }), { threshold: 0.6 });
  nums.forEach((n) => io.observe(n));
})();
