/* HEARTH™ — Cookie settings.
   Analytics load only after a visitor says yes. Until an analytics ID is set in config.js
   (analytics.ga4Id), no banner shows, because the site sets no optional cookies.
   - Choice is saved in this browser (localStorage "hearth_consent": "granted" or "denied").
   - A browser sending Global Privacy Control is treated as "no" automatically.
   - Any link with data-cookie-settings reopens the settings. */
(function () {
  var CFG = window.HEARTH_CONFIG || {};
  var A = CFG.analytics || {};
  var KEY = 'hearth_consent';
  var hasAnalytics = !!A.ga4Id;
  var gpc = navigator.globalPrivacyControl === true;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var loaded = false;
  function loadAnalytics() {
    if (loaded || !hasAnalytics) return; loaded = true;
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(A.ga4Id);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', A.ga4Id, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
  }
  function clearAnalyticsCookies() {
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^_ga/.test(n)) {
        var host = location.hostname, parts = host.split('.');
        var domains = ['', host, '.' + host, '.' + parts.slice(-2).join('.')];
        domains.forEach(function (d) { document.cookie = n + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : ''); });
      }
    });
  }

  function apply(choice) {
    if (choice === 'granted' && !gpc) loadAnalytics();
    if (choice === 'denied') clearAnalyticsCookies();
  }

  /* ---- UI ---- */
  var box;
  function build() {
    if (box) return box;
    box = document.createElement('div');
    box.className = 'consent';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-labelledby', 'consent-h');
    box.hidden = true;
    box.innerHTML =
      '<div class="consent-in">' +
      '<h2 class="consent-h" id="consent-h">Cookie settings</h2>' +
      '<p class="consent-p" data-consent-text></p>' +
      '<div class="consent-actions">' +
      '<button type="button" class="btn btn-light" data-consent="granted">Allow analytics</button>' +
      '<button type="button" class="btn btn-ghost" data-consent="denied">Decline</button>' +
      '</div>' +
      '<a class="consent-link" href="privacy.html#cookies">Read our Privacy Policy</a>' +
      '<button type="button" class="consent-x" aria-label="Close" data-consent-close>×</button>' +
      '</div>';
    document.body.appendChild(box);
    box.querySelectorAll('[data-consent]').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-consent');
        set(v); apply(v); hide();
      });
    });
    box.querySelector('[data-consent-close]').addEventListener('click', hide);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) hide(); });
    return box;
  }
  function show(fromLink) {
    build();
    var t = box.querySelector('[data-consent-text]');
    var actions = box.querySelector('.consent-actions');
    var close = box.querySelector('[data-consent-close]');
    var c = get();
    if (!hasAnalytics) {
      t.textContent = 'This site doesn’t use analytics or advertising cookies right now. The only things it stores in your browser keep you signed in to the Circle and remember this choice.';
      actions.hidden = true;
    } else if (gpc) {
      t.textContent = 'Your browser is sending a Global Privacy Control signal, so analytics stay off. Change that in your browser settings if you’d like to allow them.';
      actions.hidden = true;
    } else {
      t.textContent = 'We’d like to use Google Analytics to see which pages people visit, so we can make the site better. It’s off unless you allow it. We never sell your information or use it for ads.' +
        (c ? (c === 'granted' ? ' Right now: allowed.' : ' Right now: declined.') : '');
      actions.hidden = false;
    }
    close.hidden = !fromLink && hasAnalytics && !gpc && !c;
    box.hidden = false;
    box.classList.toggle('is-panel', !!fromLink);
    var first = box.querySelector(actions.hidden ? '.consent-link' : '[data-consent="granted"]');
    if (fromLink && first) first.focus();
  }
  function hide() { if (box) box.hidden = true; }

  function init() {
    document.querySelectorAll('[data-cookie-settings]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); show(true); });
    });
    var c = get();
    if (gpc) { if (c === 'granted') set('denied'); return; }
    if (c) { apply(c); return; }
    if (hasAnalytics) show(false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
