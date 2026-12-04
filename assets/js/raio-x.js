(function () {
  const AREAS = {
    google: { nome: 'Google', servico: 'Perfil no Google + SEO local', preco: 'a partir de R$ 290' },
    insta: { nome: 'Instagram', servico: 'Plano de redes sociais', preco: 'a partir de R$ 597/mês' },
    site: { nome: 'Site', servico: 'Landing page ou site', preco: 'a partir de R$ 497' },
    marca: { nome: 'Marca', servico: 'Logo e identidade visual', preco: 'a partir de R$ 397' },
    vendas: { nome: 'Vendas', servico: 'Tráfego pago com acompanhamento', preco: 'R$ 497/mês' },
  };
  const PERGUNTAS = [
    ['google', 'Quando alguém procura seu serviço na cidade, sua empresa aparece no Google Maps?'],
    ['google', 'Sua empresa tem mais de 10 avaliações no Google?'],
    ['insta', 'Você posta no Instagram pelo menos 2 vezes por semana?'],
    ['insta', 'Seus posts têm a mesma cara (cores, fontes e estilo)?'],
    ['site', 'Sua empresa tem site próprio que abre bem no celular?'],
    ['site', 'No seu site ou perfil, o botão de WhatsApp é fácil de achar?'],
    ['marca', 'Você tem logo profissional, com arquivo em vetor?'],
    ['marca', 'Cartão, fachada e redes seguem a mesma identidade?'],
    ['vendas', 'Você faz anúncios pagos e acompanha os resultados?'],
    ['vendas', 'Você sabe de onde vêm os seus clientes?'],
  ];
  const OPCOES = [['Sim', 2], ['Mais ou menos', 1], ['Não', 0]];
  const box = document.getElementById('rx');
  const respostas = [];

  function mostrarPergunta(i) {
    const [, texto] = PERGUNTAS[i];
    const pct = Math.round((i / PERGUNTAS.length) * 100);
    box.innerHTML = `<div class="rx-bar"><i style="width:${pct}%"></i></div>
      <small>Pergunta ${i + 1} de ${PERGUNTAS.length}</small>
      <h2 class="rx-q">${texto}</h2>
      <div class="rx-ops">${OPCOES.map(([t, v]) => `<button type="button" data-v="${v}">${t}</button>`).join('')}</div>
      ${i > 0 ? '<button type="button" class="rx-voltar">← Voltar</button>' : ''}`;
    box.classList.remove('rx-entra'); void box.offsetWidth; box.classList.add('rx-entra');
    box.querySelectorAll('[data-v]').forEach((b) => b.addEventListener('click', () => responder(i, Number(b.dataset.v))));
    const voltar = box.querySelector('.rx-voltar');
    if (voltar) voltar.addEventListener('click', () => { respostas.pop(); mostrarPergunta(i - 1); });
  }

  function responder(i, valor) {
    respostas[i] = valor;
    if (i + 1 < PERGUNTAS.length) mostrarPergunta(i + 1);
    else mostrarResultado();
  }

  function notasPorArea() {
    const soma = {};
    PERGUNTAS.forEach(([area], i) => { soma[area] = (soma[area] || 0) + respostas[i]; });
    return Object.keys(AREAS).map((a) => ({ area: a, nota: Math.round((soma[a] / 4) * 100) }));
  }

  function veredito(total) {
    if (total < 40) return 'Sua empresa está quase invisível. A boa notícia: dá para virar o jogo rápido.';
    if (total < 70) return 'Tem base, mas está perdendo cliente para quem aparece mais.';
    return 'Sua presença é boa. Agora é escalar e vender mais.';
  }

  function mostrarResultado() {
    const areas = notasPorArea();
    const total = Math.round(areas.reduce((s, a) => s + a.nota, 0) / areas.length);
    const fracas = [...areas].sort((a, b) => a.nota - b.nota).slice(0, 3);
    box.innerHTML = `<div class="rx-res">
      <div class="rx-ring" style="--p:${total}"><b>0</b><span>de 100</span></div>
      <div><h2>Sua nota: ${total}</h2><p>${veredito(total)}</p></div></div>
      <div class="rx-areas">${areas.map((a) => `<div><span>${AREAS[a.area].nome}</span><div class="rx-bar"><i data-w="${a.nota}"></i></div><b>${a.nota}%</b></div>`).join('')}</div>
      <h3>Por onde começar</h3>
      <div class="rx-recs">${fracas.map((a) => `<div><b>${AREAS[a.area].nome}</b><span>${AREAS[a.area].servico}</span><strong>${AREAS[a.area].preco}</strong></div>`).join('')}</div>
      <form class="rx-form"><label>Seu nome<input name="nome" required autocomplete="name"></label><label>Nome da empresa<input name="empresa" required autocomplete="organization"></label><label>@Instagram ou site (opcional)<input name="perfil"></label>
      <button class="pl-btn" type="submit">Receber meu Raio-X completo no WhatsApp</button></form>
      <button type="button" class="rx-voltar">Refazer</button>`;
    animarResultado(total);
    box.querySelector('.rx-form').addEventListener('submit', (e) => enviar(e, total, areas));
    box.querySelector('.rx-voltar').addEventListener('click', () => { respostas.length = 0; mostrarPergunta(0); });
  }

  function animarResultado(total) {
    const num = box.querySelector('.rx-ring b');
    let n = 0;
    const passo = () => { n = Math.min(total, n + 2); num.textContent = n; if (n < total) requestAnimationFrame(passo); };
    requestAnimationFrame(passo);
    setTimeout(() => box.querySelectorAll('[data-w]').forEach((i) => { i.style.width = i.dataset.w + '%'; }), 100);
  }

  function enviar(e, total, areas) {
    e.preventDefault();
    const d = new FormData(e.target);
    const linhas = areas.map((a) => `${AREAS[a.area].nome}: ${a.nota}%`).join(', ');
    const perfil = d.get('perfil') ? ` (${d.get('perfil')})` : '';
    const msg = `Olá! Sou ${d.get('nome')}, da ${d.get('empresa')}${perfil}. Fiz o Raio-X no site: nota ${total}. ${linhas}. Quero o Raio-X completo. (origem: ${new URLSearchParams(location.search).get('origem') || 'site'})`;
    window.open('https://wa.me/5511947026961?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  }

  if (box) mostrarPergunta(0);
})();
