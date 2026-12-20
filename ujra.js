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
  var CADRES = ['أستاذ التعليم الابتدائي', 'أستاذ التعليم الثانوي الإعدادي', 'مختص تربوي', 'مختص اجتماعي'];
  var ZONES = { a: 0.25, b: 0.15, c: 0.10 };
  var CHARGES = 1000;
  var TAX = {
    2026: { fp: function (g) { return Math.min(g * (g <= 78000 ? 0.35 : 0.25), 35000); },
            br: [[40000, 0, 0], [60000, 0.10, 4000], [80000, 0.20, 10000], [100000, 0.30, 18000], [180000, 0.34, 22000], [Infinity, 0.37, 27400]] },
    2027: { fp: function (g) { return Math.min(g * 0.45, 35000); },
            br: [[60000, 0, 0], [80000, 0.10, 6000], [100000, 0.20, 14000], [180000, 0.34, 28000], [Infinity, 0.37, 33400]] }
  };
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

  function calc(o) {
    var g = GRADES[o.grade], rk = g.ranks[o.rank];
    var idx = rk[1], te = rk[2];
    var base = ((idx - 150) * 50.92 + 13866) / 12;
    var res = base * ZONES[o.zone];
    var gross = base + res + te + CHARGES;
    var kids = Math.max(0, Math.min(6, o.kids | 0));
    var fam = 0;
    for (var k = 0; k < kids; k++) fam += k < 3 ? 300 : 100;
    var pens = base + base * 0.10 + te + CHARGES;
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
      return Math.max(0, irAnnual(taxable, y) - 600 * deps) / 12;
    };
    var ir = tax(o.year || 2027), irOther = tax((o.year || 2027) == 2027 ? 2026 : 2027);
    var ded = cmr + amo + mc + md + msa + ir;
    var net = gross + fam - ded;
    return {
      index: idx, rank: rk[0], base: r2(base), res: r2(res), te: te, charges: CHARGES, fam: fam,
      gross: r2(gross), grossAll: r2(gross + fam), cmr: r2(cmr), amo: r2(amo), mc: r2(mc), md: r2(md), msa: msa,
      ir: r2(ir), ded: r2(ded), net: r2(net), netOther: r2(gross + fam - (ded - ir + irOther)), mutName: M ? M.name : ''
    };
  }

  var api = { GRADES: GRADES, CADRES: CADRES, MUT: MUT, calc: calc };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.UJRA = api;

  // ---------------- الواجهة ----------------
  if (typeof document === 'undefined') return;
  function $(i) { return document.getElementById(i); }
  function fmt(x) { var p = Math.abs(x).toFixed(2).split('.'); return '\u2066' + (x < 0 ? '−' : '') + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ',' + p[1] + '\u2069'; }
  function fillRanks() {
    var g = GRADES[$('u-grade').value], s = $('u-rank'), old = s.value;
    s.innerHTML = '';
    g.ranks.forEach(function (r, i) {
      var o = document.createElement('option');
      o.value = i; o.textContent = (typeof r[0] === 'number' ? 'الرتبة ' + r[0] : 'الرتبة الاستثنائية') + ' (الرقم الاستدلالي ' + r[1] + ')';
      s.appendChild(o);
    });
    if (old && +old < g.ranks.length) s.value = old;
  }
  function seg(id) { var on = document.querySelector('#' + id + ' [aria-pressed="true"]'); return on ? on.dataset.v : null; }
  function run() {
    var o = { grade: $('u-grade').value, rank: +$('u-rank').value, zone: seg('u-zone'), married: seg('u-mar') === '1',
              kids: +$('u-kids').value, mut: $('u-mut').value, year: +seg('u-year') };
    var r = calc(o);
    var rows = [['المرتب الأساسي', r.base], ['التعويض عن الإقامة (المنطقة ' + { a: 'أ', b: 'ب', c: 'ج' }[o.zone] + ')', r.res],
      ['التعويض عن التعليم', r.te], ['التعويض عن الأعباء', r.charges]];
    var h = rows.map(function (x) { return '<tr><td>' + x[0] + '</td><td>' + fmt(x[1]) + '</td></tr>'; }).join('');
    h += '<tr class="u-t u-p"><td>الأجرة الإجمالية</td><td>' + fmt(r.gross) + '</td></tr>';
    if (r.fam) h += '<tr class="u-p"><td>التعويضات العائلية</td><td>' + fmt(r.fam) + '</td></tr>';
    var d = [['التقاعد (الصندوق المغربي للتقاعد 14%)', r.cmr], ['التأمين الإجباري الأساسي عن المرض', r.amo]];
    if (r.mc) d.push(['التعاضدية: التغطية التكميلية', r.mc]);
    if (r.md) d.push(['التعاضدية: صندوق الوفاة', r.md]);
    d.push(['مؤسسة محمد السادس للأعمال الاجتماعية', r.msa], ['الضريبة على الدخل (' + o.year + ')', r.ir]);
    h += d.map(function (x) { return '<tr class="u-m"><td>' + x[0] + '</td><td>' + fmt(-x[1]) + '</td></tr>'; }).join('');
    h += '<tr class="u-t u-m"><td>مجموع الاقتطاعات</td><td>' + fmt(-r.ded) + '</td></tr>';
    $('u-tb').innerHTML = h;
    $('u-net').textContent = fmt(r.net) + ' درهم';
    var diff = r2(r.net - r.netOther);
    $('u-diff').textContent = o.year == 2027 ? (diff > 0 ? 'أي \u2066+\u2069' + fmt(diff) + ' درهم شهريًا مقارنة بسلّم 2026' : 'نفس المبلغ بسلّم 2026') : (diff < 0 ? 'بسلّم 2027 سيصبح ' + fmt(r.netOther) + ' درهم' : '');
    $('u-idx').textContent = 'الرقم الاستدلالي: ' + r.index + ' · الصافي السنوي التقريبي: ' + fmt(r2(r.net * 12)) + ' درهم';
    $('u-res').hidden = false;
    try { localStorage.setItem('mouin-ujra', JSON.stringify(o)); } catch (e) {}
  }
  function init() {
    if (!$('u-grade')) return;
    document.querySelectorAll('.u-seg').forEach(function (sg) {
      sg.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        sg.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        if (!$('u-res').hidden) run();
      });
    });
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem('mouin-ujra') || 'null'); } catch (e) {}
    if (saved) {
      $('u-grade').value = saved.grade; fillRanks(); $('u-rank').value = saved.rank;
      $('u-kids').value = saved.kids; $('u-mut').value = saved.mut || 'none';
      [['u-zone', saved.zone], ['u-mar', saved.married ? '1' : '0'], ['u-year', String(saved.year)]].forEach(function (p) {
        document.querySelectorAll('#' + p[0] + ' button').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.v === p[1]); });
      });
    } else fillRanks();
    $('u-grade').onchange = function () { fillRanks(); if (!$('u-res').hidden) run(); };
    ['u-rank', 'u-kids', 'u-mut', 'u-cadre'].forEach(function (i) { $(i).onchange = function () { if (!$('u-res').hidden) run(); }; });
    $('u-go').onclick = function () { run(); $('u-res').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(this);
