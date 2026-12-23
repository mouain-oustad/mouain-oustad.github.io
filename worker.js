/* يخدم ملف التحقق لتطبيق أندرويد، وملفات التحميل (wj-* و tw-*) من الحزم، وباقي الملفات كأصول ثابتة */
const ASSETLINKS = [{
  relation: ["delegate_permission/common.handle_all_urls"],
  target: {
    namespace: "android_app",
    package_name: "com.mouinoustad.app",
    sha256_cert_fingerprints: ["39:82:FD:DC:EF:B1:A5:33:E8:E1:EA:38:A8:EC:FE:44:34:FD:5A:0C:80:91:F7:DE:7A:87:E8:C3:5F:7A:EE:35","64:60:51:55:43:89:7C:D4:69:67:8F:94:37:E1:EE:1D:4F:69:DD:7B:A9:2B:E2:E5:1F:B1:B1:11:FB:A8:67:2D","00:52:A6:A8:E7:9A:53:51:74:12:43:D6:70:28:AB:EB:F7:54:DB:9F:99:B6:29:D9:71:74:B5:5B:73:67:08:51"]
  }
}];

const TYPES = {
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  pdf: "application/pdf",
  jpg: "image/jpeg",
  png: "image/png"
};

let INDEX = null;

async function getIndex(env, origin) {
  if (!INDEX) {
    const r = await env.ASSETS.fetch(new Request(origin + "/wj-pack.json"));
    if (!r.ok) throw new Error("index missing");
    INDEX = await r.json();
  }
  return INDEX;
}

async function fromPack(request, env, name) {
  const url = new URL(request.url);
  const idx = await getIndex(env, url.origin);
  const e = idx[name];
  if (!e) return null;
  const [pack, off, len] = e;
  const packUrl = url.origin + "/wj-pack-" + pack + ".bin";
  let r = await env.ASSETS.fetch(new Request(packUrl, { headers: { Range: `bytes=${off}-${off + len - 1}` } }));
  let body;
  if (r.status === 206) {
    body = await r.arrayBuffer();
  } else if (r.ok) {
    body = (await r.arrayBuffer()).slice(off, off + len);
  } else {
    return null;
  }
  if (body.byteLength !== len) body = body.slice(0, len);
  const ext = name.split(".").pop().toLowerCase();
  const h = new Headers({
    "content-type": TYPES[ext] || "application/octet-stream",
    "cache-control": "public, max-age=86400",
    "content-length": String(len)
  });
  if (ext !== "jpg" && ext !== "png") {
    h.set("content-disposition", `attachment; filename="${name}"`);
  }
  return new Response(body, { status: 200, headers: h });
}


// ---------- خريطة الموقع: الصفحات الثابتة + الأخبار من akhbar.json ----------
const SITE = "https://mouinoustad.com/";
const STATIC_PAGES = [["about", "0.3", "2026-12-21"], ["akhbar", "0.8", "2026-12-21"], ["contact", "0.3", "2026-12-21"], ["daam-muaalaja", "0.7", "2026-12-21"], ["durus-riyada", "0.7", "2026-12-21"], ["furud-imtihanat", "0.7", "2026-12-21"], ["hisab-al-ujra", "0.9", "2026-12-21"], ["", "1.0", "2026-12-21"], ["jadhaza", "0.7", "2026-12-21"], ["khatatat-dhihniya", "0.7", "2026-12-21"], ["laihat-talamidh", "0.7", "2026-12-21"], ["maktaba", "0.8", "2026-12-21"], ["malaf-ghiyab", "0.7", "2026-12-21"], ["malaf-ustadh-sanawi", "0.7", "2026-12-21"], ["maqalat", "0.8", "2026-12-21"], ["mudhakkira-yawmiya", "0.7", "2026-12-21"], ["mulakhasat", "0.7", "2026-12-21"], ["nuqat-dawra", "0.7", "2026-12-21"], ["nuqat-haraka", "0.9", "2026-12-21"], ["privacy", "0.3", "2026-12-21"], ["shabakat-kifayat", "0.7", "2026-12-21"], ["tahmil-ayyam-wataniya", "0.7", "2026-12-21"], ["tahmil-bahth-ijtimai", "0.7", "2026-12-21"], ["tahmil-bitaqat-tilmidh", "0.7", "2026-12-21"], ["tahmil-bitaqat-ustadh", "0.7", "2026-12-21"], ["tahmil-daftar-wathaiq-tarbawiya", "0.7", "2026-12-21"], ["tahmil-dirasat-hala", "0.7", "2026-12-21"], ["tahmil-ghilaf-malaf-tarakumi", "0.7", "2026-12-21"], ["tahmil-ghilaf", "0.7", "2026-12-21"], ["tahmil-ihsa-mutaallimin", "0.7", "2026-12-21"], ["tahmil-istimal-zaman", "0.7", "2026-12-21"], ["tahmil-jadhaza-farigha", "0.7", "2026-12-21"], ["tahmil-jadwal-rukhas", "0.7", "2026-12-21"], ["tahmil-jard-mumtalakat", "0.7", "2026-12-21"], ["tahmil-khatata-farigha", "0.7", "2026-12-21"], ["tahmil-laihat-majmuat-daam", "0.7", "2026-12-21"], ["tahmil-laihat-otal", "0.7", "2026-12-21"], ["tahmil-laihat-talamidh", "0.7", "2026-12-21"], ["tahmil-liqaat-tarbawiya", "0.7", "2026-12-21"], ["tahmil-maraji", "0.7", "2026-12-21"], ["tahmil-mudhakkira-farigha", "0.7", "2026-12-21"], ["tahmil-mudhakkirat-murasalat", "0.7", "2026-12-21"], ["tahmil-muraqaba-imtihanat", "0.7", "2026-12-21"], ["tahmil-muwadaba", "0.7", "2026-12-21"], ["tahmil-nataij-furud", "0.7", "2026-12-21"], ["tahmil-qanun-dakhili", "0.7", "2026-12-21"], ["tahmil-sanawat-dirasa", "0.7", "2026-12-21"], ["tahmil-shabakat-tanqit", "0.7", "2026-12-21"], ["tahmil-shabakat-taqwim", "0.7", "2026-12-21"], ["tahmil-shabakat-tatabbu-tarl", "0.7", "2026-12-21"], ["tahmil-sijil-ghiyab", "0.7", "2026-12-21"], ["tahmil-taawuniya", "0.7", "2026-12-21"], ["tahmil-tafrigh-raiz", "0.7", "2026-12-21"], ["tahmil-takhtit-usbui", "0.7", "2026-12-21"], ["tahmil-taqrir-daam", "0.7", "2026-12-21"], ["tahmil-taqrir-nashat", "0.7", "2026-12-21"], ["tahmil-taqrir-nataij-dawra", "0.7", "2026-12-21"], ["tahmil-taqrir-tarkibi-daam", "0.7", "2026-12-21"], ["tahmil-taqrir-wahda", "0.7", "2026-12-21"], ["tahmil-tasdiq-labinat", "0.7", "2026-12-21"], ["tahmil-taslim-kutub", "0.7", "2026-12-21"], ["tahmil-tasmim-julus", "0.7", "2026-12-21"], ["tahmil-tatabbu-suuba", "0.7", "2026-12-21"], ["tahmil-tawasul-usar", "0.7", "2026-12-21"], ["tahmil-tawazi-sanawiya", "0.7", "2026-12-21"], ["taqarir-anshita", "0.7", "2026-12-21"], ["taqarir-nataij", "0.7", "2026-12-21"], ["tarqiya", "0.9", "2026-12-21"], ["taqaudi", "0.9", "2026-12-21"], ["tarl", "0.7", "2026-12-21"], ["terms", "0.3", "2026-12-21"], ["wathaiq-jahiza", "0.9", "2026-12-21"], ["wathaiq-tarbawiya", "0.7", "2026-12-21"],["furudi", "0.9", "2026-12-22"],["mulakhasati", "0.9", "2026-12-23"],["mulakhas-dawra-1-mustawa-1", "0.8", "2026-12-23"],["mulakhas-dawra-2-mustawa-1", "0.8", "2026-12-23"],["mulakhas-dawra-1-mustawa-2", "0.8", "2026-12-23"],["mulakhas-dawra-2-mustawa-2", "0.8", "2026-12-23"],["mulakhas-dawra-1-mustawa-3", "0.8", "2026-12-23"],["mulakhas-dawra-2-mustawa-3", "0.8", "2026-12-23"],["mulakhas-dawra-1-mustawa-4", "0.8", "2026-12-23"],["mulakhas-dawra-2-mustawa-4", "0.8", "2026-12-23"],["mulakhas-dawra-1-mustawa-5", "0.8", "2026-12-23"],["mulakhas-dawra-2-mustawa-5", "0.8", "2026-12-23"],["mulakhas-dawra-1-mustawa-6", "0.8", "2026-12-23"],["mulakhas-dawra-2-mustawa-6", "0.8", "2026-12-23"],["dalil-furudi", "0.7", "2026-12-22"],["dalil-ujra-atr", "0.7", "2026-12-22"],["dalil-taqaudi-tarqiya", "0.7", "2026-12-22"],["maqalat", "0.8", "2026-12-22"],["fard-1-dawra-1-mustawa-1", "0.8", "2026-12-22"],["fard-2-dawra-1-mustawa-1", "0.8", "2026-12-22"],["fard-1-dawra-2-mustawa-1", "0.8", "2026-12-22"],["fard-2-dawra-2-mustawa-1", "0.8", "2026-12-22"],["fard-1-dawra-1-mustawa-2", "0.8", "2026-12-22"],["fard-2-dawra-1-mustawa-2", "0.8", "2026-12-22"],["fard-1-dawra-2-mustawa-2", "0.8", "2026-12-22"],["fard-2-dawra-2-mustawa-2", "0.8", "2026-12-22"],["fard-1-dawra-1-mustawa-3", "0.8", "2026-12-22"],["fard-2-dawra-1-mustawa-3", "0.8", "2026-12-22"],["fard-1-dawra-2-mustawa-3", "0.8", "2026-12-22"],["fard-2-dawra-2-mustawa-3", "0.8", "2026-12-22"],["fard-1-dawra-1-mustawa-4", "0.8", "2026-12-22"],["fard-2-dawra-1-mustawa-4", "0.8", "2026-12-22"],["fard-1-dawra-2-mustawa-4", "0.8", "2026-12-22"],["fard-2-dawra-2-mustawa-4", "0.8", "2026-12-22"],["fard-1-dawra-1-mustawa-5", "0.8", "2026-12-22"],["fard-2-dawra-1-mustawa-5", "0.8", "2026-12-22"],["fard-1-dawra-2-mustawa-5", "0.8", "2026-12-22"],["fard-2-dawra-2-mustawa-5", "0.8", "2026-12-22"],["fard-1-dawra-1-mustawa-6", "0.8", "2026-12-22"],["fard-2-dawra-1-mustawa-6", "0.8", "2026-12-22"],["fard-1-dawra-2-mustawa-6", "0.8", "2026-12-22"],["fard-2-dawra-2-mustawa-6", "0.8", "2026-12-22"]];
function xmlEsc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
async function sitemap(request, env) {
  let news = [];
  try {
    const r = await env.ASSETS.fetch(new Request(new URL("/akhbar.json", request.url)));
    if (r.ok) news = await r.json();
  } catch (e) {}
  let x = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  for (const [s, p, d] of STATIC_PAGES) x += "<url><loc>" + SITE + xmlEsc(s) + "</loc><lastmod>" + d + "</lastmod><priority>" + p + "</priority></url>\n";
  for (const n of (news || [])) {
    if (!n || !n.file) continue;
    const d = String(n.upd || n.date || "").slice(0, 10);
    x += "<url><loc>" + SITE + xmlEsc(String(n.file).replace(/\.html$/, "")) + "</loc>" + (d ? "<lastmod>" + d + "</lastmod>" : "") + "<priority>0.6</priority></url>\n";
  }
  return new Response(x + "</urlset>\n", { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=1800" } });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    if (path === "/.well-known/assetlinks.json") {
      return new Response(JSON.stringify(ASSETLINKS), {
        headers: { "content-type": "application/json", "cache-control": "public, max-age=3600" }
      });
    }
    if (path === "/sitemap.xml") return sitemap(request, env);
    const m = path.match(/^\/((?:wj|tw)-[A-Za-z0-9._-]+\.(?:docx|xlsx|pdf|jpg|png))$/);
    if (m && !m[1].startsWith("wj-pack")) {
      const cache = caches.default;
      const key = new Request(url.origin + path);
      const hit = await cache.match(key);
      if (hit) return hit;
      try {
        const res = await fromPack(request, env, m[1]);
        if (res) {
          ctx.waitUntil(cache.put(key, res.clone()));
          return res;
        }
      } catch (err) {
        /* ننتقل إلى الأصول العادية */
      }
    }
    return env.ASSETS.fetch(request);
  }
};
