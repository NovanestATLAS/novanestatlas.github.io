// Google Analytics 4 for novanest-atlas.net, loaded only after the visitor accepts.
// Google Analytics is not requested and no cookie is set before "Accept". The answer is kept in
// localStorage; the "Cookie settings" button added to the footer changes it. Ad storage stays denied.
(function () {
  'use strict';
  var ID = 'G-BC9HTBSPLF';
  var KEY = 'atlas-analytics-consent';
  var TEXT = {
    en: { label: 'Cookie choice', msg: 'May we use Google Analytics cookies to count visits to this website? Google Analytics stays off unless you accept.', more: 'How Google uses this data', yes: 'Accept', no: 'Decline', open: 'Cookie settings' },
    fr: { label: 'Choix des cookies', msg: 'Pouvons-nous utiliser les cookies Google Analytics pour compter les visites de ce site ? Google Analytics reste désactivé sans votre accord.', more: 'Utilisation des données par Google', yes: 'Accepter', no: 'Refuser', open: 'Gérer les cookies' },
    ar: { label: 'اختيار ملفات تعريف الارتباط', msg: 'هل تسمح لنا باستخدام ملفات تعريف الارتباط من Google Analytics لإحصاء زيارات هذا الموقع؟ لن يعمل Google Analytics إلا بموافقتك.', more: 'كيف تستخدم Google هذه البيانات', yes: 'موافق', no: 'رفض', open: 'إعدادات ملفات تعريف الارتباط' }
  };
  var lang = (document.documentElement.lang || 'en').slice(0, 2);
  if (!TEXT[lang]) lang = 'en';
  var t = TEXT[lang];
  var loaded = false;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* private mode: ask again next time */ } }

  function load() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    window.gtag('js', new Date());
    window.gtag('config', ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  function clearCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^_ga/.test(name)) return;
      ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
        document.cookie = name + '=; Max-Age=0; path=/' + d;
      });
    });
  }

  function el(tag, props, text) {
    var n = document.createElement(tag);
    for (var k in props) n.setAttribute(k, props[k]);
    if (text) n.textContent = text;
    return n;
  }

  var css = '.ga-consent{position:fixed;z-index:9999;inset-inline:12px;bottom:12px;max-width:560px;margin-inline:auto;box-sizing:border-box;padding:16px 18px;border-radius:16px;background:#fff;color:#1d1850;border:1px solid #c9c5e6;box-shadow:0 10px 34px rgba(10,6,50,.35);font-size:15px;line-height:1.5}' +
    '.ga-consent p{margin:0 0 12px;color:#1d1850;max-width:none}.ga-consent a{color:#3a2fa0;text-decoration:underline}' +
    '.ga-consent div{display:flex;gap:10px}.ga-consent button{flex:1;min-height:44px;padding:8px 16px;border-radius:10px;border:2px solid #1d1850;background:#fff;color:#1d1850;font:inherit;font-weight:600;cursor:pointer}' +
    '.ga-consent button:focus-visible,.ga-open:focus-visible{outline:3px solid #f4b52e;outline-offset:2px}' +
    '.ga-open{background:none;border:0;padding:4px 0;margin:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer}';

  function banner(focus) {
    var old = document.querySelector('.ga-consent');
    if (old) old.remove();
    var box = el('section', { 'class': 'ga-consent', 'aria-label': t.label, lang: lang, dir: lang === 'ar' ? 'rtl' : 'ltr' });
    var p = el('p', {}, t.msg + ' ');
    p.appendChild(el('a', { href: 'https://policies.google.com/technologies/partner-sites', rel: 'noopener', target: '_blank' }, t.more));
    var row = el('div', {});
    var no = el('button', { type: 'button' }, t.no);
    var yes = el('button', { type: 'button' }, t.yes);
    no.addEventListener('click', function () {
      save('denied'); box.remove(); clearCookies();
      if (loaded) location.reload();
    });
    yes.addEventListener('click', function () { save('granted'); box.remove(); load(); });
    row.appendChild(no); row.appendChild(yes);
    box.appendChild(p); box.appendChild(row);
    document.body.appendChild(box);
    if (focus) no.focus();
  }

  document.head.appendChild(el('style', {}, css));
  var foot = document.querySelector('.foot-bottom') || document.querySelector('footer .wrap') || document.querySelector('footer') || document.body;
  var open = el('button', { type: 'button', 'class': 'ga-open', lang: lang }, t.open);
  open.addEventListener('click', function () { banner(true); });
  if (!foot.classList.contains('foot-bottom')) foot.appendChild(document.createElement('br'));
  foot.appendChild(open);

  var choice = read();
  if (choice === 'granted') load();
  else if (choice !== 'denied') banner(false);
})();
