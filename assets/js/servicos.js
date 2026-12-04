(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  function grupo(nome, aoEscolher) {
    $$(`[data-grupo="${nome}"] button`).forEach((b) => b.addEventListener('click', () => {
      $$(`[data-grupo="${nome}"] button`).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      aoEscolher(b.dataset.v, b);
    }));
  }

  // Branding: paleta e estilo
  const board = $('#sv-brand');
  if (board) {
    grupo('paleta', (v) => { board.dataset.paleta = v; });
    grupo('estilo', (v) => { board.dataset.estilo = v; });
    $('#sv-brand-nome').addEventListener('input', (e) => {
      const nome = e.target.value.trim() || 'Sua Marca';
      $$('.sv-bn', board).forEach((el) => { el.textContent = nome; });
      $$('.sv-bi', board).forEach((el) => { el.textContent = nome.charAt(0).toUpperCase(); });
    });
  }

  // Web: aparelho e case
  const tela = $('#sv-device');
  if (tela) {
    grupo('aparelho', (v) => { tela.dataset.aparelho = v; });
    grupo('site', (v, b) => { $('img', tela).src = `assets/img/cases/${v}.webp`; $('img', tela).alt = `Site ${b.textContent}, feito pela Geez`; $('#sv-site-link').href = b.dataset.link; });
  }

  // Marketing: post por objetivo
  const POSTS = {
    promo: ['Só esta semana', '20% off para quem chamar no WhatsApp', 'Chamar agora'],
    novidade: ['Chegou!', 'Conheça a novidade que seus clientes pediam', 'Quero conhecer'],
    bastidor: ['Por trás de cada entrega', 'Gente de verdade fazendo o seu pedido', 'Ver mais'],
  };
  const post = $('#sv-post');
  if (post) {
    grupo('objetivo', (v) => {
      const [t, d, c] = POSTS[v];
      post.dataset.obj = v;
      $('.sv-pt', post).textContent = t; $('.sv-pd', post).textContent = d; $('.sv-pc', post).textContent = c;
      post.classList.remove('sv-troca'); void post.offsetWidth; post.classList.add('sv-troca');
    });
    post.addEventListener('dblclick', () => { post.classList.remove('sv-curtiu'); void post.offsetWidth; post.classList.add('sv-curtiu'); });
  }

  // Gráfica: cartão 3D que vira e acabamento
  const cartao = $('#sv-card');
  if (cartao) {
    const virar = () => cartao.classList.toggle('virado');
    cartao.addEventListener('click', virar);
    cartao.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); virar(); } });
    grupo('acabamento', (v) => { cartao.dataset.acab = v; });
    if (matchMedia('(pointer: fine)').matches) {
      cartao.parentElement.addEventListener('pointermove', (e) => {
        const r = cartao.parentElement.getBoundingClientRect();
        cartao.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -18}deg`);
        cartao.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 24}deg`);
      });
    }
  }

  // Audiovisual: vídeos tocam ao passar o mouse ou tocar
  $$('.sv-reel video').forEach((v) => {
    const tocar = () => { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); };
    const parar = () => v.pause();
    v.parentElement.addEventListener('pointerenter', tocar);
    v.parentElement.addEventListener('pointerleave', parar);
    v.parentElement.addEventListener('click', () => (v.paused ? tocar() : parar()));
  });
})();
