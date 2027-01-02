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
    h.set("x-robots-tag", "noindex, nofollow");
  }
  return new Response(body, { status: 200, headers: h });
}


// ---------- خريطة الموقع: الصفحات الثابتة + الأخبار من akhbar.json ----------
const SITE = "https://mouinoustad.com/";
const STATIC_PAGES = [["about", "0.3", "2026-12-27"], ["akhbar", "0.8", "2026-12-27"], ["contact", "0.3", "2026-12-21"], ["daam-muaalaja", "0.8", "2026-12-27"], ["durus-riyada", "0.8", "2026-12-26"], ["furud-imtihanat", "0.8", "2026-12-27"], ["hisab-al-ujra", "0.9", "2026-12-21"], ["", "1.0", "2026-12-27"], ["jadhaza", "0.8", "2026-12-27"], ["khatatat-dhihniya", "0.8", "2026-12-27"], ["laihat-talamidh", "0.8", "2026-12-27"], ["maktaba", "0.8", "2026-12-21"], ["malaf-ghiyab", "0.8", "2026-12-27"], ["malaf-ustadh-sanawi", "0.8", "2026-12-26"], ["maqalat", "0.8", "2026-12-21"], ["mudhakkira-yawmiya", "0.8", "2026-12-27"], ["mulakhasat", "0.8", "2026-12-27"], ["nuqat-dawra", "0.8", "2026-12-27"], ["nuqat-haraka", "0.9", "2026-12-21"], ["privacy", "0.3", "2026-12-21"], ["shabakat-kifayat", "0.8", "2026-12-27"], ["tahmil-ayyam-wataniya", "0.7", "2026-12-21"], ["tahmil-bahth-ijtimai", "0.7", "2026-12-21"], ["tahmil-bitaqat-tilmidh", "0.7", "2026-12-21"], ["tahmil-bitaqat-ustadh", "0.7", "2026-12-21"], ["tahmil-daftar-wathaiq-tarbawiya", "0.7", "2026-12-21"], ["tahmil-dirasat-hala", "0.7", "2026-12-21"], ["tahmil-ghilaf-malaf-tarakumi", "0.7", "2026-12-21"], ["tahmil-ghilaf", "0.7", "2026-12-21"], ["tahmil-ihsa-mutaallimin", "0.7", "2026-12-21"], ["tahmil-istimal-zaman", "0.7", "2026-12-21"], ["tahmil-jadhaza-farigha", "0.7", "2026-12-21"], ["tahmil-jadwal-rukhas", "0.7", "2026-12-21"], ["tahmil-jard-mumtalakat", "0.7", "2026-12-21"], ["tahmil-khatata-farigha", "0.7", "2026-12-21"], ["tahmil-laihat-majmuat-daam", "0.7", "2026-12-21"], ["tahmil-laihat-otal", "0.7", "2026-12-21"], ["tahmil-laihat-talamidh", "0.7", "2026-12-21"], ["tahmil-liqaat-tarbawiya", "0.7", "2026-12-21"], ["tahmil-maraji", "0.7", "2026-12-21"], ["tahmil-mudhakkira-farigha", "0.7", "2026-12-21"], ["tahmil-mudhakkirat-murasalat", "0.7", "2026-12-21"], ["tahmil-muraqaba-imtihanat", "0.7", "2026-12-21"], ["tahmil-muwadaba", "0.7", "2026-12-21"], ["tahmil-nataij-furud", "0.7", "2026-12-21"], ["tahmil-qanun-dakhili", "0.7", "2026-12-21"], ["tahmil-sanawat-dirasa", "0.7", "2026-12-21"], ["tahmil-shabakat-tanqit", "0.7", "2026-12-21"], ["tahmil-shabakat-taqwim", "0.7", "2026-12-21"], ["tahmil-shabakat-tatabbu-tarl", "0.7", "2026-12-21"], ["tahmil-sijil-ghiyab", "0.7", "2026-12-21"], ["tahmil-taawuniya", "0.7", "2026-12-21"], ["tahmil-tafrigh-raiz", "0.7", "2026-12-21"], ["tahmil-takhtit-usbui", "0.7", "2026-12-21"], ["tahmil-taqrir-daam", "0.7", "2026-12-21"], ["tahmil-taqrir-nashat", "0.7", "2026-12-21"], ["tahmil-taqrir-nataij-dawra", "0.7", "2026-12-21"], ["tahmil-taqrir-tarkibi-daam", "0.7", "2026-12-21"], ["tahmil-taqrir-wahda", "0.7", "2026-12-21"], ["tahmil-tasdiq-labinat", "0.7", "2026-12-21"], ["tahmil-taslim-kutub", "0.7", "2026-12-21"], ["tahmil-tasmim-julus", "0.7", "2026-12-21"], ["tahmil-tatabbu-suuba", "0.7", "2026-12-21"], ["tahmil-tawasul-usar", "0.7", "2026-12-21"], ["tahmil-tawazi-sanawiya", "0.7", "2026-12-21"], ["taqarir-anshita", "0.8", "2026-12-27"], ["taqarir-nataij", "0.8", "2026-12-27"], ["tarqiya", "0.9", "2026-12-21"], ["taqaudi", "0.9", "2026-12-21"], ["tarl", "0.8", "2026-12-27"], ["terms", "0.3", "2026-12-21"], ["wathaiq-jahiza", "0.9", "2026-12-21"], ["wathaiq-tarbawiya", "0.7", "2026-12-27"],["furudi", "0.9", "2026-12-22"],["mulakhasati", "0.9", "2026-12-23"],["mulakhas-dawra-1-mustawa-1", "0.8", "2026-12-23"],["mulakhas-dawra-2-mustawa-1", "0.8", "2026-12-23"],["mulakhas-dawra-1-mustawa-2", "0.8", "2026-12-23"],["mulakhas-dawra-2-mustawa-2", "0.8", "2026-12-23"],["mulakhas-dawra-1-mustawa-3", "0.8", "2026-12-23"],["mulakhas-dawra-2-mustawa-3", "0.8", "2026-12-23"],["mulakhas-dawra-1-mustawa-4", "0.8", "2026-12-23"],["mulakhas-dawra-2-mustawa-4", "0.8", "2026-12-23"],["mulakhas-dawra-1-mustawa-5", "0.8", "2026-12-23"],["mulakhas-dawra-2-mustawa-5", "0.8", "2026-12-23"],["mulakhas-dawra-1-mustawa-6", "0.8", "2026-12-23"],["mulakhas-dawra-2-mustawa-6", "0.8", "2026-12-23"],["dalil-furudi", "0.7", "2026-12-22"],["dalil-ujra-atr", "0.7", "2026-12-22"],["dalil-taqaudi-tarqiya", "0.7", "2026-12-22"],["maqalat", "0.8", "2026-12-27"],["mubarayat-tawjih", "0.9", "2026-12-28"],["mubarayat-taftish", "0.9", "2026-12-28"],["mubarayat-ulum", "0.9", "2026-12-28"],["mubarayat-tarbiya", "0.9", "2026-12-28"],["mubarayat-didactique-mihani", "0.9", "2026-12-28"],["mubarayat-didactique-taftish", "0.9", "2026-12-28"],["mubarayat-wadiya", "0.9", "2026-12-28"],["mubarayat-qiyada", "0.9", "2026-12-28"],["mubarayat-mashrou", "0.9", "2027-01-02"],["mubarayat-maarif-arabiya", "0.8", "2026-12-28"],["mubarayat-maarif-ulum", "0.8", "2026-12-28"],["mubarayat-maarif-faransiya", "0.8", "2026-12-28"],["mubarayat-maarif-riyadiyat", "0.8", "2026-12-28"],["mubarayat-idara", "0.9", "2026-12-28"],["mubarayat-mihani", "0.9", "2026-12-28"],["mubarayat", "0.9", "2026-12-28"],["taqrir-marhala", "0.8", "2026-12-27"],["taqrir-wahda", "0.8", "2026-12-27"],["shabakat-tanqit", "0.8", "2026-12-27"],["fard-1-dawra-1-mustawa-1", "0.8", "2026-12-22"],["fard-2-dawra-1-mustawa-1", "0.8", "2026-12-22"],["fard-1-dawra-2-mustawa-1", "0.8", "2026-12-22"],["fard-2-dawra-2-mustawa-1", "0.8", "2026-12-22"],["fard-1-dawra-1-mustawa-2", "0.8", "2026-12-22"],["fard-2-dawra-1-mustawa-2", "0.8", "2026-12-22"],["fard-1-dawra-2-mustawa-2", "0.8", "2026-12-22"],["fard-2-dawra-2-mustawa-2", "0.8", "2026-12-22"],["fard-1-dawra-1-mustawa-3", "0.8", "2026-12-22"],["fard-2-dawra-1-mustawa-3", "0.8", "2026-12-22"],["fard-1-dawra-2-mustawa-3", "0.8", "2026-12-22"],["fard-2-dawra-2-mustawa-3", "0.8", "2026-12-22"],["fard-1-dawra-1-mustawa-4", "0.8", "2026-12-22"],["fard-2-dawra-1-mustawa-4", "0.8", "2026-12-22"],["fard-1-dawra-2-mustawa-4", "0.8", "2026-12-22"],["fard-2-dawra-2-mustawa-4", "0.8", "2026-12-22"],["fard-1-dawra-1-mustawa-5", "0.8", "2026-12-22"],["fard-2-dawra-1-mustawa-5", "0.8", "2026-12-22"],["fard-1-dawra-2-mustawa-5", "0.8", "2026-12-22"],["fard-2-dawra-2-mustawa-5", "0.8", "2026-12-22"],["fard-1-dawra-1-mustawa-6", "0.8", "2026-12-22"],["fard-2-dawra-1-mustawa-6", "0.8", "2026-12-22"],["fard-1-dawra-2-mustawa-6", "0.8", "2026-12-22"],["fard-2-dawra-2-mustawa-6", "0.8", "2026-12-22"],["hayat-madrasiya", "0.9", "2026-12-27"],["hayat-majalla", "0.9", "2026-12-27"],["hayat-tazyin", "0.9", "2026-12-27"],["hayat-nawadi", "0.9", "2026-12-27"],["hayat-taawuniya", "0.9", "2026-12-27"],["hayat-khurja-hafl", "0.9", "2026-12-27"],["hayat-wathaiq", "0.9", "2026-12-27"],["hayat-shawahid", "0.9", "2026-12-27"],["thanawi-idadi", "0.9", "2026-12-27"],["thn-i-nuqat", "0.8", "2026-12-27"],["thn-i-furud", "0.8", "2026-12-27"],["thn-i-majlis", "0.8", "2026-12-27"],["thn-i-jadhadha", "0.8", "2026-12-27"],["thn-i-tawzi", "0.8", "2026-12-27"],["thn-i-m-arabiya", "0.8", "2026-12-27"],["thn-i-m-faransiya", "0.8", "2026-12-27"],["thn-i-m-injliziya", "0.8", "2026-12-27"],["thn-i-m-riyadiyat", "0.8", "2026-12-27"],["thn-i-m-fizyaa", "0.8", "2026-12-27"],["thn-i-m-svt", "0.8", "2026-12-27"],["thn-i-m-ijtimaiyat", "0.8", "2026-12-27"],["thn-i-m-islamiya", "0.8", "2026-12-27"],["thn-i-m-maalumiyat", "0.8", "2026-12-27"],["thn-i-m-badaniya", "0.8", "2026-12-27"],["thn-i-imtihan", "0.8", "2026-12-27"],["thanawi-taahili", "0.9", "2026-12-27"],["thn-t-nuqat", "0.8", "2026-12-27"],["thn-t-furud", "0.8", "2026-12-27"],["thn-t-majlis", "0.8", "2026-12-27"],["thn-t-jadhadha", "0.8", "2026-12-27"],["thn-t-tawzi", "0.8", "2026-12-27"],["thn-t-m-arabiya", "0.8", "2026-12-27"],["thn-t-m-faransiya", "0.8", "2026-12-27"],["thn-t-m-injliziya", "0.8", "2026-12-27"],["thn-t-m-riyadiyat", "0.8", "2026-12-27"],["thn-t-m-fizyaa", "0.8", "2026-12-27"],["thn-t-m-svt", "0.8", "2026-12-27"],["thn-t-m-ijtimaiyat", "0.8", "2026-12-27"],["thn-t-m-islamiya", "0.8", "2026-12-27"],["thn-t-m-falsafa", "0.8", "2026-12-27"],["thn-t-m-iqtisad", "0.8", "2026-12-27"],["thn-t-m-muhandis", "0.8", "2026-12-27"],["thn-t-m-maalumiyat", "0.8", "2026-12-27"],["thn-t-m-tarjama", "0.8", "2026-12-27"],["thn-t-m-badaniya", "0.8", "2026-12-27"],["thn-t-imtihan", "0.8", "2026-12-27"],["thanawi", "0.9", "2026-12-27"],["thd-ghiyab-shahri", "0.8", "2026-12-27"],["thd-laihat-talamidh", "0.8", "2026-12-27"],["thd-waraqat-nuqat", "0.8", "2026-12-27"],["thd-istimal-zaman", "0.8", "2026-12-27"],["thd-daftar-nusus", "0.8", "2026-12-27"],["thd-jadhadha", "0.8", "2026-12-27"],["thd-jadwalat-furud", "0.8", "2026-12-27"],["thd-shabakat-tashih", "0.8", "2026-12-27"],["thd-tatabbu-anshita", "0.8", "2026-12-27"],["thd-shabakat-mulahadha", "0.8", "2026-12-27"],["thd-tatabbu-wajibat", "0.8", "2026-12-27"],["thd-wasl-taslim", "0.8", "2026-12-27"],["thd-mahdar-majlis-qism", "0.8", "2026-12-27"],["thd-mahdar-majlis-talimi", "0.8", "2026-12-27"],["thd-mahdar-liqa-aba", "0.8", "2026-12-27"],["thd-taqrir-ziyara", "0.8", "2026-12-27"],["thd-bitaqat-tatabbu", "0.8", "2026-12-27"],["thd-mashru-shakhsi", "0.8", "2026-12-27"],["thd-majmuat", "0.8", "2026-12-27"],["thd-qanun-qism", "0.8", "2026-12-27"],["thd-barnamaj-daam", "0.8", "2026-12-27"],["thd-bitaqa-shakhsiya", "0.8", "2026-12-27"],["thd-sijil-waridat", "0.8", "2026-12-27"],["thd-ghilaf-malaf", "0.8", "2026-12-27"],["wathaiq-idariya", "0.9", "2026-12-27"],["idariya-rukhas", "0.9", "2026-12-27"],["idariya-shahadat", "0.9", "2026-12-27"],["idariya-wadiya", "0.9", "2026-12-27"],["idariya-haraka", "0.9", "2026-12-27"],["idariya-murasalat", "0.9", "2026-12-27"],["idariya-himaya", "0.9", "2026-12-27"],["wi-rukhsa-maradiya", "0.7", "2026-12-27"],["wi-rukhsa-wilada", "0.7", "2026-12-27"],["wi-rukhsa-ubuwwa", "0.7", "2026-12-27"],["wi-rukhsa-istithnaiya", "0.7", "2026-12-27"],["wi-rukhsa-idariya", "0.7", "2026-12-27"],["wi-tabrir-ghiyab", "0.7", "2026-12-27"],["wi-ishar-taghayyub", "0.7", "2026-12-27"],["wi-mahdar-istinaf", "0.7", "2026-12-27"],["wi-shahadat-amal", "0.7", "2026-12-27"],["wi-talab-shahadat-amal", "0.7", "2026-12-27"],["wi-talab-shahadat-ujra", "0.7", "2026-12-27"],["wi-bayan-khadamat", "0.7", "2026-12-27"],["wi-nuskha-milaff", "0.7", "2026-12-27"],["wi-mahdar-iltihaq", "0.7", "2026-12-27"],["wi-mahdar-dukhul", "0.7", "2026-12-27"],["wi-iltihaq-zawj", "0.7", "2026-12-27"],["wi-tabadul", "0.7", "2026-12-27"],["wi-mutabaat-dirasa", "0.7", "2026-12-27"],["wi-mughadara", "0.7", "2026-12-27"],["wi-istidaa", "0.7", "2026-12-27"],["wi-taqaud-nisbi", "0.7", "2026-12-27"],["wi-taghyir-itar", "0.7", "2026-12-27"],["wi-muraja-haraka", "0.7", "2026-12-27"],["wi-tadhallum-tarqiya", "0.7", "2026-12-27"],["wi-iadat-tartib", "0.7", "2026-12-27"],["wi-ihtisab-aqdamiya", "0.7", "2026-12-27"],["wi-risala-mudir", "0.7", "2026-12-27"],["wi-taqrir-hadith", "0.7", "2026-12-27"],["wi-taqrir-tilmidh", "0.7", "2026-12-27"],["wi-talab-adawat", "0.7", "2026-12-27"],["wi-mahdar-taslim", "0.7", "2026-12-27"],["wi-shikaya", "0.7", "2026-12-27"],["wi-taawidat-ailiya", "0.7", "2026-12-27"],["wi-hadithat-shughl", "0.7", "2026-12-27"],["wi-salaf", "0.7", "2026-12-27"],["hm-tasis-taawuniya", "0.7", "2026-12-27"],["hm-haqibat-intikhab", "0.7", "2026-12-27"],["hm-murashshahun", "0.7", "2026-12-27"],["hm-qusasat-taswit", "0.7", "2026-12-27"],["hm-mahdar-farz", "0.7", "2026-12-27"],["hm-mahdar-taawuniya", "0.7", "2026-12-27"],["hm-hasilat-taawuniya", "0.7", "2026-12-27"],["hm-laihat-munkhaditin", "0.7", "2026-12-27"],["hm-jam-tasisi", "0.7", "2026-12-27"],["hm-mithaq-nadi", "0.7", "2026-12-27"],["hm-barnamaj-nadi", "0.7", "2026-12-27"],["hm-hasilat-nadi", "0.7", "2026-12-27"],["hm-bitaqa-taqniya", "0.7", "2026-12-27"],["hm-khurja", "0.7", "2026-12-27"],["hm-barnamaj-munasabat", "0.7", "2026-12-27"],["hm-warsha-muwatana", "0.7", "2026-12-27"],["hm-warsha-bia", "0.7", "2026-12-27"],["hm-warsha-siha", "0.7", "2026-12-27"],["hm-warsha-amn", "0.7", "2026-12-27"],["hm-jard-maktaba", "0.7", "2026-12-27"],["hm-bitaqat-qiraa", "0.7", "2026-12-27"],["hm-idad-majalla", "0.7", "2026-12-27"],["hm-masuliyat", "0.7", "2026-12-27"],["hm-barnamaj-hafl", "0.7", "2026-12-27"],["hm-dawa", "0.7", "2026-12-27"],["hm-shahada", "0.7", "2026-12-27"],["hm-shahadat-tafawwuq", "0.7", "2026-12-27"],["hm-shahadat-qiraa", "0.7", "2026-12-27"],["hm-shahadat-musharaka", "0.7", "2026-12-27"],["hm-shahadat-suluk", "0.7", "2026-12-27"],["hm-shahadat-muwazaba", "0.7", "2026-12-27"],["hm-shahadat-shukr-usra", "0.7", "2026-12-27"],["hm-haqibat-nadi", "0.7", "2026-12-27"],["hm-haqibat-taawuniya", "0.7", "2026-12-27"],["hm-haqibat-khurja", "0.7", "2026-12-27"],["hm-lafitat-qism", "0.7", "2026-12-27"],["hm-masuliyat-lawha", "0.7", "2026-12-27"],["hm-ayad-milad", "0.7", "2026-12-27"],["hm-taqs", "0.7", "2026-12-27"],["hm-huruf-ar", "0.7", "2026-12-27"],["hm-huruf-fr", "0.7", "2026-12-27"],["hm-qawaid", "0.7", "2026-12-27"],["hm-ayyam-shuhur", "0.7", "2026-12-27"],["hm-jadwal-darb", "0.7", "2026-12-27"],["hm-nujum", "0.7", "2026-12-27"],["hm-rukn-qiraa", "0.7", "2026-12-27"],["hm-amaluna", "0.7", "2026-12-27"],["hm-balunat-huruf", "0.7", "2026-12-27"],["hm-mantad-abtal", "0.7", "2026-12-27"],["hm-istifham", "0.7", "2026-12-27"],["hm-ayyam-bitaqat", "0.7", "2026-12-27"],["hm-shuhur-bitaqat", "0.7", "2026-12-27"],["hm-shuhur-hijriya", "0.7", "2026-12-27"],["hm-ajalat-fusul", "0.7", "2026-12-27"],["hm-bitaqa-talimiya", "0.7", "2026-12-27"],["hm-shakhsiyat", "0.7", "2026-12-27"],["hm-majalla", "0.7", "2026-12-27"]];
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


/* TOOL_ROUTES */
const TOOL_ROUTES = {
"raida/khatatat-dhihniya": [
"الخطاطات الذهنية للمدرسة الرائدة – معين الأستاذ",
"أنشئ خطاطة ذهنية للحصة من ملف الوزارة باسمك، جاهزة للطباعة في دقيقة. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"raida/mudhakkira-yawmiya": [
"المذكرة اليومية للمدرسة الرائدة – معين الأستاذ",
"مذكرتك اليومية حسب المرحلة والأسبوع، في صفحة واحدة، بخط عادي أو يدوي. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"raida/wathaiq-tarbawiya": [
"الوثائق التربوية للمدرسة الرائدة – معين الأستاذ",
"شبكات التقويم والتقارير الأسبوعية والتخطيط، باسمك وبيانات قسمك. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"raida/mulakhasat": [
"ملخصات الدروس للمدرسة الرائدة – معين الأستاذ",
"ملخص واضح لكل درس، مختصر أو مفصل، للمتعلمين أو للتعليق في القسم. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"raida/furud-imtihanat": [
"الفروض والامتحانات للمدرسة الرائدة – معين الأستاذ",
"فرض المراقبة المستمرة حسب المادة والمستوى والدورة، مع عناصر الإجابة. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"raida/daam-muaalaja": [
"الدعم والمعالجة للمدرسة الرائدة – معين الأستاذ",
"خطة دعم مبنية على صعوبات متعلميك، بأنشطة معالجة جاهزة. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"raida/shabakat-tanqit": [
"شبكة التنقيط للمدرسة الرائدة – معين الأستاذ",
"استخرج شبكة التنقيط لقسمك من ملفات مسار، جاهزة للطباعة. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"raida/nuqat-dawra": [
"حساب نقط الدورة للمدرسة الرائدة – معين الأستاذ",
"احسب نقط الدورة لكل تلميذ من ملفات Excel مسار. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"raida/shabakat-kifayat": [
"شبكات الكفايات للمدرسة الرائدة – معين الأستاذ",
"شبكة الكفايات لكل مرحلة ومادة بأسماء تلاميذك. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"raida/taqrir-marhala": [
"تقرير المرحلة للمدرسة الرائدة – معين الأستاذ",
"تقرير المرحلة من ملف الكفايات في مسار، أو بالإدخال اليدوي. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"raida/taqrir-nataij-dawra": [
"تقرير نتائج الدورة للمدرسة الرائدة – معين الأستاذ",
"تقرير الدورة بمعدلات المواد ونسب النجاح لقسمك. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"raida/taqarir-anshita": [
"تقارير الأنشطة والأعياد للمدرسة الرائدة – معين الأستاذ",
"تقرير نشاط جاهز لكل مناسبة وطنية أو عالمية باسم مؤسستك. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"raida/tarl": [
"بوابة TaRL – معين الأستاذ",
"شبكات التتبع ومجموعات الدعم والمذكرة اليومية والتوازيع لمقاربة TaRL. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"raida/laihat-talamidh": [
"لائحة التلاميذ للمدرسة الرائدة – معين الأستاذ",
"لائحة قسمك من مسار أو يدويًا، تُستعمل في كل الأدوات. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"raida/malaf-ghiyab": [
"ملف الغياب للمدرسة الرائدة – معين الأستاذ",
"سجل الحضور والغياب بأسماء تلاميذك مع العطل محددة. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"adiya/jadhaza": [
"الجذاذة للمدرسة العادية – معين الأستاذ",
"جذاذة مختصرة أو مفصلة من التوزيع السنوي، باسمك وجاهزة للطباعة. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"adiya/mudhakkira-yawmiya": [
"المذكرة اليومية للمدرسة العادية – معين الأستاذ",
"مذكرة يومك من استعمال الزمن، في صفحة واحدة. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"adiya/wathaiq-tarbawiya": [
"الوثائق التربوية للمدرسة العادية – معين الأستاذ",
"شبكات التقويم والتقارير الأسبوعية والتخطيط الأسبوعي من التوزيع. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"adiya/mulakhasat": [
"ملخصات الدروس للمدرسة العادية – معين الأستاذ",
"ملخص واضح لكل درس، مختصر أو مفصل. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"adiya/furud-imtihanat": [
"الفروض والامتحانات للمدرسة العادية – معين الأستاذ",
"فرض جاهز حسب المادة والمستوى والدورة، بسلم التنقيط وعناصر الإجابة. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"adiya/daam-muaalaja": [
"الدعم والمعالجة للمدرسة العادية – معين الأستاذ",
"خطة دعم وأنشطة معالجة حسب صعوبات تلاميذك. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"adiya/shabakat-tanqit": [
"شبكة التنقيط للمدرسة العادية – معين الأستاذ",
"شبكة التنقيط لقسمك من ملفات مسار (الكفايات والفروض). مجانًا وبدون تسجيل، على معين الأستاذ."
],
"adiya/nuqat-dawra": [
"حساب نقط الدورة للمدرسة العادية – معين الأستاذ",
"احسب نقط الدورة من ملفات Excel مسار. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"adiya/taqrir-wahda": [
"تقرير الوحدة للمدرسة العادية – معين الأستاذ",
"تقرير الوحدة بمستويات التحكم الثلاث، من مسار أو بالإدخال اليدوي. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"adiya/taqrir-marhala": [
"تقرير المرحلة للمدرسة العادية – معين الأستاذ",
"تقرير المرحلة من ملف الكفايات في مسار، أو بالإدخال اليدوي. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"adiya/taqrir-nataij-dawra": [
"تقرير نتائج الدورة للمدرسة العادية – معين الأستاذ",
"تقرير الدورة بمعدلات المواد ونسب النجاح لقسمك. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"adiya/taqarir-anshita": [
"تقارير الأنشطة والأعياد للمدرسة العادية – معين الأستاذ",
"تقرير نشاط جاهز لكل مناسبة وطنية أو عالمية. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"adiya/laihat-talamidh": [
"لائحة التلاميذ للمدرسة العادية – معين الأستاذ",
"لائحة قسمك من مسار أو يدويًا. مجانًا وبدون تسجيل، على معين الأستاذ."
],
"adiya/malaf-ghiyab": [
"ملف الغياب للمدرسة العادية – معين الأستاذ",
"سجل الحضور والغياب بأسماء تلاميذك. مجانًا وبدون تسجيل، على معين الأستاذ."
]
};
for (const k of Object.keys(TOOL_ROUTES)) STATIC_PAGES.push([k, "0.9", "2026-12-27"]);
class SetAttr { constructor(a, v) { this.a = a; this.v = v; } element(e) { e.setAttribute(this.a, this.v); } }
class SetText { constructor(v) { this.v = v; } element(e) { e.setInnerContent(this.v); } }
async function toolPage(request, env, key) {
  const [t, d] = TOOL_ROUTES[key], u = SITE + key, origin = new URL(request.url).origin;
  const res = await env.ASSETS.fetch(new Request(origin + "/", { headers: request.headers }));
  const out = new HTMLRewriter()
    .on("title", new SetText(t))
    .on('meta[name="description"]', new SetAttr("content", d))
    .on('meta[property="og:title"]', new SetAttr("content", t))
    .on('meta[property="og:description"]', new SetAttr("content", d))
    .on('meta[property="og:url"]', new SetAttr("content", u))
    .on('link[rel="canonical"]', new SetAttr("href", u))
    .transform(res);
  const h = new Headers(out.headers); h.set("content-type", "text/html; charset=utf-8"); h.set("cache-control", "public, max-age=300");
  return new Response(out.body, { status: 200, headers: h });
}
/* /TOOL_ROUTES */
/* AXIS_ROUTES */
const AXIS_ROUTES = {"mubarayat-maarif-arabiya": {"t": "معارف اللغة العربية", "a": {"aswat": "الأصوات: المخارج والصفات", "mizan": "الميزان الصرفي والمجرد والمزيد", "ishtiqaq": "المشتقات", "iilal": "الإعلال والإبدال", "jumu": "الجموع والمصادر", "irab": "الإعراب: المرفوعات والمنصوبات والمجرورات", "nawasikh": "النواسخ", "asalib": "الأساليب النحوية", "adad": "العدد", "bayan": "البلاغة: علم البيان", "maani": "البلاغة: علم المعاني والبديع", "nass": "تحليل النصوص وأنواع الخطاب", "imlaa": "الإملاء: الهمزات والألف اللينة", "tawabi": "التوابع: النعت والعطف والتوكيد والبدل", "mudari": "إعراب الفعل المضارع والشرط", "mamnu": "الممنوع من الصرف والنسب والتصغير", "majhul": "الفعل: الصحيح والمعتل، والمتعدي واللازم، والمبني للمجهول"}}, "mubarayat-maarif-riyadiyat": {"t": "معارف الرياضيات", "a": {"qiwa": "القوى والجذور المربعة والكتابة العلمية", "qawasim": "الحسابيات: القواسم والأعداد الأولية", "mutatabiqat": "المتطابقات الهامة والنشر والتعميل", "muadalat": "المعادلات والمتراجحات والنظمات", "tanasub": "التناسبية وتطبيقاتها", "handasa": "الهندسة المستوية: طاليس وفيتاغورس والحساب المثلثي", "tahwilat": "التحويلات والمتجهات والمعلم", "dawal": "الدوال الخطية والتآلفية ومعادلة مستقيم", "fada": "الهندسة الفضائية والقياس", "ihsa": "الإحصاء وتنظيم البيانات", "kusur": "الأعداد الكسرية والعمليات والترتيب والتقريب", "zawaya": "الزوايا والدائرة والمضلعات المنتظمة", "tashabuh": "المثلثات المتقايسة والمتشابهة والإنشاء الهندسي"}}, "mubarayat-maarif-faransiya": {"t": "Savoirs en langue française", "a": {"phon": "Phonétique et phonologie", "morpho": "Morphologie et formation des mots", "lexique": "Relations lexicales et sémantiques", "syntaxe": "Syntaxe : fonctions et propositions", "grammaire": "Morphologie verbale et accords", "ortho": "Orthographe d’usage et grammaticale", "figures": "Figures de style", "genres": "Typologie textuelle, genres et énonciation", "niveaux": "Niveaux de langue et reconstitution de textes", "classes": "Classes de mots : déterminants et pronoms", "versif": "Versification et poésie", "histoire": "Mouvements et histoire littéraires"}}, "mubarayat-maarif-ulum": {"t": "معارف العلوم", "a": {"hadm": "التغذية والهضم والتنفس والدوران", "manaa": "المناعة والجهاز العصبي", "wiratha": "التوالد والوراثة", "nabat": "النبات والبيئة والتوازن البيئي", "ard": "الأرض: الجيولوجيا والتكتونية", "fada": "الأرض والقمر والنظام الشمسي والغلاف الجوي", "madda": "المادة وتحولاتها", "kahraba": "الكهرباء والطاقة والضوء", "quwa": "القوى والحركة", "rusub": "الجيولوجيا الخارجية: الترسيب ودورة الصخور", "tabaqiya": "الطبقية والتأريخ والخريطة الجيولوجية", "salasil": "السلاسل الجبلية والطمر والاصطدام والتحول", "zalazil": "الزلازل والبراكين", "bawli": "الجهاز البولي والعظام والتربية الصحية", "maghnatis": "المغناطيس والتبادل الحراري والكهرباء المنزلية"}}, "mubarayat-tarbiya": {"t": "علوم التربية الموسعة", "a": {"neuro": "علم الأعصاب التربوي: كيف يتعلم الدماغ؟", "maarifi": "الذاكرة والعبء المعرفي: كيف نجعل التعلم يدوم؟", "tahfiz": "التحفيز وعقلية النمو", "sel": "التعلم الاجتماعي العاطفي والذكاء العاطفي والرفاه المدرسي", "feedback": "التقويم من أجل التعلم والتغذية الراجعة", "sarih": "التعليم الصريح ومبادئ روزنشاين والمقارنة مع المقاربات الاستكشافية", "damija": "التربية الدامجة والتصميم الشامل للتعلم وصعوبات التعلم", "raqmi": "التكنولوجيا الرقمية والذكاء الاصطناعي في التعليم", "qarn21": "مهارات القرن 21 والتفكير النقدي والبوصلة 2030", "nadhariyat": "النظريات الكلاسيكية للتعلم والنمو", "pedago": "البيداغوجيات المعاصرة: الكفايات، والفارقية، والخطأ، والمشروع، والتعاونية", "falsafa": "فلسفة التربية وسوسيولوجيتها"}}, "mubarayat-didactique-mihani": {"t": "الديداكتيك والمنهاج المنقح", "a": {"murtakazat": "مرتكزات المنهاج المنقح ومداخله وهيكلته", "arabiya1": "ديداكتيك العربية: التواصل الشفهي والقراءة", "arabiya2": "ديداكتيك العربية: الظواهر اللغوية والكتابة والتعبير الكتابي", "francais": "Didactique du français dans le curriculum révisé", "riyadiyat": "ديداكتيك الرياضيات: حل المشكلات والمجالات والتمثلات", "ilmi": "ديداكتيك النشاط العلمي: نهج التقصي والمشروع التكنولوجي", "islamiya": "ديداكتيك التربية الإسلامية والاجتماعيات والفنية والبدنية", "takhtit": "التخطيط والجذاذة والتقويم والدعم"}}, "mubarayat-didactique-taftish": {"t": "الديداكتيك بعين المفتش", "a": {"naql": "النقل الديداكتيكي والممارسات الاجتماعية المرجعية", "aqd": "العقد الديداكتيكي وآثاره", "wadaiyat": "نظرية الوضعيات الديداكتيكية والهندسة الديداكتيكية", "tamathulat": "التمثلات والعوائق والهدف–العائق وتصنيف الأخطاء", "tahlil": "تحليل مقطع تعليمي ومنهجية الإجابة في مباراة التفتيش", "mawad": "ديداكتيك المواد الأربع بعمق: مفاهيم وأعلام", "taatir": "التأطير والمصاحبة والتكوين المستمر", "bahth": "التقويم التربوي والبحث الإجرائي وتقويم المؤسسات"}}, "mubarayat-wadiya": {"t": "الوضعية المهنية والمستجدات التربوية", "a": {"manhajiya": "منهجية معالجة الوضعية المهنية", "ruya": "الرؤية الاستراتيجية 2015–2030", "qanun": "القانون الإطار 51.17", "kharita": "خارطة الطريق 2022–2026", "nidham": "النظام الأساسي والحقوق والواجبات والأخلاقيات", "majalis": "مجالس المؤسسة والتنظيم الإداري", "hayat": "الحياة المدرسية والأندية التربوية", "mashrou": "مشروع المؤسسة المندمج", "masail": "قضايا مهنية متكررة: الهدر والعنف والدمج والتواصل مع الأسر"}}, "mubarayat-qiyada": {"t": "قيادة التغيير والحكامة", "a": {"taghyir": "التغيير التربوي: مفهومه وأنواعه ومستوياته", "namadhij": "نماذج قيادة التغيير: لوين، وكوتر، وADKAR", "muqawama": "مقاومة التغيير وتدبيرها", "qiyada": "أنماط القيادة التربوية", "hakama": "الحكامة: المفهوم والمبادئ", "natai": "التدبير بالنتائج والتعاقد والتخطيط الاستراتيجي", "lamarkaziya": "اللامركزية واللاتمركز وهيكلة المنظومة", "nizaat": "تدبير النزاعات والأزمات والتواصل المؤسسي"}}, "mubarayat-mashrou": {"t": "مشروع المؤسسة المندمج", "a": {"mafhum": "مشروع المؤسسة المندمج: المفهوم والمرجعيات والفاعلون", "tashkhis": "التشخيص: نقطة انطلاق مشروع المؤسسة المندمج", "ahdaf": "من المشكل إلى الهدف: شجرة المشاكل وصياغة الأهداف SMART", "amaliyat": "خطة العمل وبطاقات العمليات", "tanfidh": "التنفيذ: القيادة والتعبئة والشراكة", "taqwim": "التتبع والتقويم ولوحة القيادة", "namudhaj": "نموذج تطبيقي كامل: مشروع مؤسسة من البداية إلى النهاية"}}};
for (const sl of Object.keys(AXIS_ROUTES)) for (const id of Object.keys(AXIS_ROUTES[sl].a)) STATIC_PAGES.push([sl + "?m=" + id, "0.7", "2026-12-28"]);
async function axisPage(request, env, sl, id) {
  const S = AXIS_ROUTES[sl], n = S.a[id], url = new URL(request.url);
  const t = n + " – " + S.t + " – معين الأستاذ", d = "درس مركز في «" + n + "» مع الفخاخ الشائعة وتمرين بالتصحيح المفصل، ضمن " + S.t + " في بوابة المباريات والامتحانات المهنية على معين الأستاذ.", u = SITE + sl + "?m=" + id;
  const res = await env.ASSETS.fetch(new Request(url.origin + "/" + sl, { headers: request.headers }));
  const out = new HTMLRewriter()
    .on("title", new SetText(t))
    .on('meta[name="description"]', new SetAttr("content", d))
    .on('meta[property="og:title"]', new SetAttr("content", t))
    .on('meta[property="og:description"]', new SetAttr("content", d))
    .on('meta[property="og:url"]', new SetAttr("content", u))
    .on('link[rel="canonical"]', new SetAttr("href", u))
    .transform(res);
  const h = new Headers(out.headers); h.set("content-type", "text/html; charset=utf-8"); h.set("cache-control", "public, max-age=300");
  return new Response(out.body, { status: res.status, headers: h });
}
/* /AXIS_ROUTES */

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
    { const k = path.replace(/^\/|\/$/g, ""); if (TOOL_ROUTES[k]) return toolPage(request, env, k); }
    { const k = path.replace(/^\/|\.html$|\/$/g, ""), m = url.searchParams.get("m"); if (m && AXIS_ROUTES[k] && AXIS_ROUTES[k].a[m]) return axisPage(request, env, k, m); }
    if (path === "/indexnow-ping") {
      const KEY = "2aedf075e1ddaa02058e26239dfeea78";
      if (url.searchParams.get("k") !== KEY) return new Response("forbidden", { status: 403 });
      const since = url.searchParams.get("since") || "2026-12-27";
      const seen = new Set(), list = [];
      for (const [s, , d] of STATIC_PAGES) if (d >= since && !seen.has(s)) { seen.add(s); list.push(SITE + s); }
      const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, body: JSON.stringify({ host: "mouinoustad.com", key: KEY, keyLocation: SITE + KEY + ".txt", urlList: list }) });
      return new Response("IndexNow: " + r.status + " — " + list.length + " صفحة أُرسلت", { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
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
