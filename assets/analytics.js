/* Google Analytics 4 (G-QGCCCEXETQ) — banner de consentimento (LGPD) e eventos de contato.
   O consentimento padrão (negado) é declarado no <head> de cada página, antes do gtag.js.
   Este arquivo: (1) mostra o banner a quem ainda não escolheu; (2) grava a escolha;
   (3) registra cliques em WhatsApp, telefone e e-mail como eventos. */
(function () {
  var CHAVE = 'jva_consentimento_analytics';

  function gtag() { window.dataLayer = window.dataLayer || []; window.dataLayer.push(arguments); }

  function ler() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} }

  function aplicar(v) {
    gtag('consent', 'update', { analytics_storage: v === 'aceito' ? 'granted' : 'denied' });
  }

  function fecharBanner() {
    var b = document.getElementById('jva-cookies');
    if (b) b.parentNode.removeChild(b);
  }

  function mostrarBanner() {
    if (document.getElementById('jva-cookies')) return;
    var css = document.createElement('style');
    css.textContent =
      '#jva-cookies{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:var(--papel,#FFFFFF);' +
      'border-top:1px solid var(--linha,#DCD9D3);color:var(--tinta,#17191C);' +
      'font-family:var(--serif,Charis,"Charis SIL",Georgia,serif);font-size:15px;line-height:1.45}' +
      '#jva-cookies .jc-in{max-width:1180px;margin:0 auto;padding:14px 20px;display:flex;gap:16px;' +
      'align-items:center;justify-content:space-between;flex-wrap:wrap}' +
      '#jva-cookies p{margin:0;flex:1 1 420px}' +
      '#jva-cookies .jc-bt{display:flex;gap:10px}' +
      '#jva-cookies button{font:inherit;cursor:pointer;padding:8px 18px;border:1px solid var(--bordo,#7A1F1A);' +
      'background:transparent;color:var(--bordo,#7A1F1A);border-radius:0}' +
      '#jva-cookies button.jc-ok{background:var(--bordo,#7A1F1A);color:#FFFFFF}' +
      '#jva-cookies button:focus-visible{outline:2px solid var(--tinta,#17191C);outline-offset:2px}';
    document.head.appendChild(css);

    var b = document.createElement('div');
    b.id = 'jva-cookies';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', 'Preferência de cookies');
    b.innerHTML =
      '<div class="jc-in"><p>Usamos cookies do Google Analytics apenas para medir o uso do site, ' +
      'de forma agregada. Nenhum dado é usado para publicidade. Você aceita?</p>' +
      '<div class="jc-bt"><button type="button" class="jc-no">Recusar</button>' +
      '<button type="button" class="jc-ok">Aceitar</button></div></div>';
    document.body.appendChild(b);

    b.querySelector('.jc-ok').addEventListener('click', function () {
      gravar('aceito'); aplicar('aceito'); fecharBanner();
    });
    b.querySelector('.jc-no').addEventListener('click', function () {
      gravar('recusado'); aplicar('recusado'); fecharBanner();
    });
  }

  /* Reabrir o banner: qualquer link ou botão com data-cookies, ou window.jvaCookies() */
  window.jvaCookies = mostrarBanner;

  function iniciar() {
    if (!ler()) mostrarBanner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();

  /* Eventos de contato */
  document.addEventListener('click', function (ev) {
    var alvo = ev.target.closest ? ev.target.closest('a[href], [data-cookies]') : null;
    if (!alvo) return;
    if (alvo.hasAttribute('data-cookies')) { ev.preventDefault(); mostrarBanner(); return; }
    var href = alvo.getAttribute('href') || '';
    var nome = null;
    if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(href)) nome = 'clique_whatsapp';
    else if (/^tel:/i.test(href)) nome = 'clique_telefone';
    else if (/^mailto:/i.test(href)) nome = 'clique_email';
    if (!nome) return;
    gtag('event', nome, {
      pagina_origem: location.pathname,
      texto_link: (alvo.textContent || '').trim().slice(0, 100)
    });
  }, true);
})();
