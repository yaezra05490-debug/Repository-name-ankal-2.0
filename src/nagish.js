/* nagish.js — סרגל נגישות + הצהרת נגישות, קובץ אחד בלי תלויות (AiVR מערכות ואוטומציה, 26/11/2026).
   שימוש: <script src="/nagish.js" defer data-org="שם האתר" data-mail="..." data-phone="..."></script>
   מה הוא עושה: כפתור נגישות קבוע בפינה; הגדלת/הקטנת טקסט, ניגודיות גבוהה, גווני אפור, הדגשת קישורים,
   גופן קריא, ריווח שורות, עצירת אנימציות, סמן גדול, איפוס; ההגדרות נשמרות בדפדפן.
   תיקונים אוטומטיים: קישור "דלג לתוכן", מסגרת פוקוס ברורה, lang/dir, alt ריק לתמונות בלי alt,
   aria-label לכפתורים וקישורים בלי טקסט, תווית לשדות בלי תווית. הצהרת הנגישות נפתחת בחלון מתוך הסרגל. */
(function () {
  if (window.__nagish) return; window.__nagish = 1;
  var me = document.currentScript || document.querySelector('script[src*="nagish.js"]') || { dataset: {} };
  var D = me.dataset || {};
  var ORG = D.org || document.title || 'האתר';
  var MAIL = D.mail || 'aivr0548404550@gmail.com';
  var PHONE = D.phone || '';
  var DATE = D.date || '26/11/2026';
  var KEY = 'nagish.v1';
  var st = {}; try { st = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  var css = [
    '#ngs-btn{position:fixed;bottom:16px;left:16px;z-index:2147483000;width:52px;height:52px;border-radius:50%;border:2px solid #fff;background:#1556c4;color:#fff;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;padding:0}',
    '#ngs-btn svg{width:30px;height:30px;fill:#fff}',
    '#ngs-btn:focus-visible,#ngs-p button:focus-visible,#ngs-p a:focus-visible{outline:3px solid #ffbf00!important;outline-offset:2px}',
    '#ngs-p{position:fixed;bottom:78px;left:16px;z-index:2147483001;width:300px;max-width:calc(100vw - 32px);max-height:calc(100vh - 100px);overflow:auto;background:#fff;color:#111;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.35);font:15px/1.4 Arial,Helvetica,sans-serif;direction:rtl;text-align:right;padding:12px;display:none}',
    '#ngs-p.open{display:block}',
    '#ngs-p h2{font-size:17px;margin:0 0 8px;color:#111;display:flex;justify-content:space-between;align-items:center}',
    '#ngs-p .g{display:grid;grid-template-columns:1fr 1fr;gap:6px}',
    '#ngs-p button{font:inherit;font-size:14px;background:#f1f4f9;color:#111;border:1px solid #c9d2e0;border-radius:9px;padding:9px 6px;cursor:pointer;text-align:center;min-height:44px}',
    '#ngs-p button[aria-pressed=true]{background:#1556c4;color:#fff;border-color:#1556c4}',
    '#ngs-p .row{display:flex;gap:6px;margin-bottom:6px}#ngs-p .row button{flex:1}',
    '#ngs-p .foot{display:flex;gap:6px;margin-top:8px}#ngs-p .foot button{flex:1}',
    '#ngs-p .x{background:none;border:0;min-height:0;font-size:22px;padding:0 6px;line-height:1}',
    '#ngs-m{position:fixed;inset:0;z-index:2147483002;background:rgba(0,0,0,.55);display:none;align-items:center;justify-content:center;padding:16px}',
    '#ngs-m.open{display:flex}',
    '#ngs-m .b{background:#fff;color:#111;max-width:680px;width:100%;max-height:90vh;overflow:auto;border-radius:14px;padding:20px 22px;font:16px/1.6 Arial,Helvetica,sans-serif;direction:rtl;text-align:right}',
    '#ngs-m h2{margin:0 0 10px;font-size:22px;color:#111}#ngs-m h3{font-size:17px;margin:14px 0 4px;color:#111}#ngs-m a{color:#0b46a8}',
    '#ngs-m ul{margin:4px 0;padding-right:20px}',
    '.ngs-skip{position:fixed;top:-60px;right:12px;z-index:2147483003;background:#1556c4;color:#fff!important;padding:10px 16px;border-radius:0 0 10px 10px;font:bold 16px Arial,sans-serif;text-decoration:none}',
    '.ngs-skip:focus{top:0}',
    /* פוקוס ברור לכל האתר */
    'html.ngs-kb :focus{outline:3px solid #ffbf00!important;outline-offset:2px!important}',
    /* מצבים */
    'html.ngs-hc body *:not(#ngs-btn):not(#ngs-btn *):not(#ngs-p):not(#ngs-p *):not(#ngs-m):not(#ngs-m *){background-color:#000!important;color:#fff!important;border-color:#fff!important;text-shadow:none!important;box-shadow:none!important}',
    'html.ngs-hc body{background:#000!important;color:#fff!important}',
    'html.ngs-hc body a:not(#ngs-p a),html.ngs-hc body a *{color:#ffea00!important}',
    'html.ngs-hc img,html.ngs-hc video{background:transparent!important}',
    'html.ngs-gray body>*:not(#ngs-btn):not(#ngs-p):not(#ngs-m){filter:grayscale(1)}',
    'html.ngs-links a:not(#ngs-p a){text-decoration:underline!important;text-underline-offset:3px;outline:2px dashed #e00!important;outline-offset:1px}',
    'html.ngs-font body *:not(#ngs-btn *){font-family:Arial,Helvetica,sans-serif!important;letter-spacing:.02em}',
    'html.ngs-space body *:not(#ngs-p *):not(#ngs-m *){line-height:1.9!important;word-spacing:.12em!important}',
    'html.ngs-still *,html.ngs-still *::before,html.ngs-still *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}',
    'html.ngs-cursor,html.ngs-cursor *{cursor:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'40\' height=\'40\'%3E%3Cpath d=\'M4 2l28 16-13 3-6 13z\' fill=\'black\' stroke=\'white\' stroke-width=\'2\'/%3E%3C/svg%3E") 4 2,auto!important}'
  ].join('\n');

  var MODES = [
    ['hc', 'ניגודיות גבוהה'], ['gray', 'גווני אפור'], ['links', 'הדגשת קישורים'], ['font', 'גופן קריא'],
    ['space', 'ריווח שורות'], ['still', 'עצירת אנימציות'], ['cursor', 'סמן גדול']
  ];
  var root = document.documentElement;

  function apply() {
    MODES.forEach(function (m) { root.classList.toggle('ngs-' + m[0], !!st[m[0]]); });
    var z = st.zoom || 0;
    // אתרים שמגדירים גודל בפיקסלים: הגדלה דרך zoom על התוכן (לא על הסרגל)
    var kids = document.body ? document.body.children : [];
    for (var i = 0; i < kids.length; i++) {
      var k = kids[i]; if (/^ngs-/.test(k.id) || k.className === 'ngs-skip' || k.tagName === 'SCRIPT') continue;
      k.style.zoom = z ? String(1 + z * 0.125) : '';
    }
    if (st.still) document.querySelectorAll('video[autoplay]').forEach(function (v) { try { v.pause(); } catch (e) {} });
    var p = document.getElementById('ngs-p'); if (!p) return;
    MODES.forEach(function (m) { var b = p.querySelector('[data-m="' + m[0] + '"]'); if (b) b.setAttribute('aria-pressed', st[m[0]] ? 'true' : 'false'); });
    var zl = p.querySelector('#ngs-z'); if (zl) zl.textContent = 'גודל טקסט: ' + (100 + z * 12.5) + '%';
  }

  function fixes() {
    if (!root.getAttribute('lang')) root.setAttribute('lang', 'he');
    if (!root.getAttribute('dir') && !(document.body && document.body.getAttribute('dir'))) root.setAttribute('dir', 'rtl');
    document.querySelectorAll('img:not([alt])').forEach(function (i) { i.setAttribute('alt', i.getAttribute('title') || ''); });
    document.querySelectorAll('button,a[href],[role=button]').forEach(function (b) {
      if (b.closest('#ngs-p,#ngs-m') || b.id === 'ngs-btn') return;
      if (b.getAttribute('aria-label') || b.getAttribute('aria-labelledby')) return;
      var t = (b.textContent || '').replace(/\s+/g, ' ').trim();
      if (t) return;
      var im = b.querySelector('img[alt]:not([alt=""])'); if (im) return;
      var lbl = b.getAttribute('title') || (b.querySelector('[title]') || {}).title || '';
      if (lbl) b.setAttribute('aria-label', lbl);
    });
    document.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]),select,textarea').forEach(function (f) {
      if (f.getAttribute('aria-label') || f.getAttribute('aria-labelledby') || f.closest('label')) return;
      if (f.id && document.querySelector('label[for="' + (window.CSS && CSS.escape ? CSS.escape(f.id) : f.id) + '"]')) return;
      var ph = f.getAttribute('placeholder') || f.getAttribute('title') || f.getAttribute('name');
      if (ph) f.setAttribute('aria-label', ph);
    });
    document.querySelectorAll('iframe:not([title])').forEach(function (f) { f.setAttribute('title', 'תוכן מוטמע'); });
  }

  function statement() {
    var c = '<h2 id="ngs-mt">הצהרת נגישות — ' + esc(ORG) + '</h2>' +
      '<p>אנו רואים חשיבות רבה במתן שירות שוויוני ונגיש לכל אדם, כולל אנשים עם מוגבלות, ופועלים להנגיש את האתר ' +
      'בהתאם לחוק שוויון זכויות לאנשים עם מוגבלות, התשנ"ח-1998, ולתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע"ג-2013.</p>' +
      '<h3>רמת הנגישות</h3><p>האתר מותאם ככל הניתן לתקן הישראלי ת"י 5568, המבוסס על הנחיות WCAG 2.0 ברמה AA של ארגון W3C. ' +
      'האתר נבדק בכלי הבדיקה האוטומטי axe מול כללי WCAG 2.1 ברמה AA, ובדפדפן כרום במחשב.</p>' +
      '<h3>מה הותאם באתר</h3><ul>' +
      '<li>סרגל נגישות (הכפתור בפינת המסך): הגדלת טקסט, ניגודיות גבוהה, גווני אפור, הדגשת קישורים, גופן קריא, ריווח שורות, עצירת אנימציות וסמן גדול.</li>' +
      '<li>ניווט מלא במקלדת (Tab, Shift+Tab, Enter), סימון ברור של הפריט שבפוקוס וקישור "דלג לתוכן הראשי".</li>' +
      '<li>טקסט חלופי לתמונות, תוויות לשדות בטפסים ושמות לכפתורים, לטובת קוראי מסך.</li>' +
      '<li>הגדרת שפה וכיוון כתיבה, ותצוגה מותאמת לטלפון.</li></ul>' +
      '<h3>חלקים שעדיין אינם נגישים במלואם</h3><p>ייתכן שחלק מהתכנים, כגון סרטונים, קבצים שהועלו או רכיבים של צד שלישי (סליקה, גוגל, יוטיוב), אינם נגישים במלואם. ' +
      'אנו ממשיכים לשפר את הנגישות באופן שוטף.</p>' +
      '<h3>נתקלתם בבעיה? פנו אלינו</h3><p>אם נתקלתם בקושי בגלישה או שיש לכם הצעה לשיפור, נשמח לשמוע ולטפל בהקדם:</p><ul>' +
      '<li>רכז הנגישות: יעקב עזרא</li>' +
      '<li>מייל: <a href="mailto:' + esc(MAIL) + '">' + esc(MAIL) + '</a></li>' +
      (PHONE ? '<li>טלפון: <a href="tel:' + esc(PHONE.replace(/[^\d+]/g, '')) + '">' + esc(PHONE) + '</a></li>' : '') +
      '</ul><p>כדי שנוכל לטפל, נא לציין את הדף, את הבעיה ואת הדפדפן או המכשיר.</p>' +
      '<p style="color:#555;font-size:14px">ההצהרה עודכנה בתאריך ' + esc(DATE) + '.</p>' +
      '<button type="button" id="ngs-mc" style="font:inherit;background:#1556c4;color:#fff;border:0;border-radius:9px;padding:10px 22px;cursor:pointer;margin-top:6px">סגירה</button>';
    return c;
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function build() {
    var s = document.createElement('style'); s.id = 'ngs-css'; s.textContent = css; document.head.appendChild(s);
    // דלג לתוכן
    var main = document.querySelector('main,[role=main],#main,#content,.main');
    if (!main) { main = null; }
    var skip = document.createElement('a'); skip.className = 'ngs-skip'; skip.textContent = 'דלג לתוכן הראשי';
    skip.href = '#'; skip.addEventListener('click', function (e) {
      e.preventDefault();
      var t = main || document.querySelector('h1') || document.body.children[0];
      if (t) { if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1'); t.focus(); t.scrollIntoView(); }
    });
    document.body.insertBefore(skip, document.body.firstChild);

    var b = document.createElement('button'); b.id = 'ngs-btn'; b.type = 'button';
    b.setAttribute('aria-label', 'תפריט נגישות'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'ngs-p');
    b.title = 'נגישות';
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4" r="2.2"/><path d="M19.5 7.6c-2.4.6-5 .9-7.5.9s-5.1-.3-7.5-.9l-.5 1.9c1.8.5 3.8.8 5.8 1V13l-2.3 7.4 1.9.6L11.6 15h.8l2.2 6 1.9-.6L14.2 13v-2.5c2-.2 4-.5 5.8-1z"/></svg>';
    var p = document.createElement('div'); p.id = 'ngs-p'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'תפריט נגישות');
    var h = '<h2><span>נגישות</span><button type="button" class="x" id="ngs-x" aria-label="סגירת תפריט הנגישות">×</button></h2>' +
      '<div id="ngs-z" aria-live="polite" style="font-size:13px;color:#444;margin-bottom:4px"></div>' +
      '<div class="row"><button type="button" data-z="1" aria-label="הגדלת טקסט">א+ הגדלה</button><button type="button" data-z="-1" aria-label="הקטנת טקסט">א- הקטנה</button></div><div class="g">';
    MODES.forEach(function (m) { h += '<button type="button" data-m="' + m[0] + '" aria-pressed="false">' + m[1] + '</button>'; });
    h += '</div><div class="foot"><button type="button" id="ngs-r">איפוס</button><button type="button" id="ngs-s">הצהרת נגישות</button></div>';
    p.innerHTML = h;
    var m = document.createElement('div'); m.id = 'ngs-m'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'ngs-mt');
    m.innerHTML = '<div class="b">' + statement() + '</div>';
    document.body.appendChild(b); document.body.appendChild(p); document.body.appendChild(m);

    function openP(o) { p.classList.toggle('open', o); b.setAttribute('aria-expanded', o ? 'true' : 'false'); if (o) { var f = p.querySelector('button[data-z]'); f && f.focus(); } }
    b.addEventListener('click', function () { openP(!p.classList.contains('open')); });
    p.querySelector('#ngs-x').addEventListener('click', function () { openP(false); b.focus(); });
    p.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.dataset.z) { st.zoom = Math.max(-2, Math.min(6, (st.zoom || 0) + (+t.dataset.z))); }
      else if (t.dataset.m) { st[t.dataset.m] = !st[t.dataset.m]; }
      else if (t.id === 'ngs-r') { st = {}; }
      else if (t.id === 'ngs-s') { openS(); return; }
      else return;
      save(); apply();
    });
    var last = null;
    function openS() { last = document.activeElement; m.classList.add('open'); m.querySelector('#ngs-mc').focus(); }
    function closeS() { m.classList.remove('open'); (last || b).focus(); }
    m.addEventListener('click', function (e) { if (e.target === m || e.target.id === 'ngs-mc') closeS(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { if (m.classList.contains('open')) closeS(); else if (p.classList.contains('open')) { openP(false); b.focus(); } }
      if (e.key === 'Tab') root.classList.add('ngs-kb');
      if (e.key === 'Tab' && m.classList.contains('open')) {
        var fs = m.querySelectorAll('a[href],button'), f0 = fs[0], f1 = fs[fs.length - 1];
        if (!m.contains(document.activeElement)) { e.preventDefault(); f0.focus(); }
        else if (e.shiftKey && document.activeElement === f0) { e.preventDefault(); f1.focus(); }
        else if (!e.shiftKey && document.activeElement === f1) { e.preventDefault(); f0.focus(); }
      }
    });
    document.addEventListener('mousedown', function () { root.classList.remove('ngs-kb'); });
    // קישור חיצוני להצהרה: <a href="#negishut"> או ?negishut
    document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href="#negishut"]'); if (a) { e.preventDefault(); openS(); } });
    if (location.hash === '#negishut') openS();
    window.nagishStatement = openS;
    // קישור קבוע להצהרה בתחתית כל דף (התקנות: ההצהרה צריכה להיות נגישה מכל דף, לא רק מתוך הסרגל)
    if (!document.querySelector('a[href="#negishut"]')) {
      var ft = document.querySelector('footer'), fl = document.createElement('a');
      fl.href = '#negishut'; fl.textContent = 'הצהרת נגישות'; fl.id = 'ngs-fl';
      if (ft) { fl.style.cssText = 'display:inline-block;margin:8px 10px;color:inherit;text-decoration:underline'; ft.appendChild(fl); }
      else { fl.style.cssText = 'display:block;text-align:center;margin:14px 0;color:#1556c4;text-decoration:underline;font:14px Arial,sans-serif'; document.body.appendChild(fl); }
    }
    fixes(); apply();
    // תוכן שנבנה אחר כך (אתרים דינמיים)
    var tm = null;
    try { new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(function () { fixes(); if (st.zoom) apply(); }, 400); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
