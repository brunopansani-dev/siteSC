/* =====================================================================
   FUNCIONAMENTO DO SITE — normalmente você não precisa mexer aqui.
   Para mudar textos, preços e horários, edite conteudo.js.
   ===================================================================== */

(function () {
  'use strict';

  const $  = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const esc = (txt) => String(txt ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- ÍCONES ---------------- */
  const traco = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const cheio = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" class="cheio">${d}</svg>`;
  const ICONES = {
    coracao:    traco('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 1 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z"/><path d="M3 12h4l2-3 3 6 2-3h4"/>'),
    pessoa:     traco('<circle cx="12" cy="7" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>'),
    calendario: traco('<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/>'),
    halter:     traco('<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>'),
    monitor:    traco('<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M10 7.5l4 2.5-4 2.5z"/>'),
    estrela:    traco('<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>'),
    alvo:       traco('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
    raio:       traco('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
    fogo:       traco('<path d="M12 22c4 0 7-2.7 7-7 0-4-3-6-4-9-1 2-2 3-3.5 3.5C11 6 10 4 10 2 6 5 5 9.5 5 15c0 4.3 3 7 7 7z"/>'),
    relogio:    traco('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    telefone:   traco('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'),
    email:      traco('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>'),
    check:      traco('<path d="M20 6L9 17l-5-5"/>'),
    mais:       traco('<path d="M12 5v14M5 12h14"/>'),
    instagram:  traco('<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r=".6" fill="currentColor"/>'),
    facebook:   cheio('<path d="M14 8.5V6.8c0-.8.5-1 1-1h2.3V2.1L14.2 2C10.8 2 10 4.5 10 6.2v2.3H7.5v3.9H10V22h4v-9.6h3l.5-3.9z"/>'),
    whats:      cheio('<path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.2-.2.3-.8 1-.9 1.2-.2.2-.4.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5v-.5c-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.5.8.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 21.8a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.9 9.9 0 1 1 12 21.8zM20.5 3.5A11.8 11.8 0 0 0 .2 11.9c0 2.1.5 4.1 1.6 5.9L.1 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.4C18.6 23.8 24 18.5 24 11.9c0-3.2-1.2-6.2-3.5-8.4z"/>'),
  };
  const icone = (nome) => ICONES[nome] || ICONES.estrela;

  /* ---------------- LINKS DE CONTATO ---------------- */
  const S = SITE;
  const linkWhats = (msg) => `https://wa.me/${S.whatsapp}${msg ? '?text=' + encodeURIComponent(msg) : ''}`;
  const enderecoCompleto = `${S.endereco.rua}, ${S.endereco.bairro}, ${S.endereco.cidade}, ${S.endereco.cep}`;
  const enderecoMapa = `${S.nome}, ${S.endereco.rua}, ${S.endereco.cidade}`;

  const extras = {
    enderecoCompleto: `${S.endereco.rua}<br>${S.endereco.bairro}<br>${S.endereco.cidade} · ${S.endereco.cep}`,
    enderecoCurto: `${S.endereco.rua} · ${S.endereco.cidade}`,
  };

  function ligarContatos() {
    $$('[data-icone]').forEach((el) => { el.innerHTML = icone(el.dataset.icone); });

    $$('[data-wa]').forEach((a) => { a.href = linkWhats(a.dataset.wa); });
    $$('[data-tel]').forEach((a) => { a.href = 'tel:+55' + S.telefone; });
    $$('[data-email]').forEach((a) => {
      const assunto = a.dataset.email;
      a.href = 'mailto:' + S.email + (assunto ? '?subject=' + encodeURIComponent(assunto) : '');
    });
    $$('[data-insta]').forEach((a) => {
      a.href = 'https://www.instagram.com/' + S.instagram;
      if (!a.children.length) a.textContent = '@' + S.instagram;
    });
    $$('[data-face]').forEach((a) => { a.href = S.facebook; });

    $$('[data-info]').forEach((el) => {
      const chave = el.dataset.info;
      if (extras[chave]) { el.innerHTML = extras[chave]; return; }
      const valor = chave.split('.').reduce((obj, k) => (obj ? obj[k] : undefined), S);
      if (valor !== undefined) el.textContent = valor;
    });

    $$('[data-ano]').forEach((el) => { el.textContent = new Date().getFullYear(); });

    $('#mapa').src = 'https://www.google.com/maps?q=' + encodeURIComponent(enderecoMapa) + '&output=embed';
    $('#comoChegar').href = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(enderecoMapa);
  }

  /* ---------------- HORÁRIOS E "ABERTO AGORA" ---------------- */
  const paraMinutos = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
  const hojeIndice = () => (new Date().getDay() + 6) % 7; // 0 = segunda ... 6 = domingo
  const curto = (dia) => dia.split('-')[0].toLowerCase();

  function situacao() {
    const agora = new Date();
    const min = agora.getHours() * 60 + agora.getMinutes();
    const i = hojeIndice();
    const hoje = S.horarios[i];

    if (!hoje.fechado && min >= paraMinutos(hoje.abre) && min < paraMinutos(hoje.fecha)) {
      return { aberto: true, texto: 'Aberto agora', detalhe: `até ${hoje.fecha}` };
    }
    for (let d = 0; d < 7; d++) {
      const dia = S.horarios[(i + d) % 7];
      if (dia.fechado) continue;
      if (d === 0 && min >= paraMinutos(dia.abre)) continue;
      const quando = d === 0 ? 'hoje' : d === 1 ? 'amanhã' : curto(dia.dia);
      return { aberto: false, texto: 'Fechado', detalhe: `abre ${quando} às ${dia.abre}` };
    }
    return { aberto: false, texto: 'Fechado', detalhe: '' };
  }

  function montarHorarios() {
    const i = hojeIndice();
    $('#listaHorarios').innerHTML = S.horarios.map((h, n) => `
      <li class="${n === i ? 'hoje' : ''}">
        <span>${esc(h.dia)}${n === i ? ' <em>hoje</em>' : ''}</span>
        <span>${h.fechado ? 'Fechado' : `${esc(h.abre)} – ${esc(h.fecha)}`}</span>
      </li>`).join('');

    const atualizar = () => {
      const s = situacao();
      const hoje = S.horarios[hojeIndice()];
      $$('[data-status]').forEach((el) => {
        el.hidden = false;
        el.className = 'status ' + (s.aberto ? 'aberto' : 'fechado');
        el.textContent = s.texto;
      });
      $$('[data-status-grande]').forEach((el) => {
        el.className = 'cartao-hoje-status ' + (s.aberto ? 'aberto' : 'fechado');
        el.innerHTML = `<span class="ponto"></span>${s.texto} <small>${esc(s.detalhe)}</small>`;
      });
      $$('[data-hoje]').forEach((el) => {
        el.textContent = hoje.fechado ? `${hoje.dia}: fechado` : `${hoje.dia}: ${hoje.abre} às ${hoje.fecha}`;
      });
    };
    atualizar();
    setInterval(atualizar, 60 * 1000);
  }

  /* ---------------- LISTAS ---------------- */
  function montarNumeros() {
    $('#numeros').innerHTML = S.numeros.map((n) => `
      <div class="cartao numero">
        <strong><span data-contar="${Number(n.valor)}">${Number(n.valor)}</span>${esc(n.sufixo)}</strong>
        <span>${esc(n.texto)}</span>
      </div>`).join('') + `
      <div class="cartao numero numero-google">
        <strong>${esc(S.google.nota)}<span class="estrela-pequena">★</span></strong>
        <span>nota no Google</span>
      </div>`;
  }

  function montarFaixa() {
    const itens = S.programas.map((p) => `<span>${esc(p.titulo)}</span><i>✦</i>`).join('');
    $('#faixa').innerHTML = `<div>${itens}</div><div>${itens}</div>`;
  }

  function montarProgramas() {
    $('#listaProgramas').innerHTML = S.programas.map((p) => `
      <article class="programa revelar ${p.destaque ? 'programa-destaque' : ''}">
        <span class="icone">${icone(p.icone)}</span>
        <h3>${esc(p.titulo)}</h3>
        <p>${esc(p.texto)}</p>
        <a class="link-seta" href="${linkWhats('Olá! Quero saber mais sobre o ' + p.titulo + '.')}" target="_blank" rel="noopener">Quero saber mais →</a>
      </article>`).join('');
  }

  function montarPlanos() {
    const base = S.planos[0].preco;
    $('#listaPlanos').innerHTML = S.planos.map((p) => {
      const economia = Math.round((1 - p.preco / base) * 100);
      return `
      <article class="plano revelar ${p.destaque ? 'plano-destaque' : ''}">
        ${p.destaque ? `<span class="plano-etiqueta">${esc(p.destaque)}</span>` : ''}
        <h3>${esc(p.nome)}</h3>
        <div class="preco"><small>R$</small>${esc(p.preco)}<span>/mês</span></div>
        <p class="cobranca">${esc(p.cobranca)}${economia > 0 ? ` · <b>economize ${economia}%</b>` : ''}</p>
        <ul>${p.itens.map((i) => `<li>${icone('check')}${esc(i)}</li>`).join('')}</ul>
        <a class="btn ${p.destaque ? 'btn-verde' : 'btn-contorno'}" href="${linkWhats('Olá! Quero assinar o plano ' + p.nome + '.')}" target="_blank" rel="noopener">Quero este plano</a>
      </article>`;
    }).join('');
  }

  function montarDepoimentos() {
    const lista = $('#listaDepoimentos');
    lista.innerHTML = S.depoimentos.map((d) => `
      <figure class="depoimento">
        <div class="estrelas" aria-label="5 estrelas">★★★★★</div>
        <blockquote>“${esc(d.texto)}”</blockquote>
        <figcaption>
          <span class="avatar">${esc(d.nome.charAt(0))}</span>
          <span><b>${esc(d.nome)}</b><small>${esc(d.detalhe)}</small></span>
        </figcaption>
      </figure>`).join('');

    const passo = () => (lista.firstElementChild ? lista.firstElementChild.offsetWidth + 20 : 300);
    $('#depAnterior').addEventListener('click', () => lista.scrollBy({ left: -passo(), behavior: 'smooth' }));
    $('#depProximo').addEventListener('click', () => lista.scrollBy({ left: passo(), behavior: 'smooth' }));
  }

  function montarPerguntas() {
    $('#listaPerguntas').innerHTML = S.perguntas.map((p, n) => `
      <details ${n === 0 ? 'open' : ''}>
        <summary>${esc(p.pergunta)}<span class="icone">${icone('mais')}</span></summary>
        <p>${esc(p.resposta)}</p>
      </details>`).join('');
  }

  /* ---------------- FORMULÁRIO → WHATSAPP ---------------- */
  function ligarFormulario() {
    const form = $('#formulario');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = form.nome.value.trim();
      const erro = $('#formErro');
      if (!nome) { erro.hidden = false; form.nome.focus(); return; }
      erro.hidden = true;
      const msg = form.mensagem.value.trim();
      const texto = `Olá! Meu nome é ${nome}.\nObjetivo: ${form.objetivo.value}.` + (msg ? `\n${msg}` : '');
      window.open(linkWhats(texto), '_blank', 'noopener');
    });
  }

  /* ---------------- MENU, TOPO E ANIMAÇÕES ---------------- */
  function ligarMenu() {
    const btn = $('#menuBtn');
    const menu = $('#menu');
    const fechar = () => { document.body.classList.remove('menu-aberto'); btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', () => {
      const aberto = document.body.classList.toggle('menu-aberto');
      btn.setAttribute('aria-expanded', String(aberto));
    });
    $$('a', menu).forEach((a) => a.addEventListener('click', fechar));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fechar(); });

    const topo = $('#topo');
    const aoRolar = () => topo.classList.toggle('rolado', window.scrollY > 20);
    window.addEventListener('scroll', aoRolar, { passive: true });
    aoRolar();

    // destaca no menu a seção que está na tela
    const links = $$('.menu a[href^="#"]');
    const vigia = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => vigia.observe(s));
  }

  function ligarAnimacoes() {
    const itens = $$('.revelar');
    if (semMovimento || !('IntersectionObserver' in window)) { itens.forEach((el) => el.classList.add('visivel')); }
    else {
      const vigia = new IntersectionObserver((entradas) => {
        entradas.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add('visivel'); vigia.unobserve(en.target); }
        });
      }, { threshold: 0.12 });
      itens.forEach((el) => vigia.observe(el));
    }

    // contadores dos números
    $$('[data-contar]').forEach((el) => {
      const alvo = Number(el.dataset.contar);
      if (semMovimento || alvo < 2) return;
      el.textContent = '0';
      const inicio = performance.now() + 300;
      const passo = (t) => {
        const p = Math.min(Math.max((t - inicio) / 1400, 0), 1);
        el.textContent = Math.round(alvo * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    });
  }

  /* ---------------- INICIAR ---------------- */
  montarNumeros();
  montarFaixa();
  montarProgramas();
  montarPlanos();
  montarDepoimentos();
  montarPerguntas();
  montarHorarios();
  ligarContatos();
  ligarFormulario();
  ligarMenu();
  ligarAnimacoes();
})();
