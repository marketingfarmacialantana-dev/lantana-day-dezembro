/* Lantana Day · interações e movimento
   Sem dependências. Respeita "reduzir movimento" do sistema. */
(() => {
  'use strict';

  const CFG = window.LANTANA_DAY || {};
  const P = CFG.produtos || {};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const brl = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  /* ---------- Links comerciais ---------- */
  const wa = (msg) => `https://api.whatsapp.com/send?phone=${CFG.whatsapp}&text=${encodeURIComponent(msg)}`;
  const hrefProduto = (id) => (P[id] && (P[id].link || wa(P[id].mensagem))) || wa(CFG.mensagemGeral);
  const externo = (a) => { a.target = '_blank'; a.rel = 'noopener noreferrer'; };

  if (CFG.whatsapp) {
    document.querySelectorAll('[data-wa="geral"]').forEach((a) => { a.href = wa(CFG.mensagemGeral); externo(a); });
    document.querySelectorAll('a[data-produto]').forEach((a) => { a.href = hrefProduto(a.dataset.produto); externo(a); });
  }
  document.querySelectorAll('[data-link]').forEach((a) => { if (CFG[a.dataset.link]) a.href = CFG[a.dataset.link]; });

  /* ---------- Frete: valor mínimo MG configurável ---------- */
  const cond = document.getElementById('frete-mg-cond');
  if (cond) {
    const v = typeof CFG.freteMinimoMG === 'number' && CFG.freteMinimoMG > 0 ? brl(CFG.freteMinimoMG) : '00,00';
    cond.innerHTML = `em compras acima de <b>R$&nbsp;${v}</b>.`;
  }

  /* ---------- Preço "por": vem do config; vazio = R$ 00,00 ---------- */
  function porTxt(p) { return typeof p.precoPor === 'number' && p.precoPor > 0 ? brl(p.precoPor) : '00,00'; }
  document.querySelectorAll('.price[data-por]').forEach((el) => {
    const p = P[el.dataset.por]; if (!p) return;
    const [int, cents] = porTxt(p).split(',');
    el.querySelector('.price__int').textContent = int;
    el.querySelector('.price__cents').textContent = ',' + cents;
    el.setAttribute('aria-label', `de R$ ${brl(p.precoDe)} por R$ ${int},${cents}`);
  });
  document.querySelectorAll('[data-por-txt]').forEach((el) => {
    const p = P[el.dataset.porTxt]; if (p) el.textContent = `R$ ${porTxt(p)}`;
  });

  /* ---------- Cronômetro: começa em → termina em → encerrado ----------
     Conta até o início (antes de 15/12 8h) e depois até o fim (20h).
     Usa o relógio de quem está vendo, comparado ao horário de Brasília do config. */
  const timers = document.querySelectorAll('[data-timer]');
  const compacto = document.querySelector('[data-timer-compact]');
  const ini = CFG.promo && Date.parse(CFG.promo.inicio);
  const fim = CFG.promo && Date.parse(CFG.promo.fim);
  if ((timers.length || compacto) && ini && fim) {
    const dois = (n) => String(n).padStart(2, '0');
    const ROTULO = { antes: 'Começa em', agora: 'Acontecendo agora · termina em', fim: 'O Lantana Day de 15/12 foi encerrado' };
    const SR = {
      antes: 'Promoção somente em 15 de dezembro, das 8h às 20h. Ainda não começou.',
      agora: 'Promoção acontecendo agora, até as 20h de 15 de dezembro.',
      fim: 'Promoção encerrada.'
    };
    let ultimoEstado = '';
    const tick = () => {
      const agora = Date.now();
      const estado = agora < ini ? 'antes' : agora < fim ? 'agora' : 'fim';
      const falta = estado === 'antes' ? ini - agora : estado === 'agora' ? fim - agora : 0;
      const s = Math.floor(falta / 1000);
      const v = { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
      timers.forEach((t) => {
        t.dataset.estado = estado;
        t.classList.toggle('sem-dias', v.d === 0);
        t.querySelectorAll('[data-t]').forEach((b) => { b.textContent = dois(v[b.dataset.t]); });
        if (estado !== ultimoEstado) {
          t.querySelector('[data-timer-label]').textContent = ROTULO[estado];
          const sr = t.querySelector('[data-timer-sr]'); if (sr) sr.textContent = SR[estado];
        }
      });
      if (compacto) {
        compacto.dataset.estado = estado;
        compacto.textContent = estado === 'fim' ? ROTULO.fim
          : `${estado === 'antes' ? 'Começa em' : 'Termina em'} ${v.d ? v.d + 'd ' : ''}${dois(v.h)}:${dois(v.m)}:${dois(v.s)}`;
      }
      ultimoEstado = estado;
      return estado;
    };
    if (tick() !== 'fim') { const iv = setInterval(() => { if (tick() === 'fim') clearInterval(iv); }, 1000); }
  }

  /* ---------- Topo ---------- */
  const topbar = document.getElementById('topbar');
  const onScroll = () => topbar.classList.toggle('is-scrolled', scrollY > 24);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Entrada do hero ---------- */
  requestAnimationFrame(() => document.documentElement.classList.add('is-ready'));

  /* ---------- Revelação ao rolar ---------- */
  const reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Barra fixa (celular) e botão flutuante (computador) ----------
     Aparecem depois do topo e somem no fechamento, que já tem os botões. */
  const dock = document.getElementById('dock');
  const flutuante = document.querySelector('.wa-float');
  const hero = document.querySelector('.hero');
  const close = document.querySelector('.close');
  if (dock && 'IntersectionObserver' in window) {
    const st = { hero: true, close: false };
    const dio = new IntersectionObserver((entries) => {
      entries.forEach((e) => { st[e.target === hero ? 'hero' : 'close'] = e.isIntersecting; });
      const on = !st.hero && !st.close;
      dock.classList.toggle('is-on', on);
      if (flutuante) flutuante.classList.toggle('is-on', on);
    }, { threshold: 0.02 });
    dio.observe(hero);
    dio.observe(close);
  }

  /* ---------- A cascata (hero) ----------
     Cada produto ocupa uma "vaga" num caminho diagonal. A cada passo, todos
     descem uma vaga; quem sai por baixo volta invisível por cima.
     Vagas: x/y em fração do palco, s = escala, r = rotação, o = opacidade. */
  const cascade = document.getElementById('cascade');
  const items = cascade ? [...cascade.querySelectorAll('.cascade__item')] : [];
  const SLOTS = {
    desktop: [
      { x: .78, y: -.28, s: .70, r: 22, o: 0 },
      { x: .66, y: .19, s: .74, r: 14, o: 1 },
      { x: .30, y: .25, s: .80, r: -12, o: 1 },
      { x: .72, y: .44, s: .90, r: 9, o: 1 },
      { x: .32, y: .56, s: 1.0, r: -7, o: 1 },
      { x: .70, y: .74, s: 1.08, r: 11, o: 1 },
      { x: .30, y: .90, s: 1.16, r: -9, o: 1 },
      { x: .68, y: 1.08, s: 1.22, r: 6, o: 1 },
      { x: .44, y: 1.42, s: 1.28, r: -8, o: 0 }
    ],
    mobile: [
      { x: 1.20, y: .02, s: .70, r: 20, o: 0 },
      { x: .86, y: .12, s: .76, r: 14, o: 1 },
      { x: .55, y: .22, s: .82, r: -10, o: 1 },
      { x: .20, y: .36, s: .90, r: 9, o: 1 },
      { x: .72, y: .50, s: .98, r: -8, o: 1 },
      { x: .38, y: .66, s: 1.04, r: 10, o: 1 },
      { x: .82, y: .84, s: 1.10, r: -6, o: 1 },
      { x: .18, y: .96, s: 1.16, r: 8, o: 1 },
      { x: -.25, y: 1.20, s: 1.2, r: -10, o: 0 }
    ]
  };
  const wide = matchMedia('(min-width: 960px)');
  let pos = items.map((_, i) => i);      // vaga atual de cada produto
  let W = 0, H = 0, base = 0;

  function medir() {
    if (!cascade) return;
    W = cascade.clientWidth;
    H = cascade.clientHeight;
    base = H * (wide.matches ? 0.27 : 0.31);
  }
  function colocar(el, slotIndex, instant) {
    const slots = wide.matches ? SLOTS.desktop : SLOTS.mobile;
    const s = slots[slotIndex];
    const k = parseFloat(el.dataset.k || '1');
    const h = base * s.s * k;
    el.style.transition = instant ? 'none' : '';
    el.style.height = `${h.toFixed(1)}px`;
    el.style.transform = `translate(${(s.x * W).toFixed(1)}px, ${(s.y * H).toFixed(1)}px) translate(-50%, -50%) rotate(${s.r}deg)`;
    el.style.opacity = s.o;
    el.style.zIndex = 10 + slotIndex;
    el.classList.toggle('is-off', s.o === 0);
  }
  function desenhar(instant) { items.forEach((el, i) => colocar(el, pos[i], instant)); }

  let timer = 0, paused = false;
  function passo() {
    const n = items.length;
    pos = pos.map((p) => (p + 1) % n);
    items.forEach((el, i) => {
      if (pos[i] === 0) {                       // saiu por baixo → volta por cima sem animar
        colocar(el, 0, true);
        el.getBoundingClientRect();             // força o "salto" antes da próxima transição
      } else colocar(el, pos[i], false);
    });
  }
  function iniciar() {
    if (timer || reduce.matches || !items.length) return;
    timer = setInterval(() => { if (!paused && !document.hidden) passo(); }, 2600);
  }
  function parar() { clearInterval(timer); timer = 0; }

  if (cascade) {
    medir();
    desenhar(true);
    // Entrada: cada produto "cai" na sua vaga em sequência
    if (!reduce.matches) {
      items.forEach((el, i) => {
        el.style.setProperty('--d', `${0.25 + i * 0.09}s`);
      });
      cascade.classList.add('is-entering');
      setTimeout(() => cascade.classList.remove('is-entering'), 2200);
    }
    iniciar();
    cascade.addEventListener('pointerenter', () => { paused = true; });
    cascade.addEventListener('pointerleave', () => { paused = false; });
    // Pausa quando o hero sai da tela (economiza bateria)
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => (e.isIntersecting ? iniciar() : parar())).observe(cascade);
    }
    let rt;
    addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { medir(); desenhar(true); }, 120); });
    reduce.addEventListener?.('change', () => (reduce.matches ? parar() : iniciar()));
  }

  /* ---------- Profundidade com o cursor (desktop) ---------- */
  if (fine.matches && !reduce.matches && cascade) {
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const floats = [...cascade.querySelectorAll('.cascade__float')];
    const tick = () => {
      cx += (tx - cx) * 0.07; cy += (ty - cy) * 0.07;
      floats.forEach((f, i) => {
        const d = 0.4 + (i % 4) * 0.25;
        f.style.translate = `${(cx * d * 16).toFixed(2)}px ${(cy * d * 12).toFixed(2)}px`;
      });
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    hero.addEventListener('pointermove', (ev) => {
      tx = (ev.clientX / innerWidth - 0.5) * 2;
      ty = (ev.clientY / innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    });
    hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(tick); });
  }

  /* ---------- Inclinação suave do palco ao passar o mouse ---------- */
  if (fine.matches && !reduce.matches) {
    document.querySelectorAll('.stage, .kit__stage').forEach((st) => {
      st.addEventListener('pointermove', (ev) => {
        const r = st.getBoundingClientRect();
        st.style.setProperty('--mx', ((ev.clientX - r.left) / r.width - 0.5).toFixed(3));
        st.style.setProperty('--my', ((ev.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
      st.addEventListener('pointerleave', () => { st.style.setProperty('--mx', 0); st.style.setProperty('--my', 0); });
    });
  }

  /* ---------- Ver de perto ---------- */
  const dlg = document.getElementById('zoom');
  if (dlg && typeof dlg.showModal === 'function') {
    const media = document.getElementById('zoom-media');
    const buy = document.getElementById('zoom-comprar');
    let voltarPara = null;
    let giro = null;          // troca automática dos produtos do kit
    const pararGiro = () => { clearInterval(giro); giro = null; };

    /* Kit: um produto por vez, com legenda, setas e bolinhas */
    const montarSlides = (p) => {
      const itens = p.itens;
      media.className = `zoom__media zoom__media--slides zoom__media--${p.linhaCor}`;
      media.removeAttribute('role');
      media.setAttribute('aria-roledescription', 'carrossel');
      media.setAttribute('aria-label', `Produtos do ${p.nome}`);
      media.innerHTML = '<div class="slides">' +
        itens.map((it, i) => `<div class="slide${i ? '' : ' is-on'}" role="group" aria-roledescription="item" aria-label="${i + 1} de ${itens.length}: ${it.nome}"${i ? ' aria-hidden="true"' : ''}>
            <img src="assets/img/${it.img}.webp" alt="${it.alt}" decoding="async">
            <p class="slide__cap"><b>${it.nome}</b><span>${it.info}</span></p>
          </div>`).join('') +
        `<button class="slides__nav slides__nav--prev" type="button" aria-label="Produto anterior"><svg viewBox="0 0 18 10" aria-hidden="true"><path d="M18 5H2M6 1 2 5l4 4"/></svg></button>
         <button class="slides__nav slides__nav--next" type="button" aria-label="Próximo produto"><svg viewBox="0 0 18 10" aria-hidden="true"><path d="M0 5h16M12 1l4 4-4 4"/></svg></button>
         <div class="slides__dots">${itens.map((it, i) => `<button type="button" aria-label="Ver ${it.nome}"${i ? '' : ' aria-current="true"'}></button>`).join('')}</div></div>`;
      const box = media.firstElementChild;
      const slides = media.querySelectorAll('.slide');
      const dots = media.querySelectorAll('.slides__dots button');
      const lis = document.querySelectorAll('#zoom-destaques li');
      let atual = 0;
      const ir = (n) => {
        atual = (n + itens.length) % itens.length;
        slides.forEach((s, i) => { s.classList.toggle('is-on', i === atual); s.setAttribute('aria-hidden', String(i !== atual)); });
        dots.forEach((d, i) => d.toggleAttribute('aria-current', i === atual));
        lis.forEach((li, i) => li.classList.toggle('is-on', i === atual));
      };
      const girar = () => { pararGiro(); if (!reduce.matches) giro = setInterval(() => ir(atual + 1), 3500); };
      media.querySelector('.slides__nav--prev').addEventListener('click', () => { ir(atual - 1); pararGiro(); });
      media.querySelector('.slides__nav--next').addEventListener('click', () => { ir(atual + 1); pararGiro(); });
      dots.forEach((d, i) => d.addEventListener('click', () => { ir(i); pararGiro(); }));
      lis.forEach((li, i) => li.addEventListener('click', () => { ir(i); pararGiro(); }));
      box.addEventListener('pointerenter', pararGiro);
      box.addEventListener('pointerleave', () => { if (dlg.open) girar(); });
      // arrastar para os lados no celular
      let x0 = null;
      box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; pararGiro(); }, { passive: true });
      box.addEventListener('touchend', (e) => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 40) ir(atual + (dx < 0 ? 1 : -1));
      });
      ir(0);
      girar();
    };

    const abrir = (id, origemEl) => {
      const p = P[id];
      if (!p) return;
      pararGiro();
      if (!p.itens) {
        const imgs = Array.isArray(p.img) ? p.img : [p.img];
        media.className = `zoom__media zoom__media--n${imgs.length} zoom__media--${p.linhaCor}`;
        media.removeAttribute('aria-roledescription');
        media.innerHTML = imgs.map((src) => `<img src="assets/img/${src}.webp" alt="" decoding="async">`).join('');
        media.setAttribute('role', 'img');
        media.setAttribute('aria-label', p.alt);
      }
      document.getElementById('zoom-linha').innerHTML = `<span class="dot dot--${p.linhaCor}"></span>${p.linha}`;
      document.getElementById('zoom-nome').textContent = p.nome;
      document.getElementById('zoom-spec').textContent = p.spec;
      const det = document.getElementById('zoom-detalhe');
      det.replaceChildren(...(p.detalhe || []).map((txt) => Object.assign(document.createElement('p'), { textContent: txt })));
      const dest = document.getElementById('zoom-destaques');
      dest.replaceChildren(...(p.destaques || []).map((txt) => Object.assign(document.createElement('li'), { textContent: txt })));
      dest.hidden = !(p.destaques && p.destaques.length);
      dest.classList.toggle('zoom__destaques--itens', !!p.itens);
      if (p.itens) montarSlides(p); // depois dos destaques: o item ativo fica marcado na lista
      document.getElementById('zoom-de').innerHTML = `de <s>R$&nbsp;${brl(p.precoDe)}</s>`;
      const [int, cents] = porTxt(p).split(',');
      const preco = document.getElementById('zoom-preco');
      preco.innerHTML = `<span class="price__por">por</span><span class="price__cur">R$</span><span class="price__int">${int}</span><span class="price__cents">,${cents}</span>`;
      preco.setAttribute('aria-label', `de R$ ${brl(p.precoDe)} por R$ ${int},${cents}`);
      buy.href = hrefProduto(id);
      buy.dataset.item = id;
      externo(buy);
      voltarPara = origemEl;
      dlg.showModal();
      requestAnimationFrame(() => dlg.classList.add('is-open'));
    };
    const fechar = () => {
      pararGiro();
      dlg.classList.remove('is-open');
      setTimeout(() => { dlg.close(); voltarPara && voltarPara.focus({ preventScroll: true }); }, reduce.matches ? 0 : 220);
    };

    document.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => abrir(b.dataset.zoom, b)));
    dlg.addEventListener('click', (ev) => { if (ev.target === dlg || ev.target.closest('[data-close]')) fechar(); });
    dlg.addEventListener('cancel', (ev) => { ev.preventDefault(); fechar(); });
  } else {
    // Navegador sem <dialog>: o palco leva direto ao botão de compra
    document.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => {
      const btn = b.closest('.offer, .duo__opt')?.querySelector('a[data-produto]');
      btn && btn.focus();
    }));
  }
})();
