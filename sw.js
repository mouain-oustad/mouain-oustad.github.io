/* يعمل التطبيق دون إنترنت مع تحديث موثوق للنسخة المخزنة */
const CACHE = 'mouin-v271';
const REM_CACHE = 'mouin-rem';
const CORE = ['./', './manifest.webmanifest', './privacy', './about', './contact', './terms', './ft.js', './ministry-logo.jpg', './icon-192.png', './icon-512.png', './maskable-192.png', './maskable-512.png', './apple-touch-icon.png'];
const APP_URL = new URL('./index.html', self.registration.scope).href;
const ROOT_PATH = new URL('./', self.registration.scope).pathname;
const APP_PATH = new URL('./index.html', self.registration.scope).pathname;
self.addEventListener('install', event => {
  event.waitUntil((async () => { const cache = await caches.open(CACHE);
    await Promise.all(CORE.map(async u => { const r = await clean(await fetch(u, {cache: 'reload'})); if (!r.ok) throw new Error(u); await cache.put(u, r.clone()); if (u === './') await cache.put(APP_URL, r.clone()); }));
    await self.skipWaiting(); })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => { const keys = await caches.keys(); await Promise.all(keys.filter(key => key.startsWith('mouin-') && key !== CACHE && key !== REM_CACHE).map(key => caches.delete(key))); await self.clients.claim(); })());
});
/* Cloudflare يحوّل a.html إلى a؛ الاستجابة المحوَّلة لا تُقبل في التنقل، فنعيد بناءها */
async function clean(r) { if (!r || !r.redirected) return r; const b = await r.blob(); return new Response(b, {status: r.status, statusText: r.statusText, headers: r.headers}); }
async function refreshNavigation(req, cache) {
  const response = await clean(await fetch(req.url, {cache: 'no-store', credentials: 'same-origin'}));
  if (response && response.ok && (response.headers.get('content-type') || '').includes('text/html')) {
    const url = new URL(req.url);
    await cache.put(req, response.clone());
    if (url.origin === self.location.origin && (url.pathname === ROOT_PATH || url.pathname === APP_PATH)) {
      await cache.put(APP_URL, response.clone());
      await cache.put(new URL('./', self.registration.scope).href, response.clone());
    }
  }
  return response;
}
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (/googlesyndication|doubleclick|googleads|adservice|googletagmanager|google-analytics|analytics\.google/.test(url.hostname)) return;
  if (url.pathname.indexOf('/data/') > -1 || url.hostname === 'api.github.com') return;
  if (/\/(akhbar\.json|nashr\.html|nashr\.js)$/.test(url.pathname)) return;

  if (req.mode === 'navigate' && url.origin === self.location.origin) {
    /* الشبكة أولًا (حتى 3 ثوانٍ) ليرى الأستاذ آخر نسخة فورًا، ثم النسخة المخزنة عند انقطاع الاتصال */
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const net = refreshNavigation(req, cache);
      try {
        const r = await Promise.race([net, new Promise((_, j) => setTimeout(() => j(new Error('slow')), 3000))]);
        if (r && r.ok) return r;
      } catch (e) {}
      event.waitUntil(net.then(() => undefined).catch(() => undefined));
      const cached = await cache.match(req)
        || ((url.pathname === ROOT_PATH || url.pathname === APP_PATH || /^\/(raida|adiya)\/[a-z-]+\/?$/.test(url.pathname)) ? (await cache.match(APP_URL) || await cache.match(new URL('./', self.registration.scope).href)) : null);
      if (cached) return cached.redirected ? clean(cached) : cached;
      try { return await net; } catch (e) {
        return new Response('التطبيق غير متاح حالياً. اتصل بالإنترنت وافتح معين الأستاذ مرة أخرى.', {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
      }
    })());
    return;
  }

  if (url.origin === self.location.origin && /\.(js|css|json)$/.test(url.pathname)) {
    event.respondWith((async () => {
      try { const r = await fetch(req, {cache: 'no-cache'}); if (r && r.ok) { try { (await caches.open(CACHE)).put(req, r.clone()); } catch (e) {} } return r; }
      catch (e) { const hit = await caches.match(req); if (hit) return hit; throw e; }
    })());
    return;
  }
  event.respondWith((async () => {
    const hit = await caches.match(req);
    if (hit) return hit;
    const response = await fetch(req);
    if (response && response.ok && (url.origin === self.location.origin || /fonts\.(googleapis|gstatic)\.com/.test(url.hostname))) {
      try { const cache = await caches.open(CACHE); await cache.put(req, response.clone()); } catch (e) {}
    }
    return response;
  })());
});
/* ===== التذكيرات: الخادم يرسل نبضة فارغة والنص يُبنى هنا من إعدادات الأستاذ ===== */
const TXT = {
  kh: [['✨ خطاطة الغد', 'دقائق الليلة، وحصة أوضح غداً.'], ['🧭 حصة الغد', 'خطاطتك جاهزة للتحضير.'], ['📝 وقت التحضير', 'جهّز خطاطة الحصة القادمة.']],
  md: [['📒 مذكرة الغد', 'حدّد دروس الغد وأهدافها.'], ['🌙 قبل أن تنام', 'مذكرة الغد في دقائق.'], ['✅ مذكرتك اليومية', 'جهّز ما ستنجزه غداً.']],
  jd: [['🗂️ جذاذات الأسبوع', 'رتّبها الآن وابدأ بثقة.'], ['☕ تحضير الأسبوع', 'جذاذاتك في جلسة واحدة.'], ['🎯 أسبوع منظم', 'جهّز جذاذات الأسبوع القادم.']]
};
async function readRem() { try { const r = await (await caches.open(REM_CACHE)).match('rem.json'); return r ? await r.json() : null; } catch (e) { return null; } }
function nowMA() {
  const p = new Intl.DateTimeFormat('en-GB', {timeZone:'Africa/Casablanca',hour:'2-digit',minute:'2-digit',weekday:'short',hourCycle:'h23'}).formatToParts(new Date());
  const g = t => p.find(x => x.type === t).value;
  return {m:(+g('hour'))*60+(+g('minute')),d:{Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[g('weekday')]};
}
async function showRem() {
  let k=null; const st=await readRem(),n=nowMA();
  if(st&&Array.isArray(st.rem)){let best=1e9;st.rem.forEach(r=>{if(!r||!TXT[r.k]||!Array.isArray(r.d)||r.d.indexOf(n.d)<0)return;const a=String(r.t||'').split(':'),diff=Math.abs((+a[0])*60+(+a[1])-n.m);if(diff<best){best=diff;k=r.k}});if(best>90)k=null}
  const list=k?TXT[k]:null,it=list?list[Math.floor(Math.random()*list.length)]:['معين الأستاذ','لديك تذكير من معين الأستاذ.'],body=it[1];
  return self.registration.showNotification(it[0],{body,icon:'./icon-192.png',badge:'./icon-192.png',lang:'ar',dir:'rtl',tag:'mouin-'+(k||'x'),renotify:true,data:{k}});
}

/* ===== إشعارات الأخبار الجديدة: يتحقق عامل الخدمة من akhbar.json عند كل نبضة أو مزامنة دورية ===== */
async function newsState(set) {
  const c = await caches.open(REM_CACHE);
  if (set) return c.put('news.json', new Response(JSON.stringify(set)));
  try { const r = await c.match('news.json'); return r ? await r.json() : {}; } catch (e) { return {}; }
}
function cut(t, n) { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1).trim() + '…' : t; }
async function checkNews() {
  if (self.Notification && Notification.permission !== 'granted') return;
  const st = await newsState(); if (st.off) return;
  let list; try { list = await (await fetch('./akhbar.json', {cache: 'no-store'})).json(); } catch (e) { return; }
  if (!Array.isArray(list) || !list.length) return;
  list = list.slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const last = st.last || '';
  await newsState(Object.assign({}, st, {last: list[0].date}));
  if (!last) return;                                   // أول تشغيل: لا نرسل الأخبار القديمة
  const fresh = list.filter(x => String(x.date) > last);
  if (!fresh.length) return;
  if (fresh.length > 2) {
    return self.registration.showNotification('📰 ' + fresh.length + ' مستجدات جديدة', {body: cut(fresh[0].title, 70), icon: './icon-192.png', badge: './icon-192.png', lang: 'ar', dir: 'rtl', tag: 'mouin-news', data: {url: './akhbar'}});
  }
  for (const x of fresh.reverse()) {
    await self.registration.showNotification('📰 ' + cut(x.title, 60), {
      body: cut(x.sum || x.txt, 90), icon: './icon-192.png', badge: './icon-192.png', image: x.img ? './' + x.img : undefined,
      lang: 'ar', dir: 'rtl', tag: 'news-' + x.id, data: {url: './' + String(x.file || '').replace(/\.html$/, '')},
      actions: [{action: 'read', title: 'اقرأ الخبر'}]
    });
  }
}
self.addEventListener('periodicsync', event => { if (event.tag === 'mouin-news') event.waitUntil(checkNews()); });
self.addEventListener('message', event => { const d = event.data || {}; if (d.t === 'news-on') event.waitUntil(newsState().then(st => { delete st.off; return newsState(st); }).then(() => checkNews())); if (d.t === 'news-off') event.waitUntil(newsState({off: 1})); });
self.addEventListener('push',event=>{event.waitUntil(Promise.all([showRem(),checkNews()]))});
self.addEventListener('notificationclick',event=>{event.notification.close();const u=(event.notification.data&&event.notification.data.url)||'./';event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{if(u==='./'){for(const c of cs){if('focus'in c)return c.focus()}}return self.clients.openWindow(u)}))});
