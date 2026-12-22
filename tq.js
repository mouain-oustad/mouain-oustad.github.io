/* تقاعدي ونقاط الحركة – معين الأستاذ (تقدير غير رسمي) */
(function (root) {
  'use strict';
  var U = root.UJRA || (typeof require !== 'undefined' ? require('./ujra.js') : null);
  // ---------- التقاعد: القانون 011.71 كما عُدّل بالقانونين 71.14 و72.14 ----------
  function ageLimit(by) { return by < 1957 ? 60 : by >= 1962 ? 63 : 60 + (by - 1956) * 0.5; }
  function addMonths(d, m) { var x = new Date(d.getFullYear(), d.getMonth() + m, d.getDate()); return x; }
  function monthsBetween(a, b) { return Math.max(0, (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth()) + (b.getDate() >= a.getDate() ? 0 : -1)); }
  // الأشهر → سنوات بأنصاف السنة: كسر 3 أشهر فأكثر يُعدّ ستة أشهر (الفصل 9)
  function yrs(m) { var s = Math.floor(m / 6) + (m % 6 >= 3 ? 1 : 0); return s / 2; }
  function retireDate(birth) {
    var lim = ageLimit(birth.getFullYear()), legal = addMonths(birth, Math.round(lim * 12));
    // موظفو التربية الوطنية: إلى نهاية السنة الدراسية (31 غشت)
    var y = legal.getMonth() >= 8 ? legal.getFullYear() + 1 : legal.getFullYear();
    if (legal.getMonth() === 7 && legal.getDate() === 31) y = legal.getFullYear();
    return { legal: legal, date: new Date(y, 7, 31), age: lim };
  }
  var MIN_PENSION = 1700; // الحد الأدنى للمعاش ابتداء من فاتح يناير 2027
  function pension(o) {
    // o: hire(Date), end(Date), ref(الأجر المرجعي الشهري), mode:'age'|'prop', female
    var cut = new Date(2017, 0, 1);
    var mPre = o.hire < cut ? monthsBetween(o.hire, o.end < cut ? o.end : cut) : 0;
    var mPost = o.end > cut ? monthsBetween(o.hire > cut ? o.hire : cut, o.end) : 0;
    var yPre = yrs(mPre), yPost = yrs(mPost), yTot = yrs(mPre + mPost);
    var prop = o.mode === 'prop' && yTot < 41;
    var rPre = prop ? 2 : 2.5, rPost = prop ? 1.5 : 2;
    var rate = Math.min(100, yPre * rPre + yPost * rPost);
    var annual = o.ref * 12 * rate / 100;
    annual = Math.ceil(annual / 12) * 12; // الفصل 14: المبلغ السنوي مضاعف لـ12
    var monthly = annual / 12, min = false;
    if (yTot >= 10 && monthly < MIN_PENSION) { monthly = MIN_PENSION; min = true; }
    return { yPre: yPre, yPost: yPost, yTot: yTot, rPre: rPre, rPost: rPost, rate: rate, monthly: monthly, min: min };
  }
  function propDate(hire, female) {
    // تقاعد نسبي بإذن الإدارة: 24 سنة (رجال) / 18 سنة (نساء)؛ بدون شرط: 30 سنة
    return { cond: addMonths(hire, (female ? 18 : 24) * 12), free: addMonths(hire, 30 * 12) };
  }
  // ---------- نقاط الحركة: مذكرة الحركة الانتقالية لأطر التدريس 2026 ----------
  function schoolYears(from, ref) { // سنوات دراسية كاملة حتى نهاية السنة الدراسية المرجعية
    if (!from) return 0; var y = from.getFullYear() - (from.getMonth() < 8 ? 1 : 0); return Math.max(0, ref - y);
  }
  function haraka(o) {
    var ref = o.refYear, acadFrom = o.acad && o.acad < new Date(2002, 8, 1) ? new Date(2002, 8, 1) : o.acad;
    var ye = schoolYears(o.inst, ref), yd = schoolYears(o.dir, ref), ya = schoolYears(acadFrom, ref);
    var pe = o.group ? Math.min(ye, 5) + 2 * Math.max(0, ye - 5) : 2 * ye;
    var L = [['المؤسسة: ' + ye + ' سنة' + (o.group ? ' (مجموعة مدرسية)' : ' × 2'), pe], ['المديرية: ' + yd + ' سنة × 2', 2 * yd], ['الأكاديمية: ' + ya + ' سنة × 2', 2 * ya]];
    var pr = 0;
    if (o.spouse15) { L.push(['الالتحاق بزوج(ة) غير عامل(ة) أو لا يستوفي شروط المشاركة', 15]); pr += 15; }
    if (o.handi) { L.push(['أستاذ(ة) في وضعية إعاقة', 15]); pr += 15; }
    if (o.social10) { L.push(['امتياز اجتماعي (العودة لمقر سكن الأسرة / مطلق(ة) أو أرمل(ة) يعيل طفلاً)', 10]); pr += 10; }
    if (o.spouse && o.kids) { L.push(['الأطفال دون 18 سنة (طلب الالتحاق): ' + o.kids + ' × 1', o.kids]); pr += o.kids; }
    if (o.kidsH) { L.push(['أطفال في وضعية إعاقة: ' + o.kidsH + ' × 4', 4 * o.kidsH]); pr += 4 * o.kidsH; }
    var tot = pe + 2 * yd + 2 * ya + pr, prio = [];
    if (o.spouse) prio.push('الالتحاق بالزوج(ة) خارج المديرية الأصلية');
    if (ye >= 12) prio.push('12 سنة أو أكثر في المنصب الحالي');
    return { lines: L, total: tot, prio: prio, ye: ye, ok: ye >= 2 };
  }

  // ---------- الترقية بالاختيار (المرسوم 2.24.140، مذكرة الترقي بالاختيار) ----------
  function yearsFrac(from, to) { if (!from || to <= from) return 0; var m = monthsBetween(from, to); return Math.floor(m / 12) + (m % 12) / 12; }
  function tarqiya(o) {
    // o: kind 'g1'|'gx', hire, gradeDate, rank(رقم الرتبة)، year (برسم سنة)، marks[3]
    var cut = new Date(o.year, 11, 31), ag = yearsFrac(o.hire, cut), ad = yearsFrac(o.gradeDate, cut);
    var mk = o.marks.reduce(function (a, b) { return a + (+b || 0); }, 0);
    var tot = ag + 2 * ad + mk;
    var need = o.kind === 'g1' ? 10 : 5, ok = ad >= need && (o.kind === 'g1' || (typeof o.rank === 'number' && o.rank >= 7));
    var tasqif = o.gradeDate ? addMonths(o.gradeDate, 14 * 12) : null;
    return { ag: ag, ad: ad, mk: mk, total: tot, ok: ok, need: need, tasqif: tasqif };
  }
  var api = { tarqiya: tarqiya, ageLimit: ageLimit, retireDate: retireDate, pension: pension, propDate: propDate, haraka: haraka, yrs: yrs };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TQ = api;
  if (typeof document === 'undefined') return;

  // ---------- الواجهة ----------
  function $(i) { return document.getElementById(i); }
  function fmt(x) { var p = Math.abs(x).toFixed(0); return '\u2066' + p.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + '\u2069'; }
  var MO = ['يناير', 'فبراير', 'مارس', 'أبريل', 'ماي', 'يونيو', 'يوليوز', 'غشت', 'شتنبر', 'أكتوبر', 'نونبر', 'دجنبر'];
  function yAr(y) { var a = Math.floor(y), h = y % 1 ? ' و6 أشهر' : ''; return a + ' سنة' + h; }
  function dAr(d) { return d.getDate() + ' ' + MO[d.getMonth()] + ' ' + d.getFullYear(); }
  function pd(v) { if (!v) return null; var p = v.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function opt(s, v, t) { var o = document.createElement('option'); o.value = v; o.textContent = t; s.appendChild(o); }
  function save(k, o) { try { localStorage.setItem(k, JSON.stringify(o)); } catch (e) {} }
  function load(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function show(res) { $('u-form').hidden = true; res.hidden = false; $('u-back').hidden = false; $('u-home').hidden = true; window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function back() { document.querySelectorAll('.u3-res').forEach(function (r) { r.hidden = true; }); $('u-form').hidden = false; $('u-back').hidden = true; $('u-home').hidden = false; window.scrollTo(0, 0); }
  function initCommon() {
    $('u-back').onclick = back; document.querySelectorAll('.u3-ed').forEach(function (b) { b.onclick = back; });
    var mb = $('u-morebtn'); if (mb) mb.onclick = function () { var m = $('u-more'), o = m.hidden; m.hidden = !o; this.setAttribute('aria-expanded', o); if (o) m.scrollIntoView({ behavior: 'smooth' }); };
  }

  // ---------- خانة التاريخ: ثلاث قوائم (اليوم، الشهر، السنة) بدل تقويم المتصفح ----------
  var DSYNC = [];
  function dateSelects() {
    var MO2 = ['يناير', 'فبراير', 'مارس', 'أبريل', 'ماي', 'يونيو', 'يوليوز', 'غشت', 'شتنبر', 'أكتوبر', 'نونبر', 'دجنبر'];
    var Y = new Date().getFullYear();
    [].forEach.call(document.querySelectorAll('input[type=date]'), function (inp) {
      var y0 = inp.id === 't-birth' ? 1950 : 1975, y1 = inp.id === 't-birth' ? Y - 18 : Y + 1;
      var w = document.createElement('div'); w.className = 'tq-ds';
      var dd = document.createElement('select'), mm = document.createElement('select'), yy = document.createElement('select');
      dd.setAttribute('aria-label', 'اليوم'); mm.setAttribute('aria-label', 'الشهر'); yy.setAttribute('aria-label', 'السنة');
      opt(dd, '', 'يوم'); for (var d = 1; d <= 31; d++) opt(dd, d, d);
      opt(mm, '', 'شهر'); MO2.forEach(function (n, i) { opt(mm, i + 1, n); });
      opt(yy, '', 'سنة'); for (var y = y1; y >= y0; y--) opt(yy, y, y);
      w.appendChild(dd); w.appendChild(mm); w.appendChild(yy);
      inp.type = 'hidden'; inp.parentNode.insertBefore(w, inp);
      function out() {
        var d = +dd.value, m = +mm.value, y = +yy.value;
        if (d && m && y) { var last = new Date(y, m, 0).getDate(); if (d > last) { d = last; dd.value = d; } inp.value = y + '-' + ('0' + m).slice(-2) + '-' + ('0' + d).slice(-2); }
        else inp.value = '';
      }
      dd.onchange = mm.onchange = yy.onchange = out;
      DSYNC.push(function () { var p = (inp.value || '').split('-'); if (p.length === 3) { yy.value = +p[0]; mm.value = +p[1]; dd.value = +p[2]; } });
    });
  }
  // ---------- اختيار الإطار (مشترك مع حاسبة الأجرة) ----------
  var GN = { g2: 'الدرجة الثانية', g1: 'الدرجة الأولى', g1o: 'الدرجة الأولى', gx: 'الدرجة الممتازة' };
  var FAML = { t: 'الإطار الخاص', a: 'المهمة', i: 'الإطار الخاص', g: 'المؤسسة' };
  function frames(p, after) {
    var fam = $(p + '-fam'), cad = $(p + '-cadre');
    function fill(keep) {
      var f = fam.value; cad.innerHTML = '';
      Object.keys(U.CAD).forEach(function (k) { if (U.CAD[k].f === f) opt(cad, k, U.CAD[k].n); });
      if (keep && U.CAD[keep] && U.CAD[keep].f === f) cad.value = keep;
      $(p + '-cl').textContent = FAML[f]; after();
    }
    fam.onchange = function () { fill(cad.value); }; cad.onchange = after;
    return { cad: function () { return U.CAD[cad.value]; }, key: function () { return cad.value; },
      set: function (k) { if (!U.CAD[k]) k = 'ens-p'; fam.value = U.CAD[k].f; fill(k); }, init: function () { fill(); } };
  }
  function initTaqaud() {
    if (!$('t-birth')) return; initCommon();
    var GR = U.GRADES, g = $('t-grade'), r = $('t-rank');
    var FR = frames('t', function () { var old = g.value, c = FR.cad(); g.innerHTML = ''; c.g.forEach(function (k) { opt(g, k, GN[k]); }); if (c.g.indexOf(old) >= 0) g.value = old; ranks(); });
    function ranks() { r.innerHTML = ''; GR[g.value].ranks.forEach(function (x, i) { opt(r, i, (typeof x[0] === 'number' ? 'الرتبة ' + x[0] : 'الرتبة الاستثنائية') + ' · الرقم ' + x[1]); }); }
    g.onchange = ranks;
    var sv = load('mouin-taqaud'); FR.set(sv && sv.c); if (sv) { $('t-birth').value = sv.b || ''; $('t-hire').value = sv.h || ''; if (FR.cad().g.indexOf(sv.g) >= 0) g.value = sv.g; ranks(); r.value = sv.r || 0; $('t-sex').value = sv.s || 'm'; $('t-ref').value = sv.f || ''; }
    $('u-go').onclick = function () {
      var b = pd($('t-birth').value), h = pd($('t-hire').value);
      if (!b || !h || h <= b) { alert('أدخل تاريخ الازدياد وتاريخ التوظيف بشكل صحيح.'); return; }
      var female = $('t-sex').value === 'f';
      var rk = GR[g.value].ranks[+r.value], calc = U.calc({ cadre: FR.key(), grade: g.value, rank: +r.value, zone: 'c', kids: 0, married: false, mut: 'none', year: 2027 });
      var ref = parseFloat(($('t-ref').value || '').replace(',', '.')) || calc.pens;
      save('mouin-taqaud', { c: FR.key(), b: $('t-birth').value, h: $('t-hire').value, g: g.value, r: r.value, s: $('t-sex').value, f: $('t-ref').value });
      var R = retireDate(b), P = pension({ hire: h, end: R.date, ref: ref, mode: 'age' });
      var now = new Date(), left = monthsBetween(now, R.date), dd = Math.max(0, Math.round((R.date - addMonths(now, left)) / 864e5));
      $('t-date').textContent = dAr(R.date);
      $('t-legal').textContent = 'تبلغ حد السن (' + (R.age % 1 ? Math.floor(R.age) + ' سنة و6 أشهر' : R.age + ' سنة') + ') في ' + dAr(R.legal) + '، وتُحال على التقاعد في نهاية السنة الدراسية.';
      $('t-cy').textContent = R.date > now ? Math.floor(left / 12) : 0; $('t-cm').textContent = R.date > now ? left % 12 : 0; $('t-cd').textContent = R.date > now ? dd : 0;
      $('t-amt').innerHTML = fmt(P.monthly) + '<em>درهم</em>';
      $('t-pc').textContent = P.min ? 'الحد الأدنى للمعاش' : (P.rate.toFixed(2).replace('.', ',') + '% من الأجر المرجعي');
      var L = '<div class="ln2"><span>سنوات الخدمة حتى التقاعد</span><b>' + yAr(P.yTot) + '</b></div>';
      if (P.yPre) L += '<div class="ln2"><span>قبل 2017: ' + yAr(P.yPre) + ' × 2,5%</span><b>' + (P.yPre * 2.5).toFixed(2).replace('.', ',') + '%</b></div>';
      L += '<div class="ln2"><span>ابتداء من 2017: ' + yAr(P.yPost) + ' × 2%</span><b>' + (P.yPost * 2).toFixed(2).replace('.', ',') + '%</b></div>';
      L += '<div class="ln2"><span>الأجر المرجعي الشهري' + ($('t-ref').value ? ' (أدخلته)' : ' (أجرتك الخاضعة للتقاعد حاليًا)') + '</span><b>' + fmt(ref) + '</b></div>';
      $('t-how').innerHTML = L;
      var pp = propDate(h, female), Q = '';
      [[pp.cond, 'بإذن الإدارة (' + (female ? 18 : 24) + ' سنة خدمة)'], [pp.free, 'بدون شرط (30 سنة خدمة)']].forEach(function (x) {
        if (x[0] >= R.date) return; var q = pension({ hire: h, end: x[0], ref: ref, mode: 'prop' });
        Q += '<div class="ln2"><span>' + x[1] + ' · ' + dAr(x[0]) + '</span><b>' + fmt(q.monthly) + ' د</b></div>';
      });
      $('t-prop').innerHTML = Q || '<div class="ln2"><span>لا ينطبق: ستبلغ حد السن قبل شروط التقاعد النسبي.</span></div>';
      show($('t-res'));
    };
  }
  function initHaraka() {
    if (!$('h-inst')) return; initCommon();
    var sv = load('mouin-haraka'); if (sv) ['h-inst', 'h-dir', 'h-acad', 'h-kids', 'h-kidsh', 'h-type'].forEach(function (k) { if (sv[k] != null) $(k).value = sv[k]; });
    if (sv) ['h-group', 'h-spouse', 'h-spouse15', 'h-handi', 'h-social'].forEach(function (k) { $(k).checked = !!sv[k]; });
    $('u-go').onclick = function () {
      var o = { inst: pd($('h-inst').value), dir: pd($('h-dir').value), acad: pd($('h-acad').value) };
      if (!o.inst) { alert('أدخل تاريخ تعيينك بالمؤسسة الحالية.'); return; }
      o.dir = o.dir || o.inst; o.acad = o.acad || o.dir;
      var now = new Date(); o.refYear = now.getMonth() >= 8 ? now.getFullYear() + 1 : now.getFullYear();
      o.group = $('h-group').checked; o.spouse = $('h-spouse').checked; o.spouse15 = $('h-spouse15').checked; o.handi = $('h-handi').checked; o.social10 = $('h-social').checked;
      o.kids = +$('h-kids').value || 0; o.kidsH = +$('h-kidsh').value || 0;
      var s = {}; ['h-inst', 'h-dir', 'h-acad', 'h-kids', 'h-kidsh', 'h-type'].forEach(function (k) { s[k] = $(k).value; }); ['h-group', 'h-spouse', 'h-spouse15', 'h-handi', 'h-social'].forEach(function (k) { s[k] = $(k).checked; }); save('mouin-haraka', s);
      var R = haraka(o);
      $('h-tot').textContent = R.total;
      $('h-ref').textContent = 'محسوبة حتى نهاية السنة الدراسية ' + (o.refYear - 1) + '-' + o.refYear + ' · ' + $('h-type').selectedOptions[0].textContent;
      $('h-lines').innerHTML = R.lines.map(function (l) { return '<div class="ln2"><span>' + l[0] + '</span><b>' + l[1] + '</b></div>'; }).join('') +
        (R.prio.length ? R.prio.map(function (p) { return '<div class="ln2 ok"><span>✓ أولوية: ' + p + '</span></div>'; }).join('') : '') +
        (R.ok ? '' : '<div class="ln2 no"><span>⚠ يشترط سنتان دراسيتان على الأقل في المنصب الحالي للمشاركة.</span></div>');
      show($('h-res'));
    };
  }

  function initTarqiya() {
    if (!$('q-hire')) return; initCommon();
    var GR = U.GRADES, kind = $('q-kind'), r = $('q-rank');
    function fromG() { var c = FR.cad(); return kind.value === 'g1' ? 'g2' : c.g[c.g.length - 2]; }
    function toG() { var c = FR.cad(); return kind.value === 'g1' ? c.g[1] : 'gx'; }
    var FR = frames('q', function () {
      var c = FR.cad(), old = kind.value; kind.innerHTML = '';
      if (c.g[0] === 'g2') opt(kind, 'g1', 'من السلم 10 إلى السلم 11');
      opt(kind, 'gx', c.g[0] === 'g2' ? 'من السلم 11 إلى خارج السلم' : 'إلى الدرجة الممتازة');
      if ([].some.call(kind.options, function (o) { return o.value === old; })) kind.value = old;
      var t = c.f === 't';
      $('q-msec').textContent = t ? 'النقط المهنية على 20: رئيس المؤسسة · المفتش · المدير الإقليمي' : 'النقط المهنية على 20 كما في بطاقة التقييم';
      $('q-l1').textContent = t ? 'المؤسسة' : 'النقطة 1'; $('q-l2').textContent = t ? 'المفتش' : 'النقطة 2'; $('q-l3').textContent = t ? 'المديرية' : 'النقطة 3';
      ranks();
    });
    function ranks() { var g = fromG(), old = r.value; r.innerHTML = ''; GR[g].ranks.forEach(function (x, i) { opt(r, i, (typeof x[0] === 'number' ? 'الرتبة ' + x[0] : 'الرتبة الاستثنائية') + ' · الرقم ' + x[1]); }); if (old !== '' && +old < r.options.length) r.value = old; }
    kind.onchange = ranks;
    var Y = $('q-year'), now = new Date(); [now.getFullYear() - 1, now.getFullYear(), now.getFullYear() + 1].forEach(function (y) { opt(Y, y, 'برسم سنة ' + y); }); Y.value = now.getFullYear() - 1;
    var sv = load('mouin-tarqiya'); FR.set(sv && sv.c); if (sv) { if ([].some.call(kind.options, function (o) { return o.value === sv.k; })) kind.value = sv.k; ranks(); ['q-hire', 'q-gdate', 'q-m1', 'q-m2', 'q-m3'].forEach(function (k) { if (sv[k] != null) $(k).value = sv[k]; }); r.value = sv.r || 0; if (sv.y) Y.value = sv.y; }
    $('u-go').onclick = function () {
      var h = pd($('q-hire').value), gd = pd($('q-gdate').value);
      if (!h || !gd || gd < h) { alert('أدخل تاريخ التوظيف وتاريخ الولوج إلى الدرجة الحالية بشكل صحيح.'); return; }
      var M = ['q-m1', 'q-m2', 'q-m3'].map(function (k) { var v = parseFloat(($(k).value || '').replace(',', '.')); return isNaN(v) ? 0 : Math.max(0, Math.min(20, v)); });
      var g = fromG(), ri = +r.value, rk = GR[g].ranks[ri][0];
      var s = { c: FR.key(), k: kind.value, r: ri, y: Y.value }; ['q-hire', 'q-gdate', 'q-m1', 'q-m2', 'q-m3'].forEach(function (k) { s[k] = $(k).value; }); save('mouin-tarqiya', s);
      var R = tarqiya({ kind: kind.value, hire: h, gradeDate: gd, rank: typeof rk === 'number' ? rk : 99, year: +Y.value, marks: M });
      var f2 = function (x) { return x.toFixed(2).replace('.', ','); };
      $('q-tot').textContent = f2(R.total);
      $('q-sub').textContent = kind.selectedOptions[0].textContent + ' · برسم سنة ' + Y.value + ' (إلى 31 دجنبر)';
      var L = '<div class="ln2"><span>الأقدمية العامة: ' + f2(R.ag) + ' سنة × 1</span><b>' + f2(R.ag) + '</b></div>' +
        '<div class="ln2"><span>الأقدمية في الدرجة: ' + f2(R.ad) + ' سنة × 2</span><b>' + f2(2 * R.ad) + '</b></div>' +
        '<div class="ln2"><span>النقط المهنية (' + M.map(f2).join(' + ') + ')</span><b>' + f2(R.mk) + '</b></div>';
      L += R.ok ? '<div class="ln2 ok"><span>✓ تستوفي شروط الترشح (' + R.need + ' سنوات في الدرجة' + (kind.value === 'gx' ? ' والرتبة 7 على الأقل' : '') + ')</span></div>'
                : '<div class="ln2 no"><span>⚠ لا تستوفي بعد شرط الترشح: ' + R.need + ' سنوات في الدرجة' + (kind.value === 'gx' ? ' مع الرتبة 7 على الأقل' : '') + '</span></div>';
      if (R.tasqif) L += '<div class="ln2"><span>الترقية بالتسقيف (14 سنة في الدرجة)</span><b>' + dAr(R.tasqif) + '</b></div>';
      $('q-lines').innerHTML = L;
      // فرق الأجرة: إعادة الترتيب في الرتبة ذات الرقم الاستدلالي المساوي أو الأعلى مباشرة
      var ng = toG(), idx = GR[g].ranks[ri][1], nr = 0;
      GR[ng].ranks.some(function (x, i) { nr = i; return x[1] >= idx; });
      var base = { zone: 'c', kids: 0, married: false, mut: 'none', year: 2027 };
      var a = U.calc(Object.assign({ cadre: FR.key(), grade: g, rank: ri }, base)), b = U.calc(Object.assign({ cadre: FR.key(), grade: ng, rank: nr }, base));
      var nrk = GR[ng].ranks[nr];
      $('q-pay').innerHTML = '<div class="ln2"><span>أجرتك الصافية الحالية</span><b>' + fmt(a.net) + '</b></div><div class="ln2"><span>بعد الترقية (' + GR[ng].name + '، ' + (typeof nrk[0] === 'number' ? 'الرتبة ' + nrk[0] : 'الرتبة الاستثنائية') + ')</span><b>' + fmt(b.net) + '</b></div><div class="ln2 ok"><span>الزيادة الشهرية التقديرية</span><b>+' + fmt(b.net - a.net) + '</b></div>';
      show($('q-res'));
    };
  }
  function boot() { dateSelects(); initTaqaud(); initHaraka(); initTarqiya(); DSYNC.forEach(function (f) { f(); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(typeof window !== 'undefined' ? window : this);
