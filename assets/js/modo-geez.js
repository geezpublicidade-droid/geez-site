(function () {
  const KEY = 'modoGeez';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'mg-btn';
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/></svg><span>Modo Geez</span>';
  function definir(ligado) {
    document.documentElement.classList.toggle('modo-geez', ligado);
    btn.setAttribute('aria-pressed', String(ligado));
    try { localStorage.setItem(KEY, ligado ? '1' : '0'); } catch (e) { /* navegação privada */ }
  }
  btn.addEventListener('click', () => definir(btn.getAttribute('aria-pressed') !== 'true'));
  document.body.appendChild(btn);
  let salvo = false;
  try { salvo = localStorage.getItem(KEY) === '1'; } catch (e) { salvo = false; }
  definir(salvo);
  if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const brilho = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'mg-glow' }));
  addEventListener('pointermove', (e) => { brilho.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; }, { passive: true });
})();
