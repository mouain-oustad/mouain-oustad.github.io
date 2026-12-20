/* يخدم ملف التحقق لتطبيق أندرويد، وملفات التحميل (wj-* و tw-*) من الحزم، وباقي الملفات كأصول ثابتة */
const ASSETLINKS = [{
  relation: ["delegate_permission/common.handle_all_urls"],
  target: {
    namespace: "android_app",
    package_name: "com.mouinoustad.app",
    sha256_cert_fingerprints: ["REPLACE_WITH_SHA256_FINGERPRINT"]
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

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    if (path === "/.well-known/assetlinks.json") {
      return new Response(JSON.stringify(ASSETLINKS), {
        headers: { "content-type": "application/json", "cache-control": "public, max-age=3600" }
      });
    }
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
