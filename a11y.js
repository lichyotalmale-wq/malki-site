/* תפריט נגישות – מלכי אלפרוביץ
 * כפתור קבוע בצד ימין למטה. ההגדרות נשמרות בדפדפן של הגולשת.
 * מקלדת: Tab מגיע לכפתור, Enter פותח, Esc סוגר. */
(function () {
  if (window.__a11yLoaded) return; window.__a11yLoaded = true;
  // מקור הגעה: קישור מסומן ?src=שם (נשמר לביקור הזה, לשאלון באתר)
  try { var srcQ = new URLSearchParams(location.search).get('src'); if (srcQ) sessionStorage.setItem('src', srcQ.slice(0, 60)); } catch (e) {}
  var KEY = 'a11y_prefs';
  var opts = [
    { id: 'big',      label: 'הגדלת טקסט',        ic: 'א+' },
    { id: 'bigger',   label: 'הגדלה נוספת',        ic: 'א++' },
    { id: 'contrast', label: 'ניגודיות גבוהה',     ic: '◐' },
    { id: 'gray',     label: 'גווני אפור',          ic: '▦' },
    { id: 'links',    label: 'הדגשת קישורים',       ic: '🔗' },
    { id: 'font',     label: 'גופן קריא',           ic: 'Aa' },
    { id: 'spacing',  label: 'ריווח שורות',         ic: '↕' },
    { id: 'still',    label: 'עצירת אנימציות',      ic: '⏸' },
    { id: 'cursor',   label: 'סמן עכבר גדול',       ic: '➤' }
  ];
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { state = {}; }

  var css = '' +
    '#a11y-btn{position:fixed;right:16px;bottom:16px;z-index:2147483000;width:52px;height:52px;border-radius:50%;border:3px solid #fff;background:#1B5FA8;color:#fff;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;padding:0}' +
    '#a11y-btn:focus-visible,#a11y-panel button:focus-visible,#a11y-panel a:focus-visible{outline:3px solid #FFB300;outline-offset:2px}' +
    '#a11y-btn svg{width:30px;height:30px;fill:#fff}' +
    '#a11y-panel{position:fixed;right:16px;bottom:78px;z-index:2147483000;width:290px;max-width:calc(100vw - 32px);max-height:calc(100vh - 100px);overflow:auto;background:#fff;color:#222;border-radius:14px;box-shadow:0 6px 28px rgba(0,0,0,.28);font-family:Arial,sans-serif;font-size:16px;direction:rtl;text-align:right;display:none}' +
    '#a11y-panel.open{display:block}' +
    '#a11y-panel h2{margin:0;padding:14px 16px;font-size:18px;background:#1B5FA8;color:#fff;border-radius:14px 14px 0 0;display:flex;justify-content:space-between;align-items:center}' +
    '#a11y-panel h2 button{background:none;border:0;color:#fff;font-size:22px;cursor:pointer;line-height:1;padding:2px 6px}' +
    '#a11y-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:12px}' +
    '#a11y-grid button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 6px;border:2px solid #d6dde6;border-radius:10px;background:#f6f8fb;color:#222;font:inherit;font-size:14px;cursor:pointer;min-height:64px}' +
    '#a11y-grid button[aria-pressed=true]{border-color:#1B5FA8;background:#e3eefb;font-weight:bold}' +
    '#a11y-grid .ic{font-size:20px;line-height:1}' +
    '#a11y-foot{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:4px 12px 14px}' +
    '#a11y-foot button{font:inherit;font-size:15px;padding:8px 14px;border-radius:8px;border:2px solid #1B5FA8;background:#fff;color:#1B5FA8;cursor:pointer}' +
    '#a11y-foot a{color:#1B5FA8;font-size:15px}' +
    /* האפשרויות עצמן */
    'html.a11y-big{font-size:115%!important}html.a11y-big body{zoom:1.12}' +
    'html.a11y-bigger{font-size:130%!important}html.a11y-bigger body{zoom:1.25}' +
    'html.a11y-contrast body>*:not(#a11y-root){filter:contrast(1.45)}' +
    'html.a11y-gray body>*:not(#a11y-root){filter:grayscale(1)}' +
    'html.a11y-contrast.a11y-gray body>*:not(#a11y-root){filter:grayscale(1) contrast(1.45)}' +
    'html.a11y-links a{text-decoration:underline!important;text-underline-offset:3px;outline:2px solid #FFB300!important;outline-offset:1px}' +
    'html.a11y-font body,html.a11y-font body *:not(#a11y-root):not(#a11y-root *){font-family:Arial,Helvetica,sans-serif!important;letter-spacing:.02em}' +
    'html.a11y-spacing body *:not(#a11y-root *){line-height:1.9!important;word-spacing:.12em}' +
    'html.a11y-still *,html.a11y-still *:before,html.a11y-still *:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}' +
    'html.a11y-cursor,html.a11y-cursor *{cursor:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2740%27 height=%2740%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27M4 2l16 9-7 2-3 7z%27 fill=%27black%27 stroke=%27white%27 stroke-width=%271.5%27/%3E%3C/svg%3E") 4 2,auto!important}' +
    '#a11y-root,#a11y-root *{zoom:1!important}' +
    '@media print{#a11y-root{display:none}}';

  function apply() {
    var h = document.documentElement;
    opts.forEach(function (o) { h.classList.toggle('a11y-' + o.id, !!state[o.id]); });
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    var g = document.getElementById('a11y-grid');
    if (g) Array.prototype.forEach.call(g.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', state[b.dataset.id] ? 'true' : 'false'); });
  }

  function build() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var root = document.createElement('div'); root.id = 'a11y-root';
    root.innerHTML =
      '<button id="a11y-btn" type="button" aria-label="תפריט נגישות" aria-expanded="false" aria-controls="a11y-panel" title="נגישות">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4" r="2"/><path d="M20 8.5l-5.5 1V21h-2v-5.5h-1V21h-2V9.5L4 8.5l.4-2L12 8l7.6-1.5z"/></svg></button>' +
      '<div id="a11y-panel" role="dialog" aria-modal="false" aria-labelledby="a11y-title" dir="rtl">' +
      '<h2 id="a11y-title">תפריט נגישות <button type="button" id="a11y-close" aria-label="סגירת תפריט הנגישות">×</button></h2>' +
      '<div id="a11y-grid">' + opts.map(function (o) {
        return '<button type="button" data-id="' + o.id + '" aria-pressed="false"><span class="ic" aria-hidden="true">' + o.ic + '</span>' + o.label + '</button>';
      }).join('') + '</div>' +
      '<div id="a11y-foot"><button type="button" id="a11y-reset">איפוס</button><a href="/accessibility.html">הצהרת נגישות</a></div></div>';
    document.body.appendChild(root);
    var btn = document.getElementById('a11y-btn'), panel = document.getElementById('a11y-panel');
    function setOpen(v) {
      panel.classList.toggle('open', v); btn.setAttribute('aria-expanded', v ? 'true' : 'false');
      if (v) { var f = panel.querySelector('#a11y-grid button'); if (f) f.focus(); } else btn.focus();
    }
    btn.addEventListener('click', function () { setOpen(!panel.classList.contains('open')); });
    document.getElementById('a11y-close').addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('open')) setOpen(false); });
    document.getElementById('a11y-grid').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var id = b.dataset.id; state[id] = !state[id];
      if (id === 'big' && state.big) state.bigger = false;
      if (id === 'bigger' && state.bigger) state.big = false;
      apply();
    });
    document.getElementById('a11y-reset').addEventListener('click', function () { state = {}; apply(); });
    apply();
  }
  // מחילות את ההגדרות מיד (לפני שהדף מופיע), והכפתור נבנה כשהדף מוכן
  try { opts.forEach(function (o) { if (state[o.id]) document.documentElement.classList.add('a11y-' + o.id); }); } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
