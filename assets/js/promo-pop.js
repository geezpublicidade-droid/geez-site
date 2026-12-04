(function () {
  const CHAVE = 'geezPromoVisto';
  if (sessionStorage.getItem(CHAVE) || /raio-x|lab/.test(location.pathname)) return;
  const WA = 'https://wa.me/5511947026961?text=' + encodeURIComponent('Oi! Vi a promo de lançamento no site e quero garantir minha vaga.');
  const pop = document.createElement('div');
  pop.className = 'pp';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-modal', 'true');
  pop.setAttribute('aria-labelledby', 'pp-t');
  pop.innerHTML = `
    <div class="pp-box">
      <button type="button" class="pp-x" aria-label="Fechar">×</button>
      <div class="pp-cena" aria-hidden="true">
        <video src="assets/video/promo-chiclete.mp4" poster="assets/img/promo-chiclete.webp" muted playsinline preload="auto"></video>
        <b class="pp-pop">POP!</b>
      </div>
      <div class="pp-txt">
        <small>Promoção de lançamento · 10 vagas</small>
        <h2 id="pp-t">Estourou<br><i>o preço.</i></h2>
        <ul><li><s>R$ 397</s> <b>Logo R$ 197</b></li><li><s>R$ 497</s> <b>Landing page R$ 297</b></li><li><s>R$ 949</s> <b>Combo R$ 597</b></li></ul>
        <a class="pl-btn pp-cta" href="${WA}" target="_blank" rel="noopener">Quero minha vaga</a>
        <button type="button" class="pp-nao">Agora não</button>
      </div>
    </div>`;
  let anterior = null;
  function fechar() {
    pop.classList.remove('on');
    removeEventListener('keydown', teclas);
    setTimeout(() => pop.remove(), 400);
    if (anterior) anterior.focus();
  }
  function teclas(e) {
    if (e.key === 'Escape') fechar();
    if (e.key !== 'Tab') return;
    const f = [...pop.querySelectorAll('a,button')];
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
  function abrir() {
    if (pop.isConnected) return;
    sessionStorage.setItem(CHAVE, '1');
    anterior = document.activeElement;
    document.body.append(pop);
    requestAnimationFrame(() => pop.classList.add('on'));
    pop.querySelector('.pp-cta').focus({ preventScroll: true });
    tocarVideo();
    addEventListener('keydown', teclas);
  }
  function tocarVideo() {
    const v = pop.querySelector('video');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { pop.classList.add('estourou'); return; }
    v.addEventListener('timeupdate', () => { if (v.currentTime > 2.3) pop.classList.add('estourou'); });
    v.addEventListener('ended', () => pop.classList.add('estourou'));
    v.play().catch(() => pop.classList.add('estourou'));
  }
  pop.addEventListener('click', (e) => { if (e.target === pop || e.target.closest('.pp-x,.pp-nao')) fechar(); });
  const timer = setTimeout(abrir, 7000);
  document.addEventListener('mouseout', (e) => { if (!e.relatedTarget && e.clientY < 8) { clearTimeout(timer); abrir(); } });
})();
