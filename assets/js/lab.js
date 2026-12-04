(function () {
  const $ = (s) => document.querySelector(s);
  const prev = $('#lab-prev');
  if (!prev) return;
  function atualizar() {
    const nome = $('#lab-nome').value.trim() || 'Sua Marca';
    const seg = $('#lab-seg').value.trim() || 'seu segmento';
    const dir = document.querySelector('input[name="dir"]:checked').value;
    prev.dataset.dir = dir;
    prev.querySelectorAll('.lab-n').forEach((el) => { el.textContent = nome; });
    prev.querySelectorAll('.lab-s').forEach((el) => { el.textContent = seg; });
    prev.querySelectorAll('.lab-i').forEach((el) => { el.textContent = nome.charAt(0).toUpperCase(); });
    prev.classList.remove('lab-pulse'); void prev.offsetWidth; prev.classList.add('lab-pulse');
  }
  document.querySelectorAll('#lab-nome, #lab-seg, input[name="dir"]').forEach((el) => el.addEventListener('input', atualizar));
  $('#lab-send').addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    const dir = document.querySelector('input[name="dir"]:checked').value;
    const msg = `Olá! Sou ${d.get('quem')}. Testei o Geez Lab: empresa "${$('#lab-nome').value.trim()}", segmento ${$('#lab-seg').value.trim() || 'não informado'}, direção ${dir}. Objetivo: ${d.get('objetivo')}. Quero transformar minha empresa. (origem: geez-lab)`;
    window.open('https://wa.me/5511947026961?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
  atualizar();
})();
