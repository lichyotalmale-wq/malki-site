/**
 * Netlify Edge Function – dl.lichyotalmale.co.il – כתובת של הדומיין שלך שמעבירה בקשות למערכת הדיוור (Apps Script).
 * כך פיקסל הפתיחות, ההסרה בלחיצה אחת והטפסים באתר יוצאים מהדומיין שלך ולא מכתובת של גוגל
 * (חשוב לקוראות עם נטפרי / אתרוג).
 * אין כאן שום סוד: כתובת ה-Web App ציבורית ממילא.
 */
const APP = 'https://script.google.com/macros/s/AKfycbz3rMYCIxHQuo4hkiiHKEVAuQ_nszwJBhccpDOiPMbiR5OxadIP7Lf-8mfIM1ImYFCKOQ/exec';
// פיקסל שקוף 1x1
const GIF = Uint8Array.from(atob('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'), c => c.charCodeAt(0));
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' };

export default async (request, context) => {
  const ctx = { waitUntil: p => { try { context.waitUntil(p); } catch (e) {} } };
  {
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    if (request.method !== 'GET' && request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
    // תמונות מהדרייב דרך הדומיין שלך: /img/<מזהה קובץ>  (הקובץ צריך להיות משותף לכל מי שיש לו קישור, כמו היום)
    const im = url.pathname.match(/^\/img\/([\w-]{20,})(?:\.\w+)?$/);
    if (im && request.method === 'GET') {
      const r = await fetch('https://drive.google.com/thumbnail?id=' + im[1] + '&sz=w1600', { redirect: 'follow' });
      const ct = r.headers.get('Content-Type') || '';
      if (!r.ok || !/^image\//.test(ct)) return new Response('Not found', { status: 404 });
      return new Response(r.body, { headers: { 'Content-Type': ct, 'Cache-Control': 'public, max-age=86400', 'Netlify-CDN-Cache-Control': 'public, max-age=86400' } });
    }
    const target = APP + url.search;
    const a = url.searchParams.get('a') || '';

    // פתיחה: מחזירים מיד תמונה שקופה, והרישום נעשה ברקע
    if (request.method === 'GET' && a === 'o') {
      ctx.waitUntil(fetch(target, { redirect: 'follow' }).catch(() => {}));
      return new Response(GIF, { headers: { 'Content-Type': 'image/gif', 'Cache-Control': 'no-store, max-age=0' } });
    }
    // דף ההעדפות: לדף שבאתר (מהדומיין שלך), שמדבר עם המערכת דרך הכתובת הזו
    if (request.method === 'GET' && a === 'u' && !url.searchParams.get('c') && url.searchParams.get('f') !== 'j') {
      const q = new URLSearchParams({ t: url.searchParams.get('t') || '', m: url.searchParams.get('m') || '' });
      return Response.redirect('https://lichyotalmale.co.il/prefs.html?' + q.toString(), 302);
    }
    // דפים מלאים של המערכת (העדפות / הרשמה מחדש / כפתורי סיכום ההסרות): גוגל מציגה אותם רק מהכתובת שלה
    if (request.method === 'GET' && ['u', 'r', 'rx', 'ui'].includes(a) && url.searchParams.get('f') !== 'j') {
      return Response.redirect(target, 302);
    }
    // כל השאר (טפסים, נתונים בפורמט JSON, הסרה בלחיצה אחת): מעבירים ומחזירים את התשובה
    const init = { method: request.method, redirect: 'follow', headers: {} };
    if (request.method === 'POST') {
      init.body = await request.arrayBuffer();
      const ct = request.headers.get('Content-Type'); if (ct) init.headers['Content-Type'] = ct;
    }
    try {
      const r = await fetch(target, init);
      const h = new Headers(CORS);
      h.set('Content-Type', r.headers.get('Content-Type') || 'text/plain; charset=utf-8');
      h.set('Cache-Control', 'no-store');
      return new Response(await r.arrayBuffer(), { status: r.status, headers: h });
    } catch (e) {
      return new Response(JSON.stringify({ ok: false, error: 'proxy' }), { status: 502, headers: Object.assign({ 'Content-Type': 'application/json' }, CORS) });
    }
  }
};
