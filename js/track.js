/* Lantana Day · rastreamento
   Um único ponto de saída: cada ação gera UM evento, enviado ao GA4 (se
   configurado) e ao painel privado (se configurado). Nada de dados pessoais:
   sem nome, e-mail, telefone, IP ou URL completa de origem. A "sessão" é um
   código aleatório que só existe enquanto a aba está aberta.            */
(() => {
  'use strict';
  const CFG = window.LANTANA_DAY || {};
  const A = CFG.analytics || {};
  const CAMP = CFG.campanha || 'lantana-day';
  const PRODUTOS = CFG.produtos || {};

  /* ---------- Sessão anônima (dura só enquanto a aba está aberta) ---------- */
  const store = (() => { try { sessionStorage.setItem('_t', '1'); sessionStorage.removeItem('_t'); return sessionStorage; } catch { return null; } })();
  const KEY = `ld_sid_${CAMP}`;
  let sid = store && store.getItem(KEY);
  if (!sid) {
    sid = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now().toString(36)).replace(/-/g, '').slice(0, 24);
    store && store.setItem(KEY, sid);
  }

  /* ---------- Origem do acesso (só o canal, nunca a URL completa) ---------- */
  function origem() {
    const q = new URLSearchParams(location.search);
    const utm = (k) => (q.get(k) || '').toLowerCase().replace(/[^a-z0-9_.-]/g, '').slice(0, 40);
    if (utm('utm_source')) return { fonte: utm('utm_source'), meio: utm('utm_medium') || '(utm)' };
    if (q.has('fbclid')) return { fonte: 'instagram/facebook', meio: 'social' };
    if (q.has('gclid')) return { fonte: 'google', meio: 'cpc' };
    let host = '';
    try { host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''; } catch {}
    if (!host || host === location.hostname) {
      // WhatsApp e apps não enviam referência; o navegador interno do Instagram se identifica.
      return { fonte: /Instagram/i.test(navigator.userAgent) ? 'instagram' : /FBAN|FBAV/i.test(navigator.userAgent) ? 'facebook' : 'direto', meio: host ? 'interno' : '(nenhum)' };
    }
    const map = [[/instagram\.com$/, 'instagram'], [/facebook\.com$|fb\.me$/, 'facebook'], [/whatsapp\.com$|wa\.me$/, 'whatsapp'], [/google\./, 'google'], [/bing\.com$/, 'bing'], [/t\.co$|twitter\.com$|x\.com$/, 'x'], [/linktr\.ee$/, 'linktree']];
    for (const [re, nome] of map) if (re.test(host)) return { fonte: nome, meio: 'referencia' };
    return { fonte: host.slice(0, 40), meio: 'referencia' };
  }
  const ORIGEM = origem();
  const DISP = matchMedia('(max-width: 767px)').matches ? 'celular' : matchMedia('(max-width: 1100px)').matches ? 'tablet' : 'desktop';

  /* ---------- GA4 ---------- */
  const GA = /^G-[A-Z0-9]+$/.test(A.ga4 || '') ? A.ga4 : '';
  if (GA) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    // page_view do GA4 é disparado UMA vez aqui (padrão do gtag). Não disparamos outro.
    gtag('config', GA, { campanha_lp: CAMP, dispositivo: DISP });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA}`;
    document.head.appendChild(s);
  }

  /* ---------- Painel privado ---------- */
  const PAINEL = (A.painel || '').replace(/\/+$/, '');
  function paraPainel(dados) {
    if (!PAINEL) return;
    const body = JSON.stringify({ c: CAMP, s: sid, d: DISP, f: ORIGEM.fonte, m: ORIGEM.meio, ...dados });
    // text/plain evita "preflight" de CORS; sendBeacon sobrevive à troca de página (ida ao WhatsApp).
    const blob = new Blob([body], { type: 'text/plain' });
    if (!(navigator.sendBeacon && navigator.sendBeacon(`${PAINEL}/e`, blob))) {
      fetch(`${PAINEL}/e`, { method: 'POST', body, keepalive: true, mode: 'no-cors' }).catch(() => {});
    }
  }

  /* Visita: uma por sessão (o servidor também recusa repetidas). */
  const VKEY = `ld_v_${CAMP}`;
  if (!(store && store.getItem(VKEY))) {
    store && store.setItem(VKEY, '1');
    paraPainel({ t: 'visita' });
  }

  /* ---------- Cliques ---------- */
  const ultimo = new Map();
  function evento(tipo, item, origemClique) {
    const chave = `${tipo}|${item}|${origemClique}`;
    const agora = Date.now();
    if (agora - (ultimo.get(chave) || 0) < 800) return; // duplo clique / toque fantasma = 1 evento
    ultimo.set(chave, agora);

    const p = PRODUTOS[item];
    // só manda valor ao GA4 quando o preço do dia estiver definido no config
    const valor = p && typeof p.precoPor === 'number' && p.precoPor > 0 ? p.precoPor : undefined;
    if (GA) {
      if (tipo === 'produto') {
        gtag('event', 'select_item', {
          item_list_id: CAMP, item_list_name: 'Lantana Day', origem_clique: origemClique,
          items: [{ item_id: item, item_name: p ? p.nome : item, item_category: p ? p.linha : '', price: valor }]
        });
      } else if (tipo === 'compra') {
        gtag('event', 'compra_clique', {
          item_id: item, item_name: p ? p.nome : item, origem_clique: origemClique,
          value: valor, currency: 'BRL'
        });
      } else {
        gtag('event', 'cta_clique', { cta_id: item });
      }
    }
    paraPainel({ t: tipo, i: item, o: origemClique || '' });
  }

  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-track]');
    if (!el) return;
    evento(el.dataset.track, el.dataset.item || '', el.dataset.origem || '');
  }, { capture: true });

  window.LantanaTrack = { evento };
})();
