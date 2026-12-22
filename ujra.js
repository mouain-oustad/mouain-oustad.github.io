/* حاسبة أجرة موظفي التربية الوطنية – معين الأستاذ
   طريقة الحساب مطابقة لجداول salaire.e-tice.com (تقدير غير رسمي) */
(function (root) {
  'use strict';
  // الرتب: [الرتبة، الرقم الاستدلالي، التعويض عن التعليم]
  var GRADES = {
    g2: { name: 'الدرجة الثانية', msa: 40, ranks: [[1, 275, 5741], [2, 300, 5741], [3, 326, 5741], [4, 351, 5741], [5, 377, 5741], [6, 402, 6628], [7, 428, 6628], [8, 456, 6628], [9, 484, 6628], [10, 512, 6628], ['استثنائية', 564, 6628]] },
    g1: { name: 'الدرجة الأولى', msa: 45, ranks: [[1, 336, 8425], [2, 369, 8425], [3, 403, 8425], [4, 436, 8425], [5, 472, 8425], [6, 509, 12660], [7, 542, 12660], [8, 574, 12660], [9, 606, 12660], [10, 639, 12660], [11, 675, 13075], [12, 690, 13075], [13, 704, 13075]] },
    gx: { name: 'الدرجة الممتازة', msa: 50, ranks: [[1, 704, 16258], [2, 746, 16258], [3, 779, 18177], [4, 812, 18177], [5, 840, 18177], [6, 870, 18177], [7, 900, 18177], [8, 930, 18177]] }
  };
  // الدرجة الأولى للأطر الأخرى (الرتب 1 إلى 10 ثم الاستثنائية) حسب المادة 59 من المرسوم 2.24.140
  GRADES.g1o = { name: 'الدرجة الأولى', msa: 45, ranks: [[1, 336, 8425], [2, 369, 8425], [3, 403, 8425], [4, 436, 8425], [5, 472, 8425], [6, 509, 12660], [7, 542, 12660], [8, 574, 12660], [9, 606, 12660], [10, 639, 12660], ['استثنائية', 704, 12660]] };
  // الأطر: f = الفئة، g = الدرجات، tk = التعويض التكميلي الصافي 500 درهم ابتداء من 2027،
  // np = تعويض شهري خاضع للضريبة غير خاضع للتقاعد، p = تعويض خاضع للتقاعد، adm = التعويض عن الأعباء الإدارية (المرسوم 2.02.858 كما غيّره 2.24.141)
  // التعويض عن السكنى عند عدم الاستفادة من سكن وظيفي (المادة 3 من المرسوم 2.02.858)، مبالغ سنوية
  var HS = { 'a-p': 1200, 'a-c': 1200, 'a-cg': 1000, 'a-q': 1500, 'a-cp': 1440, 'a-n': 1350, 'a-w': 1200, 'a-qg': 1200 };
  var TK = { g2: 646, g1: 758, g1o: 758, gx: 807 };                     // المرسوم 2.24.141: التأهيلي والمتصرفون التربويون
  var CAD = {
    'ens-p': { f: 't', n: 'أستاذ التعليم الابتدائي', g: ['g2', 'g1', 'gx'], tk: 1 },
    'ens-c': { f: 't', n: 'أستاذ التعليم الثانوي الإعدادي', g: ['g2', 'g1', 'gx'], tk: 1 },
    'ens-q': { f: 't', n: 'أستاذ التعليم الثانوي التأهيلي', g: ['g2', 'g1o', 'gx'], np: TK, npN: 'التعويض التكميلي' },
    'sp-e': { f: 't', n: 'مختص تربوي', g: ['g2', 'g1', 'gx'], tk: 1 },
    'sp-s': { f: 't', n: 'مختص اجتماعي', g: ['g2', 'g1', 'gx'], tk: 1 },
    'a-0': { f: 'a', n: 'متصرف تربوي · مهام إدارية', adm: 0 },
    'a-p': { f: 'a', n: 'مدير مدرسة ابتدائية', adm: 3645 },
    'a-c': { f: 'a', n: 'مدير ثانوية إعدادية', adm: 4072 },
    'a-cg': { f: 'a', n: 'حارس عام بثانوية إعدادية', adm: 2330 },
    'a-q': { f: 'a', n: 'مدير ثانوية تأهيلية', adm: 4671 },
    'a-cp': { f: 'a', n: 'مدير مكلف بالأقسام التحضيرية', adm: 2380 },
    'a-n': { f: 'a', n: 'ناظر / مدير الدراسة', adm: 2716 },
    'a-w': { f: 'a', n: 'رئيس الأشغال', adm: 2413 },
    'a-qg': { f: 'a', n: 'حارس عام بثانوية تأهيلية', adm: 2363 },
    'i-p': { f: 'i', n: 'مفتش تربوي للتعليم الابتدائي' },
    'i-c': { f: 'i', n: 'مفتش تربوي للتعليم الثانوي الإعدادي' },
    'i-q': { f: 'i', n: 'مفتش تربوي للتعليم الثانوي التأهيلي' },
    'i-o': { f: 'i', n: 'مفتش في التوجيه التربوي' },
    'i-t': { f: 'i', n: 'مفتش في التخطيط التربوي' },
    'i-m': { f: 'i', n: 'مفتش المصالح المادية والمالية' },
    'g-q': { f: 'g', n: 'أستاذ مبرز · الثانوي التأهيلي', np: { g1o: 3166, gx: 3215 } },
    'g-p': { f: 'g', n: 'أستاذ مبرز · الأقسام التحضيرية ومراكز التكوين', np: { g1o: [5272, 5321], gx: 5321 } }
  };
  var FAM = { t: 'أطر التدريس', a: 'المتصرف التربوي', i: 'المفتش التربوي', g: 'الأساتذة المبرزون' };
  var FAML = { t: 'الإطار الخاص', a: 'المهمة', i: 'الإطار الخاص', g: 'المؤسسة' };
  Object.keys(CAD).forEach(function (k) {
    var c = CAD[k];
    if (c.f === 'a') { c.hs = HS[k] || 0; c.g = ['g1o', 'gx']; c.np = TK; c.npN = 'التعويض التكميلي'; c.te = 'التعويض عن التدرج الإداري'; }
    if (c.f === 'i') { c.g = ['g1o', 'gx']; c.p = { g1o: 4145, gx: 5452 }; c.pN = 'التعويض التكميلي عن التفتيش'; c.te = 'التعويض عن التدرج الإداري'; }
    if (c.f === 'g') { c.g = ['g1o', 'gx']; c.npN = 'التعويض التكميلي عن التعليم'; }
  });
  function amt(t, grade, rk) { if (!t) return 0; var v = t[grade]; if (v === undefined) return 0; return Array.isArray(v) ? v[rk < 5 ? 0 : 1] : v; }
  var CADRES = ['أستاذ التعليم الابتدائي', 'أستاذ التعليم الثانوي الإعدادي', 'مختص تربوي', 'مختص اجتماعي'];
  var ZONES = { a: 0.25, b: 0.15, c: 0.10 };
  var CHARGES = 1000;
  var TAX = {
    2026: { fp: function (g) { return Math.min(g * (g <= 78000 ? 0.35 : 0.25), 35000); },
            br: [[40000, 0, 0], [60000, 0.10, 4000], [80000, 0.20, 10000], [100000, 0.30, 18000], [180000, 0.34, 22000], [Infinity, 0.37, 27400]] }
  };
  // جداول قانون المالية 2027 (المادة 247-XXXXVII ثم المادة 73-I ابتداء من 2031): [حد الشطر، السعر]
  function scale(t) { var br = [], d = 0, lo = 0, pr = 0; t.forEach(function (x) { d += (x[1] - pr) * lo; br.push([x[0], x[1], d]); lo = x[0]; pr = x[1]; }); return br; }
  var FP27 = function (g) { return Math.min(g * 0.45, 35000); };
  [[2027, [[60000, 0], [80000, .10], [100000, .20], [180000, .34], [Infinity, .37]]],
   [2028, [[60000, 0], [100000, .10], [200000, .25], [Infinity, .37]]],
   [2029, [[60000, 0], [130000, .10], [200000, .20], [Infinity, .35]]],
   [2030, [[60000, 0], [150000, .10], [200000, .20], [Infinity, .30]]],
   [2031, [[60000, 0], [150000, .10], [500000, .20], [Infinity, .30]]]].forEach(function (x) { TAX[x[0]] = { fp: FP27, br: scale(x[1]), dep: 700, cap: 4200 }; });
  TAX[2026].dep = 600; TAX[2026].cap = 3600;
  var YEARS = [2027, 2028, 2029, 2030, 2031];
  var TAKMILI = 500; // التعويض التكميلي الصافي ابتداء من فاتح يناير 2027
  // التعاضدية: [النسبة، أساسها، الحد الأدنى السنوي، الحد الأقصى السنوي] للتكميلي ثم لصندوق الوفاة
  var MUT = {
    none: null,
    mgpap: { name: 'التعاضدية العامة لموظفي الإدارات العمومية', c: [0.015, 'p', 240, 960], d: [0.01, 'p', 0, 1200] },
    omfam: { name: 'تعاضدية القوات المسلحة الملكية', c: [0.015, 'p', 240, 960], d: [0.017, 'p', 240, 1200] },
    mgen: { name: 'التعاضدية العامة للتربية الوطنية', c: [0.018, 'b', 72, 600], d: [0.02, 'g', 648, 1500] }
  };

  function r2(x) { return Math.round(x * 100) / 100; }
  function irAnnual(t, y) {
    var br = TAX[y].br;
    for (var i = 0; i < br.length; i++) if (t <= br[i][0]) return Math.max(0, t * br[i][1] - br[i][2]);
    return 0;
  }
  function mutPart(m, base, pens, grossTax) {
    if (!m) return 0;
    var b = m[1] === 'b' ? base : (m[1] === 'g' ? grossTax : pens);
    return Math.min(Math.max(b * m[0], m[2] / 12), m[3] / 12);
  }

  function tr(x) { return Math.floor(x * 100 + 1e-6) / 100; }
  function calc(o) {
    var C = CAD[o.cadre] || CAD['ens-p'];
    var g = GRADES[o.grade], rk = g.ranks[o.rank];
    var idx = rk[1], te = rk[2];
    var xp = amt(C.p, o.grade, o.rank), xn = amt(C.np, o.grade, o.rank), adm = C.adm || 0, hs = (!o.house && C.hs) ? C.hs / 12 : 0;
    var TKM = C.tk ? TAKMILI : 0;
    var base = ((idx - 150) * 50.92 + 13866) / 12;
    var res = base * ZONES[o.zone];
    var gross = base + res + te + CHARGES + xp + xn + adm + hs;
    var kids = Math.max(0, Math.min(6, o.kids | 0));
    var fam = 0;
    for (var k = 0; k < kids; k++) fam += k < 3 ? 300 : 100;
    var pens = base + base * 0.10 + te + CHARGES + xp;
    var cmr = 0.14 * pens;
    var amo = Math.min(400, Math.max(70, 0.025 * pens));
    var M = MUT[o.mut || 'none'];
    var mc = M ? mutPart(M.c, base, pens, gross) : 0;
    var md = M ? mutPart(M.d, base, pens, gross) : 0;
    var msa = g.msa;
    var tax = function (y) {
      var gy = gross * 12;
      var taxable = gy - TAX[y].fp(gy) - (cmr + amo + mc + md) * 12;
      var deps = Math.min(6, (o.married ? 1 : 0) + kids);
      return Math.max(0, irAnnual(taxable, y) - Math.min(TAX[y].cap, TAX[y].dep * deps)) / 12;
    };
    var y = o.year || 2027, ir = tax(y), irOther = tax(y == 2027 ? 2026 : 2027);
    // طريقة التقريب المعتمدة في جداول الأجور: الحساب بالدقة الكاملة ثم بتر الصافي إلى السنتيم
    var net = tr(gross + fam - (cmr + amo + mc + md + msa + ir));
    var netOther = tr(gross + fam - (cmr + amo + mc + md + msa + irOther));
    var tk = y >= 2027 ? TKM : 0;
    var years = YEARS.map(function (yy) { var t = tax(yy); return { y: yy, ir: tr(t), net: r2(tr(gross + fam - (cmr + amo + mc + md + msa + t)) + TKM) }; });
    var G = tr(gross);
    return {
      index: idx, rank: rk[0], pens: r2(pens), xp: xp, xn: xn, adm: adm, hs: tr(hs), cad: C, base: tr(base), res: tr(res), te: te, charges: CHARGES, fam: fam,
      gross: G, grossAll: r2(G + fam), cmr: tr(cmr), amo: tr(amo), mc: tr(mc), md: tr(md), msa: msa,
      ir: tr(ir), ded: r2(G + fam - net), net: r2(net + tk), takmili: tk, years: years, net26: tr(gross + fam - (cmr + amo + mc + md + msa + tax(2026))), netOther: netOther, mutName: M ? M.name : ''
    };
  }

  var api = { YEARS: YEARS, GRADES: GRADES, CADRES: CADRES, CAD: CAD, FAM: FAM, MUT: MUT, calc: calc };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.UJRA = api;

  // ---------------- الواجهة ----------------
  if (typeof document === 'undefined') return;
  var REG = {"طنجة تطوان الحسيمة":{"طنجة أصيلة":"c","الفحص أنجرة":"c","المضيق الفنيدق":"c","شفشاون":"b","العرائش":"c","وزان":"b","تطوان":"c","الحسيمة":"a"},"الشرق":{"بركان":"b","الدريوش":"b","فجيج":"a","جرسيف":"b","جرادة":"b","الناظور":"b","وجدة أنجاد":"b","تاوريرت":"b"},"فاس مكناس":{"فاس":"c","بولمان":"a","صفرو":{"أدرج":"a","رباط الخير":"a","إيموزار كندر":"a","أيت السبع لجروف":"a","إغزران":"a","تافجيغت":"a","الدار الحمراء":"a","جماعة أخرى":"c"},"مولاي يعقوب":"c","تاونات":"b","تازة":{"أجدير":"a","جماعة أخرى":"b"},"مكناس":"c","الحاجب":"a","إفران":"a"},"الرباط سلا القنيطرة":{"القنيطرة":"c","الخميسات":"c","الرباط":"c","سلا":"c","سيدي قاسم":"c","سيدي سليمان":"c","الصخيرات تمارة":"c"},"بني ملال خنيفرة":{"بني ملال":{"ناوور":"a","بوتفردة":"a","تيزي نسلي":"a","أغبالة":"a","فم العنصر":"a","تانوغة":"a","تاكزيرت":"a","فم أودي":"a","دير القصيبة":"a","أيت أم البخت":"a","جماعة أخرى":"b"},"أزيلال":"a","الفقيه بن صالح":"b","خنيفرة":"a","خريبكة":"c"},"الدار البيضاء سطات":{"الدار البيضاء":"c","المحمدية":"c","الجديدة":"c","النواصر":"c","مديونة":"c","بنسليمان":"c","برشيد":"c","سطات":"c","سيدي بنور":"c"},"مراكش آسفي":{"مراكش":{"أكفاي":"a","أولاد حسون":"b","أولاد دليم":"b","سعادة":"b","سويهلة":"b","سيدي الزوين":"b","جماعة أخرى":"c"},"شيشاوة":"b","الحوز":"b","قلعة السراغنة":"b","الصويرة":"b","الرحامنة":"b","آسفي":"c","اليوسفية":"c"},"درعة تافيلالت":{"ورزازات":"a","تنغير":"a","زاكورة":"a","الرشيدية":"a","ميدلت":"a"},"سوس ماسة":{"أكادير إداوتنان":"c","اشتوكة آيت باها":"b","إنزكان آيت ملول":{"أولاد داحو":"b","التمسية":"b","جماعة أخرى":"c"},"تارودانت":{"دائرة إغرم":"a","دائرة تاليوين":"a","دائرة أخرى":"b"},"طاطا":"a","تيزنيت":"a"},"كلميم واد نون":{"آسا الزاك":"a","كلميم":"a","سيدي إفني":"a","طانطان":"a"},"العيون الساقية الحمراء":{"العيون":"a","بوجدور":"a","طرفاية":"a","السمارة":"a"},"الداخلة وادي الذهب":{"أوسرد":"a","وادي الذهب":"a"}};
  var ZN = { a: 'أ', b: 'ب', c: 'ج' }, ZP = { a: '25%', b: '15%', c: '10%' };
  function $(i) { return document.getElementById(i); }
  function fmt(x) { var p = Math.abs(x).toFixed(2).split('.'); return '\u2066' + (x < 0 ? '−' : '') + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ',' + p[1] + '\u2069'; }
  function opt(s, v, t) { var o = document.createElement('option'); o.value = v; o.textContent = t; s.appendChild(o); }
  function seg(id) { var on = document.querySelector('#' + id + ' [aria-pressed="true"]'); return on ? on.dataset.v : null; }
  function setSeg(id, v) { document.querySelectorAll('#' + id + ' button').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.v === v); }); }
  var GN = { g2: 'الدرجة الثانية', g1: 'الدرجة الأولى', g1o: 'الدرجة الأولى', gx: 'الدرجة الممتازة' };
  function fillCadres() {
    var f = $('u-fam').value, s = $('u-cadre'), old = s.value; s.innerHTML = '';
    Object.keys(CAD).forEach(function (k) { if (CAD[k].f === f) opt(s, k, CAD[k].n); });
    if (CAD[old] && CAD[old].f === f) s.value = old;
    $('u-cl').textContent = FAML[f]; fillGrades();
    $('u-hs-row').hidden = !CAD[$('u-cadre').value].hs;
  }
  function fillGrades() {
    var c = CAD[$('u-cadre').value], s = $('u-grade'), old = s.value; s.innerHTML = '';
    c.g.forEach(function (k) { opt(s, k, GN[k]); });
    if (c.g.indexOf(old) >= 0) s.value = old; else if (old === 'g1' && c.g.indexOf('g1o') >= 0) s.value = 'g1o'; else if (old === 'g1o' && c.g.indexOf('g1') >= 0) s.value = 'g1';
    fillRanks();
  }
  function fillRanks() {
    var g = GRADES[$('u-grade').value], s = $('u-rank'), old = s.value;
    s.innerHTML = '';
    g.ranks.forEach(function (r, i) { opt(s, i, (typeof r[0] === 'number' ? 'الرتبة ' + r[0] : 'الرتبة الاستثنائية') + ' · الرقم الاستدلالي ' + r[1]); });
    if (old !== '' && +old < g.ranks.length) s.value = old;
  }
  function fillRegions() { var s = $('u-reg'); Object.keys(REG).forEach(function (r) { opt(s, r, r); }); }
  function fillProv() {
    var s = $('u-prov'), P = REG[$('u-reg').value]; s.innerHTML = '';
    Object.keys(P).forEach(function (p) { opt(s, p, p + (typeof P[p] === 'string' ? ' (المنطقة ' + ZN[P[p]] + ')' : ' (حسب الجماعة)')); });
    fillCom();
  }
  function fillCom() {
    var P = REG[$('u-reg').value][$('u-prov').value], row = $('u-com-row'), s = $('u-com');
    s.innerHTML = '';
    if (typeof P === 'string') { row.hidden = true; }
    else { row.hidden = false; Object.keys(P).forEach(function (c) { opt(s, c, c + ' (المنطقة ' + ZN[P[c]] + ')'); }); }
    showZone();
  }
  function zone() {
    var P = REG[$('u-reg').value][$('u-prov').value];
    return typeof P === 'string' ? P : P[$('u-com').value];
  }
  function showZone() {
    var z = zone();
    $('u-zone').innerHTML = 'منطقة العمل <b>' + ZN[z] + '</b> · تعويض الإقامة ' + ZP[z];
    var south = ['كلميم واد نون', 'العيون الساقية الحمراء', 'الداخلة وادي الذهب'].indexOf($('u-reg').value) >= 0;
    $('u-south').hidden = !south;
    if (!$('u-res').hidden) run(true);
  }
  var IC = {
    base: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
    res: '<path d="M4 11l8-6 8 6v9H4z"/>', te: '<path d="M3 9l9-5 9 5-9 5z"/><path d="M7 11v5c3 2 7 2 10 0v-5"/>',
    ch: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>', fam: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="10" r="2.3"/><path d="M3 20c.6-3.4 2.6-5 5-5s4.4 1.6 5 5M14 20c.4-2.4 1.6-3.6 3-3.6s2.6 1.2 3 3.6"/>',
    cmr: '<path d="M12 3l8 4v5c0 4.5-3.5 8-8 9-4.5-1-8-4.5-8-9V7z"/>', amo: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 7v10M7 12h10"/>',
    mut: '<path d="M12 3l7 3v5c0 4.6-3 8.3-7 10-4-1.7-7-5.4-7-10V6z"/><path d="M9 12h6M12 9v6"/>', msa: '<circle cx="9" cy="8" r="3"/><circle cx="16" cy="9" r="2.5"/><path d="M3 20c.6-3.4 3-5 6-5s5.4 1.6 6 5"/>',
    ir: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 15l6-6M9.5 9.5h.01M14.5 14.5h.01"/>'
  };
  function li(ic, t, v, neg) { return '<div class="u-li"><span class="u-d' + (neg ? ' n' : '') + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' + IC[ic] + '</svg></span><span class="u-lt">' + t + '</span><span class="u-v' + (neg ? ' n' : '') + '">' + fmt(neg ? -v : v) + '</span></div>'; }
  function run(quiet) {
    var o = { house: seg('u-hs') !== '0', cadre: $('u-cadre').value, grade: $('u-grade').value, rank: +$('u-rank').value, zone: zone(), married: seg('u-mar') === '1', kids: +$('u-kids').value, mut: $('u-mut').value };
    var a = calc(Object.assign({ year: 2027 }, o)), b = calc(Object.assign({ year: 2026 }, o));
    $('u-net').innerHTML = fmt(a.net) + '<em>درهم</em>';
    $('u-up').innerHTML = '★ يشمل التعويض التكميلي ' + fmt(a.takmili) + ' درهم'; $('u-up').parentNode.hidden = !a.takmili;
    var rk = GRADES[o.grade].ranks[o.rank];
    $('u-pt').textContent = a.cad.n;
    $('u-ps').textContent = GRADES[o.grade].name + ' · ' + (typeof rk[0] === 'number' ? 'الرتبة ' + rk[0] : 'الرتبة الاستثنائية') + ' (' + rk[1] + ') · المنطقة ' + ZN[o.zone] + ' · ' + (o.married ? 'متزوج(ة)' : 'أعزب') + (o.kids ? ' · ' + o.kids + ' أطفال' : '');
    var h = li('base', 'المرتب الأساسي', a.base) + li('res', 'التعويض عن الإقامة', a.res) + li('te', a.cad.te || 'التعويض عن التعليم', a.te) + li('ch', 'التعويض عن الأعباء', a.charges);
    if (a.adm) h += li('ch', 'التعويض عن الأعباء الإدارية', a.adm);
    if (a.hs) h += li('res', 'التعويض عن السكنى', a.hs);
    if (a.xp) h += li('te', a.cad.pN, a.xp);
    if (a.xn) h += li('te', a.cad.npN, a.xn);
    if (a.fam) h += li('fam', 'التعويضات العائلية', a.fam);
    if (a.takmili) h += '<div class="u-li tk"><span class="u-d"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg></span><span class="u-lt">التعويض التكميلي (صافٍ)</span><span class="u-v">' + fmt(a.takmili) + '</span></div>';
    $('u-plus').innerHTML = h;
    h = li('cmr', 'الصندوق المغربي للتقاعد', a.cmr, 1) + li('amo', 'التأمين الإجباري عن المرض', a.amo, 1);
    if (a.mc) h += li('mut', 'التعاضدية: التغطية التكميلية', a.mc, 1);
    if (a.md) h += li('mut', 'التعاضدية: صندوق الوفاة', a.md, 1);
    h += li('msa', 'مؤسسة محمد السادس', a.msa, 1) + li('ir', 'الضريبة على الدخل', a.ir, 1);
    $('u-minus').innerHTML = h;
    $('u-tp').innerHTML = fmt(a.grossAll + a.takmili); $('u-tm').innerHTML = fmt(a.cmr + a.amo + a.mc + a.md + a.msa + a.ir);
    $('u-yrs').innerHTML = a.years.map(function (x, i) { return '<div' + (i ? '' : ' class="on"') + '><small>' + x.y + '</small><b>' + fmt(x.net) + '</b><i>+' + fmt(x.net - a.net26).slice(1) + '</i></div>'; }).join('');
    $('u-yrs').querySelectorAll('i').forEach(function (e, i) { e.innerHTML = '\u2066+' + fmt(a.years[i].net - a.net26).replace(/[\u2066\u2069]/g, '') + '\u2069'; });
    $('u-old').innerHTML = 'قبل 2027 كانت أجرتك الصافية ' + fmt(a.net26) + ' درهم. الضريبة على الدخل تنخفض كل سنة حسب قانون المالية 2027' + (a.takmili ? '.' : '، والزيادة هنا من التخفيض الضريبي وحده.');
    $('u-res').hidden = false; $('u-form').hidden = true; $('u-back').hidden = false; $('u-home').hidden = true; $('u-title').textContent = 'بيان الأجرة';
    try { localStorage.setItem('mouin-ujra2', JSON.stringify({ hs: o.house, f: $('u-fam').value, c: $('u-cadre').value, g: o.grade, r: o.rank, reg: $('u-reg').value, p: $('u-prov').value, co: $('u-com').value, m: o.married, k: o.kids, mu: o.mut })); } catch (e) {}
    if (!quiet) window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function init() {
    if (!$('u-grade') || !$('u-fam')) return;
    fillRegions();
    var sv = null;
    try { sv = JSON.parse(localStorage.getItem('mouin-ujra2') || 'null'); } catch (e) {}
    if (sv && REG[sv.reg]) {
      var OLD = { 'أستاذ التعليم الابتدائي': 'ens-p', 'أستاذ التعليم الثانوي الإعدادي': 'ens-c', 'مختص تربوي': 'sp-e', 'مختص اجتماعي': 'sp-s' };
      var ck = CAD[sv.c] ? sv.c : (OLD[sv.c] || 'ens-p');
      $('u-fam').value = CAD[ck].f; fillCadres(); $('u-cadre').value = ck; fillGrades();
      if (CAD[ck].g.indexOf(sv.g) >= 0) { $('u-grade').value = sv.g; fillRanks(); if (+sv.r < GRADES[sv.g].ranks.length) $('u-rank').value = sv.r; }
      $('u-reg').value = sv.reg; fillProv(); if (REG[sv.reg][sv.p]) { $('u-prov').value = sv.p; fillCom(); if (sv.co) $('u-com').value = sv.co; }
      setSeg('u-mar', sv.m ? '1' : '0'); setSeg('u-hs', sv.hs === false ? '0' : '1'); $('u-hs-row').hidden = !CAD[ck].hs; $('u-kids').value = sv.k; $('u-mut').value = sv.mu;
    } else { fillCadres(); fillProv(); }
    showZone();
    document.querySelectorAll('.u-seg').forEach(function (sg) {
      sg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; setSeg(sg.id, b.dataset.v); if (!$('u-res').hidden) run(true); });
    });
    $('u-grade').onchange = function () { fillRanks(); if (!$('u-res').hidden) run(true); };
    $('u-reg').onchange = fillProv; $('u-prov').onchange = fillCom; $('u-com').onchange = showZone;
    $('u-fam').onchange = function () { fillCadres(); if (!$('u-res').hidden) run(true); };
    $('u-cadre').onchange = function () { fillGrades(); $('u-hs-row').hidden = !CAD[$('u-cadre').value].hs; if (!$('u-res').hidden) run(true); };
    ['u-rank', 'u-kids', 'u-mut'].forEach(function (i) { $(i).onchange = function () { if (!$('u-res').hidden) run(true); }; });
    $('u-go').onclick = function () { run(false); };
    var back = function () { $('u-res').hidden = true; $('u-form').hidden = false; $('u-back').hidden = true; $('u-home').hidden = false; $('u-title').textContent = 'حاسبة الأجرة'; window.scrollTo(0, 0); };
    $('u-back').onclick = back; $('u-edit').onclick = back;
    $('u-morebtn').onclick = function () { var m = $('u-more'), o = m.hidden; m.hidden = !o; this.setAttribute('aria-expanded', o); if (o) m.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(this);
