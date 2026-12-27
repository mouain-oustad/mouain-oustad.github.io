/* معين الأستاذ: أدوات أستاذ الثانوي الإعدادي والتأهيلي */
(function(){
var W=document.getElementById('thn-app');if(!W)return;
var TOOL=W.dataset.tool,CY=W.dataset.c||'i',SUBJ=W.dataset.s||'';
var $=function(i){return document.getElementById(i)},E=function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')};
function lg(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function ls(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var LV={i:['الأولى إعدادي','الثانية إعدادي','الثالثة إعدادي'],t:['الجذع المشترك','الأولى بكالوريا','الثانية بكالوريا']};
var SUB={i:['اللغة العربية','اللغة الفرنسية','اللغة الإنجليزية','الرياضيات','الفيزياء والكيمياء','علوم الحياة والأرض','الاجتماعيات','التربية الإسلامية','المعلوميات','التربية البدنية'],
 t:['اللغة العربية','اللغة الفرنسية','اللغة الإنجليزية','الرياضيات','الفيزياء والكيمياء','علوم الحياة والأرض','الاجتماعيات','التربية الإسلامية','الفلسفة','الاقتصاد والتدبير','علوم المهندس','المعلوميات','الترجمة','التربية البدنية']};
var CYN={i:'الثانوي الإعدادي',t:'الثانوي التأهيلي'};
function P(){var p=lg('muh.doc',{})||{};if(!p.year)p.year='2026-2027';return p}
function cfg(){var c=lg('thn.cfg',{})||{};c=c[CY]||{};if(SUBJ)c.sub=SUBJ;if(!c.sub)c.sub=SUB[CY][3];if(!c.lv)c.lv=LV[CY][0];return c}
function scfg(o){var a=lg('thn.cfg',{})||{};a[CY]=Object.assign(cfg(),o);ls('thn.cfg',a)}
function opts(L,v){return L.map(function(x){return '<option'+(x==v?' selected':'')+'>'+E(x)+'</option>'}).join('')}
function head(t,sub){var p=P(),c=cfg();return '<div class="th-hd"><div class="r"><div>الأكاديمية الجهوية: <b>'+E(p.acad||'……………')+'</b></div><div>المديرية الإقليمية: <b>'+E(p.dir||'……………')+'</b></div><div>المؤسسة: <b>'+E(p.school||'……………')+'</b></div></div><img src="/hm-logo.jpg" alt="شعار الوزارة"><div class="l"><div>الموسم الدراسي: <b><bdi>'+E(p.year)+'</bdi></b></div><div>الأستاذ(ة): <b>'+E(p.name||'……………')+'</b></div><div>المادة: <b>'+E(c.sub)+'</b></div></div></div><div class="th-tt"><h2>'+E(t)+'</h2>'+(sub?'<small>'+sub+'</small>':'')+'<i></i></div>'}
function foot(){return '<div class="th-ft"><span>'+CYN[CY]+'</span><span>معين الأستاذ · mouinoustad.com</span></div>'}
function profBox(){var p=P(),F=[['acad','الأكاديمية الجهوية'],['dir','المديرية الإقليمية'],['school','المؤسسة'],['name','اسم الأستاذ(ة)'],['year','الموسم الدراسي']];
 return '<details class="th-me"><summary>✍️ معلوماتي <small>'+(p.school?E(p.school):'تظهر في رأس كل الوثائق')+'</small></summary><div class="th-g2">'+F.map(function(f){return '<label><span>'+f[1]+'</span><input data-p="'+f[0]+'" value="'+E(p[f[0]]||'')+'"></label>'}).join('')+'</div></details>'}
function bar(){return '<div class="th-bar"><button data-a="pdf" class="pr">⬇ تنزيل PDF</button><button data-a="word" class="wd">ملف Word</button><button data-a="print">طباعة</button></div><p class="th-note">✏️ يمكنك تعديل أي نص داخل الورقة مباشرة قبل التنزيل.</p>'}
function word(name){var out=$('th-out');if(!out)return;var css='body{font-family:Arial;direction:rtl}table{border-collapse:collapse;width:100%}td,th{border:1px solid #555;padding:4pt}th{background:#e7ecf5}.th-hd{font-size:10pt}img{width:70pt}h2{text-align:center}';
 var h='<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>'+css+'</style></head><body dir="rtl">'+out.innerHTML.replace(/src="\/hm-logo\.jpg"/g,'src="https://mouinoustad.com/hm-logo.jpg" width="80"')+'</body></html>';
 var b=new Blob(['\ufeff'+h],{type:'application/msword'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name+'.doc';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);a.remove()},1500)}
function doBar(name){W.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a,nm=name();
 if(a=='pdf'){if(window.PDFKIT)PDFKIT.save([].slice.call(document.querySelectorAll('#th-out .tp')),nm);else window.print()}else if(a=='word')word(nm);else if(a=='print')window.print()})}
function fit(){var o=$('th-out');if(!o)return;var w=o.parentNode.clientWidth;[].forEach.call(o.querySelectorAll('.tp'),function(p){var pw=p.classList.contains('ls')?1123:794;p.style.zoom=Math.min(1,(w-8)/pw)})}
window.addEventListener('resize',fit);
W.addEventListener('input',function(e){var t=e.target;if(t.dataset.p!=null){var p=lg('muh.doc',{})||{};p[t.dataset.p]=t.value;ls('muh.doc',p);if(window.THR)THR()}});
/* ===== الأقسام والنقط ===== */
function CLS(){return lg('thn.cls',[])||[]}function SCLS(a){ls('thn.cls',a)}
function curC(){var a=CLS(),id=lg('thn.cur',null);return a.filter(function(c){return c.id==id})[0]||a[0]||null}
function nz(v){v=String(v==null?'':v).replace(',','.').trim();if(v==='')return null;v=+v;return isFinite(v)?Math.max(0,Math.min(20,v)):null}
function avg(s,c){var a=[];for(var i=1;i<=c.nf;i++){var v=nz(s['f'+i]);if(v!=null)a.push(v)}if(c.act){var x=nz(s.act);if(x!=null)a.push(x)}return a.length?a.reduce(function(p,q){return p+q},0)/a.length:null}
function f2(v){return v==null?'':(Math.round(v*100)/100).toFixed(2)}
function stats(c){var L=c.st.map(function(s){return {n:s.n,m:s.m,a:avg(s,c)}}),V=L.filter(function(x){return x.a!=null}).map(function(x){return x.a});
 var o={L:L,n:L.length,ev:V.length,mean:V.length?V.reduce(function(p,q){return p+q},0)/V.length:null,max:V.length?Math.max.apply(0,V):null,min:V.length?Math.min.apply(0,V):null,ok:V.filter(function(v){return v>=10}).length};
 var B=[['ممتاز','16 فما فوق',16,21,'#0f4c3a'],['حسن جدًا','14 – 16',14,16,'#2b8a3e'],['حسن','12 – 14',12,14,'#5c940d'],['مستحسن','10 – 12',10,12,'#c9a34a'],['متوسط','8 – 10',8,10,'#e8590c'],['ضعيف','أقل من 8',0,8,'#c92a2a']];
 o.B=B.map(function(b){var m=L.filter(function(x){return x.a!=null&&x.a>=b[2]&&x.a<b[3]});return {t:b[0],r:b[1],c:b[4],n:m.length,who:m}});
 if(V.length){var mu=o.mean;o.sd=Math.sqrt(V.reduce(function(p,q){return p+(q-mu)*(q-mu)},0)/V.length)}return o}
function classPicker(){var a=CLS(),c=curC();return '<div class="th-cls"><label><span>القسم</span><select id="th-c">'+(a.length?a.map(function(x){return '<option value="'+x.id+'"'+(c&&x.id==c.id?' selected':'')+'>'+E(x.name)+' · '+E(x.lv)+'</option>'}).join(''):'<option>لا توجد أقسام بعد</option>')+'</select></label><button id="th-nc" type="button">➕ قسم جديد</button>'+(c?'<button id="th-dc" type="button" class="ghost">حذف القسم</button>':'')+'</div>'}
function newClass(){var nm=prompt('اسم القسم (مثال: 3/2)');if(!nm)return;var a=CLS(),c={id:Date.now(),name:nm,lv:cfg().lv,nf:CY=='i'?3:2,act:true,st:[]};a.push(c);SCLS(a);ls('thn.cur',c.id);render()}
function nuqat(){var c=curC(),h=profBox()+'<div class="th-card"><div class="th-row"><label><span>المستوى</span><select id="th-lv">'+opts(LV[CY],c?c.lv:cfg().lv)+'</select></label><label><span>المادة</span><select id="th-sb">'+opts(SUB[CY],cfg().sub)+'</select></label></div>'+classPicker();
 if(!c){W.innerHTML=h+'<p class="th-empty">ابدأ بإنشاء قسمك الأول، ثم أدخل أسماء التلاميذ ونقطهم. كل شيء يُحفظ على جهازك فقط.</p></div>';return}
 h+='<div class="th-row"><label><span>عدد الفروض المحروسة</span><select id="th-nf">'+opts(['1','2','3','4'],String(c.nf))+'</select></label><label class="ck"><input type="checkbox" id="th-act"'+(c.act?' checked':'')+'> احتساب الأنشطة المندمجة</label></div>';
 h+='<details class="th-imp"'+(c.st.length?'':' open')+'><summary>📋 إضافة التلاميذ (لصق من Excel أو مسار)</summary><p class="th-sm">الصق عمودًا من الأسماء، أو عمودين: رمز مسار ثم الاسم (أو الاسم ثم الرمز). كل تلميذ في سطر.</p><textarea id="th-paste" rows="5" placeholder="J123456789	آدم بناني"></textarea><button id="th-add" type="button">إضافة إلى القسم</button></details>';
 h+='<div class="th-scroll"><table class="th-grid"><thead><tr><th>#</th><th>الاسم</th>';for(var i=1;i<=c.nf;i++)h+='<th>الفرض '+i+'</th>';if(c.act)h+='<th>الأنشطة</th>';h+='<th>المعدل</th><th></th></tr></thead><tbody>';
 c.st.forEach(function(s,k){var a=avg(s,c);h+='<tr><td>'+(k+1)+'</td><td class="nm">'+E(s.n)+(s.m?'<small>'+E(s.m)+'</small>':'')+'</td>';for(var i=1;i<=c.nf;i++)h+='<td><input inputmode="decimal" data-k="'+k+'" data-f="f'+i+'" value="'+E(s['f'+i]||'')+'"></td>';if(c.act)h+='<td><input inputmode="decimal" data-k="'+k+'" data-f="act" value="'+E(s.act||'')+'"></td>';h+='<td class="av'+(a!=null&&a<10?' lo':'')+'" id="av'+k+'">'+f2(a)+'</td><td><button class="x" data-del="'+k+'" title="حذف">×</button></td></tr>'});
 h+='</tbody></table></div>';var S=stats(c);
 h+='<div class="th-kpi"><span><b>'+S.n+'</b>تلميذ(ة)</span><span><b>'+(S.mean==null?'—':f2(S.mean))+'</b>معدل القسم</span><span><b>'+(S.ev?Math.round(S.ok/S.ev*100)+'%':'—')+'</b>نسبة النجاح</span><span><b>'+(S.max==null?'—':f2(S.max))+'</b>أعلى معدل</span></div>';
 h+='<div class="th-acts"><button id="th-xls" type="button">📊 تصدير Excel</button><button id="th-sheet" type="button">🖨️ ورقة النقط PDF</button><a class="go" href="thn-'+CY+'-majlis">📈 تقرير مجلس القسم ‹</a></div></div><div class="th-prev" id="th-pv" hidden><div id="th-out"></div>'+bar()+'</div>';
 W.innerHTML=h}
function sheetHTML(c){var S=stats(c),h='<div class="tp ls">'+head('ورقة نقط المراقبة المستمرة','القسم: '+E(c.name)+' · '+E(c.lv))+'<table class="th-t"><tr><th>#</th><th>رمز مسار</th><th>الاسم الكامل</th>';for(var i=1;i<=c.nf;i++)h+='<th>الفرض '+i+'</th>';if(c.act)h+='<th>الأنشطة المندمجة</th>';h+='<th>معدل المراقبة المستمرة</th></tr>';
 S.L.forEach(function(x,k){var s=c.st[k];h+='<tr><td>'+(k+1)+'</td><td>'+E(s.m||'')+'</td><td class="nm">'+E(s.n)+'</td>';for(var i=1;i<=c.nf;i++)h+='<td>'+E(s['f'+i]||'')+'</td>';if(c.act)h+='<td>'+E(s.act||'')+'</td>';h+='<td><b>'+f2(x.a)+'</b></td></tr>'});
 return h+'</table><div class="th-sg"><span>توقيع الأستاذ(ة)</span><span>توقيع السيد(ة) المدير(ة)</span></div>'+foot()+'</div>'}
function xls(c){var h='<table border="1"><tr><th>#</th><th>رمز مسار</th><th>الاسم</th>';for(var i=1;i<=c.nf;i++)h+='<th>الفرض '+i+'</th>';if(c.act)h+='<th>الأنشطة</th>';h+='<th>المعدل</th></tr>';c.st.forEach(function(s,k){h+='<tr><td>'+(k+1)+'</td><td>'+E(s.m||'')+'</td><td>'+E(s.n)+'</td>';for(var i=1;i<=c.nf;i++)h+='<td>'+E(s['f'+i]||'')+'</td>';if(c.act)h+='<td>'+E(s.act||'')+'</td>';h+='<td>'+f2(avg(s,c))+'</td></tr>'});h+='</table>';
 var b=new Blob(['\ufeff<html><head><meta charset="utf-8"></head><body dir="rtl">'+h+'</body></html>'],{type:'application/vnd.ms-excel'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='نقط-'+c.name.replace(/[\\/:*?"<>|]+/g,'-')+'.xls';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);a.remove()},1500)}
/* ===== تقرير مجلس القسم ===== */
function majlis(){var c=curC(),h=profBox()+'<div class="th-card">'+classPicker();
 if(!c||!c.st.length){W.innerHTML=h+'<p class="th-empty">أدخل نقط القسم أولًا في <a href="thn-'+CY+'-nuqat">نقط المراقبة المستمرة</a>، ثم عد إلى هنا ليُبنى التقرير تلقائيًا.</p></div>';return}
 var R=lg('thn.maj',{})[c.id]||{};h+='<div class="th-row"><label><span>الدورة</span><select id="th-ses">'+opts(['الدورة الأولى','الدورة الثانية'],R.ses||'الدورة الأولى')+'</select></label><label><span>تاريخ المجلس</span><input id="th-dt" value="'+E(R.dt||'')+'" placeholder="مثال: 25/01/2027"></label></div>';
 h+='<label class="w"><span>ملاحظات الأستاذ(ة) حول القسم</span><textarea id="th-obs" rows="3">'+E(R.obs||'')+'</textarea></label></div><div class="th-prev"><div id="th-out"></div>'+bar()+'</div>';W.innerHTML=h;outMaj()}
function outMaj(){var c=curC();if(!c)return;var R=lg('thn.maj',{})[c.id]||{},S=stats(c),ses=R.ses||'الدورة الأولى',mx=Math.max.apply(0,S.B.map(function(b){return b.n}).concat([1]));
 var h='<div class="tp">'+head('تقرير مجلس القسم',E(ses)+' · القسم: '+E(c.name)+' · '+E(c.lv)+(R.dt?' · بتاريخ <bdi>'+E(R.dt)+'</bdi>':''));
 h+='<div class="th-k4"><span><b>'+S.n+'</b>عدد التلاميذ</span><span><b>'+(S.mean==null?'—':f2(S.mean))+'</b>معدل القسم</span><span><b>'+(S.ev?Math.round(S.ok/S.ev*100)+'%':'—')+'</b>الحاصلون على 10 فأكثر</span><span><b>'+(S.sd==null?'—':f2(S.sd))+'</b>الانحراف المعياري</span></div>';
 h+='<h3>1. توزيع التلاميذ حسب المعدل</h3><table class="th-t"><tr><th>الفئة</th><th>المجال</th><th>العدد</th><th>النسبة</th><th style="width:38%">التمثيل</th></tr>'+S.B.map(function(b){return '<tr><td><b style="color:'+b.c+'">'+b.t+'</b></td><td>'+b.r+'</td><td>'+b.n+'</td><td>'+(S.ev?Math.round(b.n/S.ev*100):0)+'%</td><td><i class="th-b" style="width:'+(b.n/mx*100)+'%;background:'+b.c+'"></i></td></tr>'}).join('')+'</table>';
 h+='<h3>2. أعلى وأدنى معدل</h3><p>أعلى معدل: <b>'+(S.max==null?'—':f2(S.max))+'</b> · أدنى معدل: <b>'+(S.min==null?'—':f2(S.min))+'</b></p>';
 var top=S.L.filter(function(x){return x.a!=null}).sort(function(a,b){return b.a-a.a}).slice(0,5),low=S.L.filter(function(x){return x.a!=null&&x.a<10});
 h+='<h3>3. المتفوقون (للتنويه والتشجيع)</h3><p>'+(top.length?top.map(function(x){return E(x.n)+' ('+f2(x.a)+')'}).join('، '):'—')+'</p>';
 h+='<h3>4. التلاميذ المعنيون بالدعم ('+low.length+')</h3><p>'+(low.length?low.map(function(x){return E(x.n)+' ('+f2(x.a)+')'}).join('، '):'لا يوجد تلميذ دون المعدل.')+'</p>';
 var rate=S.ev?S.ok/S.ev:0,read=rate>=.75?'نتائج القسم جيدة إجمالًا، ويُستحسن الاستمرار في الإيقاع نفسه مع أنشطة إغناء للمتفوقين.':rate>=.5?'نتائج القسم متوسطة، ويحتاج جزء من التلاميذ إلى دعم منتظم في المكتسبات الأساس.':'نتائج القسم دون المأمول، ويتطلب الأمر خطة دعم مكثفة وتواصلًا مع الأسر.';
 h+='<h3>5. قراءة في النتائج</h3><p>'+read+(R.obs?'<br>'+E(R.obs).replace(/\n/g,'<br>'):'')+'</p>';
 h+='<h3>6. المقترحات والقرارات</h3><ul><li>تنظيم حصص دعم للمجموعة المعنية بتمارين متدرجة وتصحيح فوري.</li><li>إشعار أسر التلاميذ المتعثرين وتتبع تطورهم في الدورة الموالية.</li><li>تنويه المتفوقين وإشراكهم في دعم زملائهم (التعلم بالأقران).</li><li>تنسيق مع أساتذة القسم حول التلاميذ الذين يتكرر تعثرهم في عدة مواد.</li></ul>';
 h+='<div class="th-sg"><span>توقيع الأستاذ(ة)</span><span>رئيس(ة) مجلس القسم</span></div>'+foot()+'</div>';$('th-out').innerHTML=h;fit()}
/* ===== مولّد الفروض ===== */
var LVL=['معرفة واسترجاع','فهم','تطبيق','تحليل وحل مسائل'];
function FD(){var d=lg('thn.frd',null);if(!d)d={no:'1',ses:'الدورة الأولى',dur:'ساعة واحدة',ex:[{t:'التمرين الأول',p:'5',l:'0',c:''},{t:'التمرين الثاني',p:'7',l:'2',c:''},{t:'التمرين الثالث',p:'8',l:'3',c:''}]};return d}
function furud(){var d=FD(),c=cfg(),h=profBox()+'<div class="th-card"><div class="th-row"><label><span>المستوى</span><select id="th-lv">'+opts(LV[CY],c.lv)+'</select></label><label><span>المادة</span><select id="th-sb">'+opts(SUB[CY],c.sub)+'</select></label></div>';
 h+='<div class="th-row"><label><span>رقم الفرض</span><select data-d="no">'+opts(['1','2','3','4'],d.no)+'</select></label><label><span>الدورة</span><select data-d="ses">'+opts(['الدورة الأولى','الدورة الثانية'],d.ses)+'</select></label><label><span>المدة</span><input data-d="dur" value="'+E(d.dur)+'"></label></div>';
 h+='<div class="th-ex">'+d.ex.map(function(x,i){return '<div class="th-e"><div class="th-row"><label><span>العنوان</span><input data-e="'+i+'" data-k="t" value="'+E(x.t)+'"></label><label class="sm"><span>النقط</span><input inputmode="decimal" data-e="'+i+'" data-k="p" value="'+E(x.p)+'"></label><label><span>المستوى المعرفي</span><select data-e="'+i+'" data-k="l">'+LVL.map(function(l,j){return '<option value="'+j+'"'+(String(j)==String(x.l)?' selected':'')+'>'+l+'</option>'}).join('')+'</select></label><button class="x" data-rm="'+i+'" type="button">×</button></div><textarea data-e="'+i+'" data-k="c" rows="4" placeholder="نص التمرين وأسئلته…">'+E(x.c)+'</textarea></div>'}).join('')+'</div>';
 var tot=d.ex.reduce(function(p,x){return p+(+String(x.p).replace(',','.')||0)},0);
 h+='<div class="th-acts"><button id="th-ae" type="button">➕ تمرين</button><span class="th-tot'+(tot==20?'':' bad')+'">المجموع: '+tot+' / 20'+(tot==20?' ✓':'')+'</span></div></div><div class="th-prev"><div id="th-out"></div>'+bar()+'</div>';W.innerHTML=h;outFrd()}
function outFrd(){var d=FD(),c=cfg(),p=P();var tot=d.ex.reduce(function(s,x){return s+(+String(x.p).replace(',','.')||0)},0);
 var h='<div class="tp"><div class="th-hd"><div class="r"><div>الأكاديمية الجهوية: <b>'+E(p.acad||'……………')+'</b></div><div>المديرية الإقليمية: <b>'+E(p.dir||'……………')+'</b></div><div>المؤسسة: <b>'+E(p.school||'……………')+'</b></div></div><img src="/hm-logo.jpg" alt=""><div class="l"><div>المادة: <b>'+E(c.sub)+'</b></div><div>المستوى: <b>'+E(c.lv)+'</b></div><div>المدة: <b>'+E(d.dur)+'</b></div></div></div>';
 h+='<div class="th-tt"><h2>الفرض المحروس رقم '+E(d.no)+'</h2><small>'+E(d.ses)+' · الموسم الدراسي <bdi>'+E(p.year)+'</bdi></small><i></i></div><table class="th-t th-id"><tr><td>الاسم الكامل: ………………………………</td><td>القسم: ………</td><td>الرقم: ……</td><td class="nt">النقطة: ……… / 20</td></tr></table>';
 d.ex.forEach(function(x){h+='<div class="th-exo"><h4><span>'+E(x.t)+'</span><em>('+E(x.p)+' ن)</em></h4><div>'+(x.c?E(x.c).replace(/\n/g,'<br>'):'<span class="ph">…</span>')+'</div></div>'});
 h+='<p class="th-gl">بالتوفيق ✦</p>'+foot()+'</div>';
 var pl=[0,0,0,0];d.ex.forEach(function(x){pl[+x.l||0]+=(+String(x.p).replace(',','.')||0)});
 h+='<div class="tp">'+head('جدول التخصيص وسلّم التنقيط','الفرض رقم '+E(d.no)+' · '+E(d.ses)+' · '+E(c.lv));
 h+='<h3>1. جدول التخصيص</h3><table class="th-t"><tr><th>المستوى المعرفي</th><th>النقط</th><th>النسبة</th><th>التمارين</th></tr>'+LVL.map(function(l,j){return '<tr><td>'+l+'</td><td>'+pl[j]+'</td><td>'+(tot?Math.round(pl[j]/tot*100):0)+'%</td><td>'+d.ex.filter(function(x){return (+x.l||0)==j}).map(function(x){return E(x.t)}).join('، ')+'</td></tr>'}).join('')+'<tr><th>المجموع</th><th>'+tot+'</th><th>100%</th><th></th></tr></table>';
 h+='<h3>2. سلّم التنقيط</h3><table class="th-t"><tr><th>التمرين</th><th>النقط</th><th>عناصر الإجابة ومؤشرات التصحيح</th></tr>'+d.ex.map(function(x){return '<tr><td>'+E(x.t)+'</td><td>'+E(x.p)+'</td><td style="height:22mm"></td></tr>'}).join('')+'</table>';
 h+='<h3>3. توجيهات</h3><ul><li>يُراعى في الفرض التدرج من المعرفة إلى التطبيق ثم التحليل وحل المسائل.</li><li>يُبنى الفرض وفق الإطار المرجعي للمادة والمستوى، ويُصحَّح بسلّم معلن للتلاميذ.</li><li>تُستثمر النتائج في تحديد حاجات الدعم والمعالجة.</li></ul>'+foot()+'</div>';
 $('th-out').innerHTML=h;fit()}
/* ===== الجذاذة ===== */
function JD(){return lg('thn.jdh',{dars:'',mudda:'55 دقيقة',kifaya:'',ahdaf:'',qabli:'',wasail:'',tamhid:'',bina:'',taqwim:'',daam:''})}
function jadhadha(){var d=JD(),c=cfg(),F=[['dars','عنوان الدرس'],['mudda','المدة']],T=[['kifaya','الكفاية المستهدفة'],['ahdaf','الأهداف التعلمية'],['qabli','المكتسبات القبلية'],['wasail','الوسائل الديداكتيكية'],['tamhid','التمهيد ووضعية الانطلاق'],['bina','بناء التعلمات (أنشطة الأستاذ والمتعلم)'],['taqwim','التقويم'],['daam','الدعم والامتداد']];
 var h=profBox()+'<div class="th-card"><div class="th-row"><label><span>المستوى</span><select id="th-lv">'+opts(LV[CY],c.lv)+'</select></label><label><span>المادة</span><select id="th-sb">'+opts(SUB[CY],c.sub)+'</select></label></div><div class="th-row">'+F.map(function(f){return '<label><span>'+f[1]+'</span><input data-j="'+f[0]+'" value="'+E(d[f[0]])+'"></label>'}).join('')+'</div>'+T.map(function(f){return '<label class="w"><span>'+f[1]+'</span><textarea data-j="'+f[0]+'" rows="2">'+E(d[f[0]])+'</textarea></label>'}).join('')+'</div><div class="th-prev"><div id="th-out"></div>'+bar()+'</div>';W.innerHTML=h;outJd()}
function outJd(){var d=JD(),c=cfg(),v=function(k){return d[k]?E(d[k]).replace(/\n/g,'<br>'):'<span class="ph">…</span>'};
 var h='<div class="tp">'+head('جذاذة درس',E(c.lv))+'<table class="th-t th-kv"><tr><th>الدرس</th><td>'+v('dars')+'</td><th>المدة</th><td>'+v('mudda')+'</td></tr><tr><th>الكفاية</th><td colspan="3">'+v('kifaya')+'</td></tr><tr><th>الأهداف</th><td colspan="3">'+v('ahdaf')+'</td></tr><tr><th>المكتسبات القبلية</th><td colspan="3">'+v('qabli')+'</td></tr><tr><th>الوسائل</th><td colspan="3">'+v('wasail')+'</td></tr></table>';
 h+='<table class="th-t th-st"><tr><th style="width:22%">المراحل</th><th>الأنشطة والإجراءات</th></tr><tr><th>التمهيد</th><td>'+v('tamhid')+'</td></tr><tr><th>بناء التعلمات</th><td>'+v('bina')+'</td></tr><tr><th>التقويم</th><td>'+v('taqwim')+'</td></tr><tr><th>الدعم والامتداد</th><td>'+v('daam')+'</td></tr></table>'+foot()+'</div>';$('th-out').innerHTML=h;fit()}
/* ===== دفتر النصوص ===== */
function DN(){return lg('thn.dft',[])||[]}
function daftar(){var L=DN(),c=cfg(),h=profBox()+'<div class="th-card"><div class="th-row"><label><span>المستوى</span><select id="th-lv">'+opts(LV[CY],c.lv)+'</select></label><label><span>المادة</span><select id="th-sb">'+opts(SUB[CY],c.sub)+'</select></label></div><div class="th-row"><label><span>التاريخ</span><input type="date" id="dn-d"></label><label><span>القسم</span><input id="dn-c" placeholder="3/2"></label></div><label class="w"><span>الدرس والأنشطة المنجزة</span><textarea id="dn-t" rows="2"></textarea></label><label class="w"><span>الواجب المنزلي / ملاحظات</span><input id="dn-w"></label><div class="th-acts"><button id="dn-add" type="button">➕ إضافة الحصة</button><span class="th-sm">'+L.length+' حصة مسجلة</span></div></div><div class="th-prev"><div id="th-out"></div>'+bar()+'</div>';W.innerHTML=h;outDn()}
function outDn(){var L=DN(),h='<div class="tp ls">'+head('دفتر النصوص',E(cfg().lv))+'<table class="th-t"><tr><th style="width:12%">التاريخ</th><th style="width:9%">القسم</th><th>الدرس والأنشطة المنجزة</th><th style="width:24%">الواجب / ملاحظات</th><th style="width:5%"></th></tr>'+(L.length?L.map(function(x,i){return '<tr><td><bdi>'+E(x.d)+'</bdi></td><td>'+E(x.c)+'</td><td>'+E(x.t).replace(/\n/g,'<br>')+'</td><td>'+E(x.w)+'</td><td><button class="x nop" data-dn="'+i+'">×</button></td></tr>'}).join(''):'<tr><td colspan="5" style="height:30mm;color:#999">أضف أول حصة من الاستمارة أعلاه.</td></tr>')+'</table>'+foot()+'</div>';$('th-out').innerHTML=h;fit()}
/* ===== التوزيع السنوي ===== */
var WK=34;function TZ(){var k='thn.tzw|'+CY+'|'+cfg().lv+'|'+cfg().sub;return {k:k,d:lg(k,{})}}
function tawzi(){var c=cfg(),t=TZ(),h=profBox()+'<div class="th-card"><div class="th-row"><label><span>المستوى</span><select id="th-lv">'+opts(LV[CY],c.lv)+'</select></label><label><span>المادة</span><select id="th-sb">'+opts(SUB[CY],c.sub)+'</select></label></div><p class="th-sm">اكتب درس أو محور كل أسبوع؛ يُحفظ التوزيع لكل مادة ومستوى، ويُطبع جاهزًا. اترك أسابيع العطل والتقويم والدعم كما تقتضيه برمجة المؤسسة.</p><div class="th-wk">';
 for(var i=1;i<=WK;i++)h+='<label><span>الأسبوع '+i+'</span><input data-w="'+i+'" value="'+E(t.d[i]||'')+'"></label>';h+='</div></div><div class="th-prev"><div id="th-out"></div>'+bar()+'</div>';W.innerHTML=h;outTz()}
function outTz(){var t=TZ(),c=cfg(),half=Math.ceil(WK/2),h='<div class="tp">'+head('التوزيع السنوي',E(c.lv)+' · '+E(c.sub))+'<div class="th-2c">';[[1,half],[half+1,WK]].forEach(function(r,j){h+='<table class="th-t"><tr><th colspan="2">'+(j?'الدورة الثانية':'الدورة الأولى')+'</th></tr>';for(var i=r[0];i<=r[1];i++)h+='<tr><td style="width:22%">الأسبوع '+i+'</td><td>'+E(t.d[i]||'')+'</td></tr>';h+='</table>'});h+='</div>'+foot()+'</div>';$('th-out').innerHTML=h;fit()}
/* ===== التوجيه والأحداث ===== */
var R={nuqat:[nuqat,function(){var c=curC();return 'نقط-'+(c?c.name:'')}],majlis:[majlis,function(){var c=curC();return 'تقرير-مجلس-القسم-'+(c?c.name:'')}],furud:[furud,function(){return 'فرض-'+FD().no+'-'+cfg().sub}],jadhadha:[jadhadha,function(){return 'جذاذة-'+(JD().dars||cfg().sub)}],daftar:[daftar,function(){return 'دفتر-النصوص'}],tawzi:[tawzi,function(){return 'التوزيع-السنوي-'+cfg().sub}]};
function render(){(R[TOOL]||R.nuqat)[0]();fit()}
window.THR=function(){var f={majlis:outMaj,furud:outFrd,jadhadha:outJd,daftar:outDn,tawzi:outTz}[TOOL];if(f)f();else if(TOOL=='nuqat'&&!$('th-pv').hidden){$('th-out').innerHTML=sheetHTML(curC());fit()}};
doBar(function(){return (R[TOOL]||R.nuqat)[1]().replace(/\s+/g,'-')});
W.addEventListener('change',function(e){var t=e.target,c;
 if(t.id=='th-lv'){scfg({lv:t.value});if(TOOL=='nuqat'){c=curC();if(c){var a=CLS();a.forEach(function(x){if(x.id==c.id)x.lv=t.value});SCLS(a)}}render()}
 else if(t.id=='th-sb'){scfg({sub:t.value});render()}
 else if(t.id=='th-c'){ls('thn.cur',+t.value);render()}
 else if(t.id=='th-nf'||t.id=='th-act'){var a=CLS();c=curC();a.forEach(function(x){if(x.id==c.id){x.nf=+$('th-nf').value;x.act=$('th-act').checked}});SCLS(a);render()}
 else if(t.id=='th-ses'||t.id=='th-dt'){saveMaj()}
 else if(t.dataset.d!=null){var d=FD();d[t.dataset.d]=t.value;ls('thn.frd',d);outFrd()}
 else if(t.dataset.e!=null&&t.tagName=='SELECT'){var d=FD();d.ex[+t.dataset.e][t.dataset.k]=t.value;ls('thn.frd',d);outFrd()}});
function saveMaj(){var c=curC(),o=lg('thn.maj',{});o[c.id]={ses:$('th-ses').value,dt:$('th-dt').value,obs:$('th-obs').value};ls('thn.maj',o);outMaj()}
W.addEventListener('input',function(e){var t=e.target;
 if(t.dataset.f){var a=CLS(),c=curC();a.forEach(function(x){if(x.id==c.id){x.st[+t.dataset.k][t.dataset.f]=t.value;var v=avg(x.st[+t.dataset.k],x),el=$('av'+t.dataset.k);if(el){el.textContent=f2(v);el.className='av'+(v!=null&&v<10?' lo':'')}}});SCLS(a)}
 else if(t.id=='th-obs'||t.id=='th-dt')saveMaj();
 else if(t.dataset.d!=null&&t.tagName=='INPUT'){var d=FD();d[t.dataset.d]=t.value;ls('thn.frd',d);outFrd()}
 else if(t.dataset.e!=null&&t.tagName!='SELECT'){var d=FD();d.ex[+t.dataset.e][t.dataset.k]=t.value;ls('thn.frd',d);outFrd();if(t.dataset.k=='p'){var tot=d.ex.reduce(function(p,x){return p+(+String(x.p).replace(',','.')||0)},0),el=W.querySelector('.th-tot');el.textContent='المجموع: '+tot+' / 20'+(tot==20?' ✓':'');el.className='th-tot'+(tot==20?'':' bad')}}
 else if(t.dataset.j){var j=JD();j[t.dataset.j]=t.value;ls('thn.jdh',j);outJd()}
 else if(t.dataset.w){var z=TZ();z.d[t.dataset.w]=t.value;ls(z.k,z.d);outTz()}});
W.addEventListener('click',function(e){var t=e.target;if(t.closest('[data-a]'))return;
 if(t.id=='th-nc')newClass();
 else if(t.id=='th-dc'){var c=curC();if(c&&confirm('حذف القسم «'+c.name+'» ونقطه نهائيًا من هذا الجهاز؟')){SCLS(CLS().filter(function(x){return x.id!=c.id}));ls('thn.cur',null);render()}}
 else if(t.id=='th-add'){var a=CLS(),c=curC(),L=$('th-paste').value.split(/\n+/).map(function(x){return x.trim()}).filter(Boolean);a.forEach(function(x){if(x.id==c.id)L.forEach(function(r){var p=r.split(/\t|;|,/).map(function(z){return z.trim()}).filter(Boolean),m='',n=p[0];if(p.length>1){if(/^[A-Za-z]\d{6,}/.test(p[0])){m=p[0];n=p[1]}else if(/^[A-Za-z]\d{6,}/.test(p[1])){m=p[1]}}x.st.push({n:n,m:m})})});SCLS(a);render()}
 else if(t.dataset.del!=null){var a=CLS(),c=curC();a.forEach(function(x){if(x.id==c.id)x.st.splice(+t.dataset.del,1)});SCLS(a);render()}
 else if(t.id=='th-xls')xls(curC());
 else if(t.id=='th-sheet'){$('th-pv').hidden=false;$('th-out').innerHTML=sheetHTML(curC());fit();$('th-pv').scrollIntoView({behavior:'smooth'})}
 else if(t.id=='th-ae'){var d=FD();d.ex.push({t:'التمرين '+(d.ex.length+1),p:'',l:'2',c:''});ls('thn.frd',d);furud()}
 else if(t.dataset.rm!=null){var d=FD();d.ex.splice(+t.dataset.rm,1);ls('thn.frd',d);furud()}
 else if(t.id=='dn-add'){var L=DN();if(!$('dn-t').value.trim())return;L.unshift({d:$('dn-d').value,c:$('dn-c').value,t:$('dn-t').value,w:$('dn-w').value});ls('thn.dft',L);daftar()}
 else if(t.dataset.dn!=null){var L=DN();L.splice(+t.dataset.dn,1);ls('thn.dft',L);outDn()}});
render();
})();
