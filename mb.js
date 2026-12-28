/* بوابة المباريات – المؤقت والتبويبات والاختبارات */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function pad(n){return (n<10?'0':'')+n}
/* ---------- المؤقت ---------- */
var EX=window.MB_EXAMS||{};
function cdInit(){var box=$('.mb-cd');if(!box)return;var sel=$('select',box),inp=$('input[type=date]',box),N=$$('.mb-nums b',box);
 var saved=ls('mb.dates')||{},cur=box.dataset.k||(sel&&sel.value);
 function date(k){return saved[k]||(EX[k]&&EX[k].d)}
 function show(){var k=sel?sel.value:cur,d=date(k);if(inp)inp.value=d||'';var t=new Date(d+'T08:00:00').getTime()-Date.now();
  if(!(t>0)){N[0].textContent='0';N[1].textContent=N[2].textContent=N[3].textContent='00';return}
  var s=Math.floor(t/1000);N[0].textContent=Math.floor(s/86400);N[1].textContent=pad(Math.floor(s%86400/3600));N[2].textContent=pad(Math.floor(s%3600/60));N[3].textContent=pad(s%60);
  var lb=$('.lbl',box);if(lb)lb.textContent=(saved[k]?'التاريخ الذي حددته':'التاريخ تقديري')+' · '+new Date(d).toLocaleDateString('ar-MA',{day:'numeric',month:'long',year:'numeric'})}
 if(sel){var last=ls('mb.sel');if(last&&EX[last])sel.value=last;sel.onchange=function(){ls('mb.sel',sel.value);show()}}
 var ed=$('.ed',box);if(ed&&inp){ed.onclick=function(){inp.style.display=inp.style.display=='none'?'':'none'};inp.onchange=function(){var k=sel?sel.value:cur;if(inp.value){saved[k]=inp.value;ls('mb.dates',saved);show()}}}
 show();setInterval(show,1000)}
/* ---------- التبويبات ---------- */
function tabs(){$$('[data-tabs]').forEach(function(bar){var grp=bar.dataset.tabs;var bs=$$('button',bar);
 function go(id,push){bs.forEach(function(b){b.classList.toggle('on',b.dataset.t==id)});$$('.mb-pane[data-g="'+grp+'"]').forEach(function(p){p.classList.toggle('on',p.dataset.p==id)});if(push)try{history.replaceState(null,'','#'+(grp=='sub'?(id=='pl'?'takhtit':'tawjih'):id))}catch(e){}}
 bs.forEach(function(b){b.onclick=function(e){go(b.dataset.t,!!e);if(grp=='main'&&e)window.scrollTo({top:0,behavior:'smooth'})}});
 var h=(location.hash||'').slice(1);if(grp=='main'&&h&&bs.some(function(b){return b.dataset.t==h}))go(h);else if(grp=='main'&&h.indexOf('test-')==0)go('tests');else go(bs[0].dataset.t)})}
/* ---------- قراءة الإطار وتحميله ---------- */
function fw(){$$('[data-fw]').forEach(function(b){b.onclick=function(){var el=document.getElementById(b.dataset.fw);var on=el.classList.toggle('on');b.textContent=on?'إخفاء الإطار':'اقرأ الإطار كاملًا'}});
 $$('[data-pdf]').forEach(function(b){b.onclick=function(){var el=document.getElementById(b.dataset.pdf);if(!el)return;var was=el.classList.contains('on');el.classList.add('on');var doc=$('.mb-doc',el)||el;var nm=(b.dataset.name||document.title.split('–')[0].trim())+' – معين الأستاذ';
  var t=b.textContent;b.textContent='… جارٍ التحضير';
  function done(){b.textContent=t;if(!was)el.classList.remove('on')}
  if(window.PDFKIT&&PDFKIT.save){Promise.resolve(PDFKIT.save([doc],nm)).then(done,function(){done();print()})}else{done();print()}}})}
/* ---------- محرك الاختبار ---------- */
var L='ABCDE',EOPT='جميع الأجوبة المقترحة أعلاه خاطئة',PEN=0.25;
function flat(T){var out=[];T.s.forEach(function(s,si){s.q.forEach(function(q){out.push({q:q,si:si})})});return out}
function quiz(root){var T=window.MB_TESTS&&MB_TESTS[root.dataset.test];if(!T)return;var list=$('.mb-start',root.parentNode),Q=flat(T),i=0,ans={},end=0,tm,key='mb.t.'+T.id;
 var head=$('.mb-qh',root),box=$('.mb-qbox',root);
 function pts(q){return q.p||1}
 function score(){var raw=0,tot=0,per=T.s.map(function(){return {g:0,t:0}});Q.forEach(function(x,k){var p=pts(x.q);tot+=p;per[x.si].t+=p;if(ans[k]===undefined)return;if(ans[k]===x.q.a){raw+=p;per[x.si].g+=p}else{raw-=p*PEN;per[x.si].g-=p*PEN}});
  return {s:Math.max(0,raw)/tot*20,per:per,tot:tot}}
 function upd(){var r=score(),n=Object.keys(ans).length;$('.st b.s',head).textContent=r.s.toFixed(2).replace(/\.?0+$/,'');$('.st b.n',head).textContent=(i+1)+' / '+Q.length;$('.pg i',head).style.width=(n/Q.length*100)+'%';$('.sec .nm',head).textContent=T.s[Q[i].si].n}
 function tick(){var t=Math.max(0,Math.round((end-Date.now())/1000));$('.st b.t',head).textContent=Math.floor(t/60)+':'+pad(t%60);if(t<=0){clearInterval(tm);finish()}}
 function render(){var x=Q[i],q=x.q,S=T.s[x.si],k=i,opts=q.o.slice(0,4).concat(q.o.length>4?[q.o[4]]:[S.e||EOPT]);
  var h='<div class="mb-q'+(ans[k]!==undefined?' done':'')+'"'+(S.ltr?' dir="ltr"':'')+'><div class="qh"><b>Q'+(k+1)+'</b><span>'+(pts(q)==1?'نقطة واحدة':pts(q)==2?'نقطتان':pts(q)+' نقط')+'</span></div>';
  if(q.v)h+='<div class="vg">'+q.v+'</div>';
  h+='<p class="qq">'+q.q+'</p>';
  opts.forEach(function(o,j){var c='';if(ans[k]!==undefined){if(j===q.a)c=' ok';else if(j===ans[k])c=' no'}h+='<button class="o'+c+'" data-j="'+j+'"><i>'+L[j]+'</i><span dir="auto">'+o+'</span></button>'});
  h+='<div class="ex"><b>'+(S.ltr?'✔ Réponse '+L[q.a]+'.':'✔ الجواب '+L[q.a]+'.')+'</b> '+(q.e||'')+'</div>';
  if(q.d)h+='<div class="tag">المجال: '+q.d+'</div>';
  h+='</div><div class="mb-nav"><button class="pv"'+(i?'':' disabled')+'>→ السابق</button>'+(i<Q.length-1?'<button class="nx g">التالي ←</button>':'<button class="fn g">إنهاء الاختبار</button>')+'</div>';
  box.innerHTML=h;
  $$('.o',box).forEach(function(b){b.onclick=function(){if(ans[k]!==undefined)return;ans[k]=+b.dataset.j;render();upd()}});
  var pv=$('.pv',box),nx=$('.nx',box),fn=$('.fn',box);if(pv)pv.onclick=function(){i--;render();upd();root.scrollIntoView({block:'start'})};if(nx)nx.onclick=function(){i++;render();upd();root.scrollIntoView({block:'start'})};if(fn)fn.onclick=finish;upd()}
 function finish(){clearInterval(tm);var r=score(),s=r.s,lv=s>=14?['ممتاز، أنت جاهز','#eaf7ef','#1f7a4a']:s>=10?['جيد، تابع المراجعة','#fff6dd','#8a6a1f']:['تحتاج إلى مراجعة أكثر','#fdeceb','#b33a35'];
  var best=ls(key);if(!best||s>best)ls(key,+s.toFixed(2));
  var h='<div class="mb-res"><div class="sc">'+s.toFixed(2)+'<small> / 20</small></div><span class="lv" style="background:'+lv[1]+';color:'+lv[2]+'">'+lv[0]+'</span>';
  h+='<p style="font-size:13px;color:#6b7591;line-height:1.8">أجبت عن '+Object.keys(ans).length+' من '+Q.length+' سؤالًا. نخصم ربع نقطة السؤال عن كل جواب خاطئ، تقديرًا للتنقيط السالب المعتمد في الامتحان.</p><div class="mb-rb">';
  T.s.forEach(function(S,j){var p=r.per[j],v=Math.max(0,p.g)/p.t*100;h+='<div>'+S.n+' <b style="float:left">'+Math.round(v)+'%</b><div class="bar"><i style="width:'+v+'%"></i></div></div>'});
  h+='</div><div class="mb-nav"><button class="rv">راجع أجوبتي</button><button class="g ag">أعد الاختبار</button></div><div class="mb-nav"><button class="bk">← كل الاختبارات</button></div></div>';
  box.innerHTML=h;head.style.display='none';
  $('.rv',box).onclick=function(){head.style.display='';i=0;render()};$('.ag',box).onclick=function(){start()};$('.bk',box).onclick=back;stamp()}
 function back(){clearInterval(tm);root.classList.remove('on');if(list)list.style.display='';try{history.replaceState(null,'','#tests')}catch(e){}}
 function start(){ans={};i=0;head.style.display='';end=Date.now()+T.m*60000;clearInterval(tm);tm=setInterval(tick,1000);tick();render();if(list)list.style.display='none';root.classList.add('on');root.scrollIntoView({block:'start'});try{history.replaceState(null,'','#test-'+T.id)}catch(e){}}
 $('.sec button',head).onclick=function(){if(confirm('هل تريد الخروج من الاختبار؟'))back()};
 root._start=start}
function stamp(){$$('.mb-test[data-test]').forEach(function(c){var b=ls('mb.t.'+c.dataset.test),e=$('em',c);if(e)e.textContent=b!=null?'أفضل نقطة: '+b+'/20':''})}
/* ---------- دراسة الحالة (أسئلة مفتوحة) ---------- */
function cases(){$$('.mb-case').forEach(function(c){$$('.mb-cq',c).forEach(function(q,k){var ta=$('textarea',q),key='mb.case.'+c.dataset.id+'.'+k;if(ta){ta.value=ls(key)||'';ta.oninput=function(){ls(key,ta.value)}}
  var b=$('.shw',q),el=$('.mb-el',q);if(b)b.onclick=function(){el.classList.toggle('on');b.textContent=el.classList.contains('on')?'إخفاء عناصر الإجابة':'اعرض عناصر الإجابة وقيّم جوابك'};
  $$('input[type=checkbox]',q).forEach(function(x){x.onchange=function(){var tot=0,got=0;$$('.mb-cq',c).forEach(function(qq){$$('input[type=checkbox]',qq).forEach(function(y){var p=+y.dataset.p||1;tot+=p;if(y.checked)got+=p})});var o=$('.case-sc',c);if(o)o.textContent='تقييمك الذاتي: '+(got/tot*20).toFixed(1)+' / 20'}})})})}
function deep(){var h=(location.hash||'').slice(1);if(!h)return;var sub={takhtit:'pl',tawjih:'or'}[h];if(sub){var b=document.querySelector('[data-tabs="sub"] button[data-t="'+sub+'"]');if(b)b.click();return}
 if(h.indexOf('test-')==0){var id=h.slice(5),r=document.getElementById('qz-'+id);if(!r)return;var pn=r.closest('.mb-pane[data-g="sub"]');if(pn){var sb=document.querySelector('[data-tabs="sub"] button[data-t="'+pn.dataset.p+'"]');if(sb)sb.click()}var tb=document.querySelector('[data-tabs="main"] button[data-t="tests"]');if(tb)tb.click();setTimeout(function(){if(r._start)r._start()},50)}}
function init(){cdInit();tabs();fw();$$('.mb-qz').forEach(quiz);$$('.mb-test[data-test]').forEach(function(c){c.onclick=function(){var r=document.getElementById('qz-'+c.dataset.test);if(r&&r._start)r._start()}});stamp();cases();deep()}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
