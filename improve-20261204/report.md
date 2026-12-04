# דוח שיפור — אנק״ל 2.0 — 2026-12-04

## ממצאים
- `src/index.html`: lang="he", dir="rtl", viewport, description, theme-color, title — כולם תקינים.
- `src/404.html` קיים (עברית, RTL) — חסר theme-color.
- `src/privacy.html` — חסר theme-color.
- `src/terms.html` — חסרים meta description ו-theme-color; viewport בלי initial-scale.
- `src/YAEZRA/index.html` — viewport ו-title תקינים.
- `node --check` על כל קבצי JS ב-`src/` — ללא שגיאות.
- קישורים/סקריפטים יחסיים ב-HTML — כולם מצביעים לקבצים קיימים (הנתיבים המוחלטים `/style.css`, `/favicon.png`, `/privacy.js` קיימים ב-`src/`).

## מה בוצע (commit f438b2c)
- `terms.html`: הוספת meta description, theme-color (#101827 כמו בדף הראשי), initial-scale=1 ב-viewport.
- `404.html`, `privacy.html`: הוספת theme-color.
- לא נגענו בלוגיקה, בנתונים או בעיצוב.

## מה נותר
- `terms.html` הוא קובץ של שורה אחת ללא favicon, ללא nagish.js וללא og tags — לשקול להתאים למבנה של privacy.html.
- `YAEZRA/index.html`: לבדוק אם רצוי meta description (דף פנימי — ייתכן שלא, בכוונה).
- לא נבדקו הפונקציות ב-`netlify/functions` ולא `main.js`/`preload.js` של תוכנת Windows.

## איך חוזרים אחורה
- תג גיבוי על main לפני השינויים: `backup-before-improve-20261204`.
- כל השינויים בענף `claude/improve-ankal-20261204` בלבד; הענף לא מוזג ל-main ולא פורסם לאתר.
- לביטול מלא: למחוק את הענף. לשחזור main למצב התג (אם ימוזג בעתיד): `git reset --hard backup-before-improve-20261204`.
