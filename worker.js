/* يخدم ملف التحقق الذي يربط تطبيق أندرويد بالموقع، وباقي الملفات تُخدم كأصول ثابتة */
const ASSETLINKS = [{
  relation: ["delegate_permission/common.handle_all_urls"],
  target: {
    namespace: "android_app",
    package_name: "com.mouinoustad.app",
    sha256_cert_fingerprints: ["REPLACE_WITH_SHA256_FINGERPRINT"]
  }
}];
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/.well-known/assetlinks.json") {
      return new Response(JSON.stringify(ASSETLINKS), {
        headers: { "content-type": "application/json", "cache-control": "public, max-age=3600" }
      });
    }
    return env.ASSETS.fetch(request);
  }
};
