/* 29/11 — פרטיות (לפי המימוש של אתגר בחדר): הודעת עוגיות ואחסון מקומי, ותיבת הסכמה למדיניות הפרטיות
   בכל טופס שמסומן data-privacy. ההודעה מוצגת פעם אחת לכל מכשיר (localStorage.ankalCookieOk), והטופס לא
   נשלח בלי סימון התיבה. הקישור למדיניות: data-policy בתגית הסקריפט, ברירת מחדל privacy.html (יחסי, כדי
   שיעבוד גם בתוכנה למחשב שפותחת את הקבצים מהדיסק). */
(function () {
  var me = document.currentScript;
  var POLICY = (me && me.getAttribute("data-policy")) || "privacy.html";
  var KEY = "ankalCookieOk";
  function css() {
    var s = document.createElement("style");
    s.textContent =
      "#ankalCookie{position:fixed;inset-inline:12px;bottom:12px;z-index:9999;max-width:580px;margin-inline:auto;background:#101827;color:#fff;" +
      "border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:14px 16px;box-shadow:0 10px 34px rgba(0,0,0,.4);font:14px/1.6 Assistant,Heebo,Arial,sans-serif;direction:rtl;display:flex;gap:12px;align-items:center;flex-wrap:wrap}" +
      "#ankalCookie a{color:#5eead4;font-weight:700}#ankalCookie button{background:#14b8a6;color:#04201c;border:0;border-radius:10px;padding:8px 18px;font:700 14px Assistant,Heebo,Arial,sans-serif;cursor:pointer}" +
      "@media (max-width:600px){#ankalCookie{bottom:78px}}" +
      ".ankal-pv{display:flex;gap:9px;align-items:flex-start;margin:10px 0 4px;font-size:14px;direction:rtl;text-align:right}" +
      ".ankal-pv input{width:18px;height:18px;margin-top:3px;flex-shrink:0;cursor:pointer}.ankal-pv a{font-weight:700;color:inherit;text-decoration:underline}" +
      ".ankal-pv-err{display:none;color:#c0392b;font-size:13.5px;margin:0 0 6px}.ankal-pv-err.on{display:block}";
    document.head.appendChild(s);
  }
  function banner() {
    try { if (localStorage.getItem(KEY)) return; } catch (e) { }
    var d = document.createElement("div"); d.id = "ankalCookie"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "עוגיות ופרטיות");
    d.innerHTML = '<span style="flex:1;min-width:200px">אנק״ל שומר את הרשימות וההעדפות שלכם באחסון המקומי של הדפדפן כדי שהמערכת תעבוד, ומשתמש בעוגיות של Google למדידת שימוש. ' +
      '<a href="' + POLICY + '" target="_blank" rel="noopener">מדיניות הפרטיות</a></span><button type="button">הבנתי ומסכים</button>';
    d.querySelector("button").onclick = function () { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) { } d.remove(); };
    document.body.appendChild(d);
  }
  function boxes() {
    var forms = document.querySelectorAll("form[data-privacy]");
    Array.prototype.forEach.call(forms, function (f) {
      var cb = f.querySelector("[data-privacy-box]");
      if (!cb) {
        var at = f.querySelector("[data-privacy-at]") || f.querySelector("[type=submit]");
        var w = document.createElement("label"); w.className = "ankal-pv";
        w.innerHTML = '<input type="checkbox" data-privacy-box> <span>קראתי ואני מסכים/ה ל<a href="' + POLICY + '" target="_blank" rel="noopener">מדיניות הפרטיות</a></span>';
        var e = document.createElement("div"); e.className = "ankal-pv-err"; e.textContent = "כדי לשלוח צריך לאשר את מדיניות הפרטיות";
        if (at && at.parentNode) { at.parentNode.insertBefore(w, at); at.parentNode.insertBefore(e, at); } else { f.appendChild(w); f.appendChild(e); }
        cb = w.querySelector("input");
        cb.addEventListener("change", function () { if (cb.checked) e.classList.remove("on"); });
      }
    });
  }
  /* שלב הלכידה — רץ לפני ה-onsubmit של הטופס עצמו */
  window.addEventListener("submit", function (ev) {
    var f = ev.target; if (!f || !f.hasAttribute || !f.hasAttribute("data-privacy")) return;
    var cb = f.querySelector("[data-privacy-box]"); if (!cb || cb.checked) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    var e = f.querySelector(".ankal-pv-err"); if (e) e.classList.add("on");
    try { cb.focus(); } catch (x) { }
  }, true);
  /* טפסים שנבנים אחרי הטעינה (חלונות קופצים) מקבלים את התיבה דרך window.ankalPrivacyBoxes() */
  window.ankalPrivacyBoxes = boxes;
  function go() { css(); boxes(); banner(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
