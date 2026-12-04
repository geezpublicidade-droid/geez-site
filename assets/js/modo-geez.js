(function () {
  const KEY = 'modoGeez';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'mg-btn';
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/></svg><span>Modo Geez</span>';
  const raiz = document.documentElement;
  document.body.append(Object.assign(document.createElement('div'), { className: 'mg-fx' }), Object.assign(document.createElement('div'), { className: 'mg-flash' }), Object.assign(document.createElement('div'), { className: 'mg-borda' }));
  function tranco() {
    raiz.classList.remove('mg-entrando'); void raiz.offsetWidth; raiz.classList.add('mg-entrando');
    setTimeout(() => raiz.classList.remove('mg-entrando'), 950);
  }
  function definir(ligado, comEfeito) {
    if (ligado && comEfeito) tranco();
    raiz.classList.toggle('modo-geez', ligado);
    btn.setAttribute('aria-pressed', String(ligado));
    try { localStorage.setItem(KEY, ligado ? '1' : '0'); } catch (e) { /* navegação privada */ }
  }
  btn.addEventListener('click', () => definir(btn.getAttribute('aria-pressed') !== 'true', true));
  document.body.appendChild(btn);
  let salvo = false;
  try { salvo = localStorage.getItem(KEY) === '1'; } catch (e) { salvo = false; }
  definir(salvo);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let ultimoY = scrollY, ultimoT = performance.now(), vel = 0, rodando = false;
  function decair() {
    vel *= 0.9;
    raiz.style.setProperty('--mg-v', vel.toFixed(2));
    if (vel > 0.05) requestAnimationFrame(decair); else { rodando = false; raiz.style.setProperty('--mg-v', '0'); }
  }
  addEventListener('scroll', () => {
    if (!raiz.classList.contains('modo-geez')) return;
    const agora = performance.now();
    const v = Math.abs(scrollY - ultimoY) / Math.max(agora - ultimoT, 1);
    ultimoY = scrollY; ultimoT = agora;
    vel = Math.min(8, Math.max(vel, v * 4));
    if (!rodando) { rodando = true; requestAnimationFrame(decair); }
  }, { passive: true });
  if (!matchMedia('(pointer: fine)').matches) return;
  const brilho = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'mg-glow' }));
  addEventListener('pointermove', (e) => { brilho.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; }, { passive: true });
})();
