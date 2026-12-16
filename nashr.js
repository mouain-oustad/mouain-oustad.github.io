/* لوحة نشر المستجدات التربوية – تنشر إلى GitHub مباشرة، والرمز لا يُحفظ */
(function(){
var $=function(i){return document.getElementById(i)};
var MO=['يناير','فبراير','مارس','أبريل','ماي','يونيو','يوليوز','غشت','شتنبر','أكتوبر','نونبر','دجنبر'];
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function dAr(iso){var d=new Date(iso);return d.getDate()+' '+MO[d.getMonth()]+' '+d.getFullYear()}
function body(t){var out=[],ul=[];String(t||'').replace(/\r/g,'').split(/\n/).forEach(function(l){l=l.trim();if(/^[-•*]\s+/.test(l)){ul.push('<li>'+esc(l.replace(/^[-•*]\s+/,''))+'</li>');return}if(ul.length){out.push('<ul>'+ul.join('')+'</ul>');ul=[]}if(l)out.push('<p>'+esc(l)+'</p>')});if(ul.length)out.push('<ul>'+ul.join('')+'</ul>');return out.join('\n')}
function okUrl(u){return /^https:\/\/[^\s"'<>]+$/.test(u||'')}
window.KH_PAGE=function(n){
 var u='https://mouinoustad.com/'+n.file,img=n.img?'<figure><img src="'+esc(n.img)+'" alt="'+esc(n.title)+'"></figure>':'';
 var src=okUrl(n.src)?'<div class="tip"><strong>المصدر الرسمي:</strong> <a href="'+esc(n.src)+'" rel="noopener" target="_blank">اطّلع على المصدر</a></div>':'';
 var ld={"@context":"https://schema.org","@type":"NewsArticle","headline":n.title,"datePublished":n.date,"dateModified":n.upd||n.date,"inLanguage":"ar","author":{"@type":"Person","name":"ياسين جمراني"},"publisher":{"@type":"Organization","name":"معين الأستاذ"}};
 if(n.img)ld.image='https://mouinoustad.com/'+n.img;
 return '<!DOCTYPE html>\n<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">\n'+
 '<title>'+esc(n.title)+' – معين الأستاذ</title>\n<meta name="description" content="'+esc(n.sum)+'">\n<link rel="canonical" href="'+u+'">\n'+
 '<meta property="og:title" content="'+esc(n.title)+'">\n<meta property="og:description" content="'+esc(n.sum)+'">\n'+(n.img?'<meta property="og:image" content="https://mouinoustad.com/'+esc(n.img)+'">\n':'')+'<meta property="og:type" content="article">\n'+
 '<link rel="icon" href="./icon-192.png">\n<link rel="stylesheet" href="maqalat.css">\n<script type="application/ld+json">'+JSON.stringify(ld).replace(/</g,'\\u003c')+'<\/script>\n</head>\n<body>\n'+
 '<header class="mqh">\n<a class="brand" href="./"><img src="./icon-192.png" alt=""><span>معين الأستاذ</span></a>\n<nav class="bar"><a class="bh" href="./"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M12 3 2 11.5h3V21h5.5v-6h3v6H19v-9.5h3z"/></svg>الرئيسية</a><a class="bt" href="maqalat.html#akhbar">المستجدات التربوية</a><button class="bm" type="button" aria-label="القائمة" aria-expanded="false"><span></span><span></span><span></span></button></nav>\n</header>\n'+
 '<main><div class="paper">\n<h1>'+esc(n.title)+'</h1>\n<div class="meta">'+dAr(n.date)+(n.upd&&n.upd.slice(0,10)!=n.date.slice(0,10)?' · حُدّث في '+dAr(n.upd):'')+'</div>\n'+
 '<p class="lead">'+esc(n.sum)+'</p>\n'+img+'\n'+body(n.txt)+'\n'+src+'\n'+
 '<a class="cta" href="./">جهّز وثائقك في موقع معين الأستاذ<small>جذاذات، مذكرات، فروض، شبكات وتقارير</small></a>\n'+
 '<nav class="ft"><a href="maqalat.html#akhbar">كل المستجدات</a><a href="maqalat.html">مقالات تربوية</a><a href="./about.html">من نحن</a><a href="./contact.html">اتصل بنا</a><a href="./privacy.html">سياسة الخصوصية</a></nav>\n</div></main>\n<script src="mq.js"><\/script>\n</body></html>\n'};
/* GitHub */
function cfg(){var o={owner:$('ow').value.trim(),repo:$('rp').value.trim(),branch:$('br').value.trim()||'main',token:$('tk').value.trim()};['ow','rp','br'].forEach(function(k){try{localStorage.setItem('muh.ns-'+k,$(k).value.trim())}catch(e){}});return o}
['ow','rp','br'].forEach(function(k){try{var v=localStorage.getItem('muh.ns-'+k);if(v)$(k).value=v}catch(e){}});
function b64t(s){return btoa(unescape(encodeURIComponent(s)))}
function unb64(s){return decodeURIComponent(escape(atob(s.replace(/\n/g,''))))}
function api(o,p){return 'https://api.github.com/repos/'+o.owner+'/'+o.repo+'/contents/'+p}
async function ghGet(o,p){var r=await fetch(api(o,p)+'?ref='+encodeURIComponent(o.branch)+'&t='+Date.now(),{headers:{Authorization:'Bearer '+o.token,Accept:'application/vnd.github+json'},cache:'no-store'});if(r.status===404)return null;if(!r.ok)throw new Error(r.status);var j=await r.json();return {sha:j.sha,b64:j.content}}
async function ghPut(o,p,b64,sha,msg){var r=await fetch(api(o,p),{method:'PUT',headers:{Authorization:'Bearer '+o.token,Accept:'application/vnd.github+json','Content-Type':'application/json'},body:JSON.stringify({message:msg,content:b64,branch:o.branch,sha:sha||undefined})});if(!r.ok)throw new Error(r.status+' '+(await r.text()).slice(0,100));return r.json()}
async function ghDel(o,p,msg){var g=await ghGet(o,p);if(!g)return;var r=await fetch(api(o,p),{method:'DELETE',headers:{Authorization:'Bearer '+o.token,Accept:'application/vnd.github+json','Content-Type':'application/json'},body:JSON.stringify({message:msg,sha:g.sha,branch:o.branch})});if(!r.ok)throw new Error(r.status)}
function errTxt(e){var m=String(e&&e.message||e);if(/^401|^403/.test(m))return 'الرمز غير صالح أو لا يملك صلاحية الكتابة على المستودع.';if(/^404/.test(m))return 'المستودع غير موجود: راجع إعدادات المستودع.';if(/^409|^422/.test(m))return 'تعارض في النشر؛ أعد المحاولة بعد لحظات.';if(/fetch/i.test(m))return 'تعذّر الاتصال؛ تحقق من الإنترنت.';return 'تعذّر النشر ('+m+').'}
function msg(t,k){var m=$('msg');m.textContent=t;m.className=k||''}
var BASE=["", "maqalat.html", "khatatat-dhihniya.html", "jadhaza.html", "mudhakkira-yawmiya.html", "mulakhasat.html", "wathaiq-tarbawiya.html", "durus-riyada.html", "furud-imtihanat.html", "daam-muaalaja.html", "nuqat-dawra.html", "shabakat-kifayat.html", "taqarir-nataij.html", "taqarir-anshita.html", "laihat-talamidh.html", "malaf-ghiyab.html", "malaf-ustadh-sanawi.html", "tarl.html", "about.html", "contact.html", "privacy.html"];
function smap(L){var d=new Date().toISOString().slice(0,10),u=BASE.map(function(p){return [p,d]}).concat(L.map(function(x){return [x.file,(x.upd||x.date).slice(0,10)]}));return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+u.map(function(x){return '<url><loc>https://mouinoustad.com/'+x[0]+'</loc><lastmod>'+x[1]+'</lastmod></url>'}).join('\n')+'\n</urlset>\n'}
async function putMap(o,L){try{var g=await ghGet(o,'sitemap.xml');await ghPut(o,'sitemap.xml',b64t(smap(L)),g&&g.sha,'تحديث خريطة الموقع')}catch(e){}}
/* القائمة */
var LIST=[];
async function loadList(){try{var o=cfg();if(o.token){var g=await ghGet(o,'akhbar.json');LIST=g?JSON.parse(unb64(g.b64)):[]}else{var r=await fetch('akhbar.json?t='+Date.now(),{cache:'no-store'});LIST=r.ok?await r.json():[]}}catch(e){LIST=LIST||[]}draw()}
function draw(){var h=LIST.length?LIST.map(function(n,i){return '<div class="it"><span>'+esc(n.title)+'<small>'+dAr(n.date)+'</small></span><button type="button" data-e="'+i+'">تعديل</button><button type="button" class="d" data-d="'+i+'">حذف</button></div>'}).join(''):'<p class="hint">لا توجد أخبار منشورة بعد.</p>';$('ls').innerHTML=h}
$('ls').addEventListener('click',async function(e){var t=e.target;if(t.dataset.e!=null){var n=LIST[+t.dataset.e];$('eid').value=n.id;$('ti').value=n.title;$('su').value=n.sum;$('bd').value=n.txt;$('sr').value=n.src||'';$('im').value='';$('bpub').textContent='احفظ التعديل';msg('تعدّل الآن: «'+n.title+'»');window.scrollTo({top:0,behavior:'smooth'})}
 if(t.dataset.d!=null){var n=LIST[+t.dataset.d],o=cfg();if(!o.token){msg('اكتب رمز الوصول أولًا.','err');return}if(!confirm('حذف الخبر «'+n.title+'» نهائيًا من الموقع؟'))return;
  msg('جارٍ الحذف…');try{var g=await ghGet(o,'akhbar.json'),L=g?JSON.parse(unb64(g.b64)):[];L=L.filter(function(x){return x.id!==n.id});await ghPut(o,'akhbar.json',b64t(JSON.stringify(L,null,1)),g&&g.sha,'حذف خبر: '+n.title);await ghDel(o,n.file,'حذف صفحة خبر');if(n.img)await ghDel(o,n.img,'حذف صورة خبر');await putMap(o,L);LIST=L;draw();msg('✓ حُذف الخبر. يختفي من الموقع خلال دقيقتين.','ok')}catch(err){msg(errTxt(err),'err')}}});
/* الصورة */
function shrink(f){return new Promise(function(res,rej){var u=URL.createObjectURL(f),im=new Image();im.onload=function(){var w=Math.min(1000,im.naturalWidth),h=Math.round(im.naturalHeight*w/im.naturalWidth),c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',0.82))};im.onerror=function(){rej(new Error('img'))};im.src=u})}
function form(){var t=$('ti').value.trim(),s=$('su').value.trim(),b=$('bd').value.trim(),sr=$('sr').value.trim();
 if(t.length<8){msg('اكتب عنوانًا واضحًا للخبر.','err');return null}if(s.length<20){msg('اكتب ملخصًا قصيرًا من جملة أو جملتين.','err');return null}if(b.length<60){msg('نص الخبر قصير جدًا.','err');return null}if(sr&&!okUrl(sr)){msg('رابط المصدر يجب أن يبدأ بـ https://','err');return null}
 return {title:t,sum:s,txt:b,src:sr}}
$('bpv').onclick=async function(){var f=form();if(!f)return;var old=LIST.filter(function(x){return x.id===$('eid').value})[0];f.date=old?old.date:new Date().toISOString();var img='';if($('im').files[0]){try{img=await shrink($('im').files[0])}catch(e){}}else if(old&&old.img)img=old.img;
 var p=$('pv');p.style.display='block';p.innerHTML='<div class="meta">معاينة</div><h1>'+esc(f.title)+'</h1><div class="meta">'+dAr(f.date)+'</div><p class="lead">'+esc(f.sum)+'</p>'+(img?'<figure><img src="'+img+'" alt=""></figure>':'')+body(f.txt)+(okUrl(f.src)?'<div class="tip"><strong>المصدر الرسمي:</strong> <a href="'+esc(f.src)+'" target="_blank" rel="noopener">اطّلع على المصدر</a></div>':'');msg('')};
$('bnew').onclick=function(){['eid','ti','su','bd','sr','im'].forEach(function(k){$(k).value=''});$('bpub').textContent='انشر الخبر';$('pv').style.display='none';msg('')};
$('bpub').onclick=async function(){var f=form();if(!f)return;var o=cfg();if(!o.owner||!o.repo){msg('أكمل إعدادات المستودع.','err');return}if(!o.token){msg('اكتب رمز الوصول من GitHub أولًا.','err');$('tk').focus();return}
 var btn=this;btn.disabled=true;msg('جارٍ النشر…');
 try{var g=await ghGet(o,'akhbar.json'),L=g?JSON.parse(unb64(g.b64)):[],id=$('eid').value,now=new Date().toISOString(),n=L.filter(function(x){return x.id===id})[0];
  if(!n){var d=now.slice(0,10).replace(/-/g,''),r=Math.random().toString(36).slice(2,6);id=d+'-'+r;n={id:id,file:'khabar-'+id+'.html',date:now};L.unshift(n)}else n.upd=now;
  n.title=f.title;n.sum=f.sum;n.txt=f.txt;n.src=f.src;
  if($('im').files[0]){msg('جارٍ رفع الصورة…');var du=await shrink($('im').files[0]),ip='kh-'+n.id+'.jpg',ig=await ghGet(o,ip);await ghPut(o,ip,du.split(',')[1],ig&&ig.sha,'صورة خبر');n.img=ip}
  msg('جارٍ إنشاء صفحة الخبر…');var pg=await ghGet(o,n.file);await ghPut(o,n.file,b64t(KH_PAGE(n)),pg&&pg.sha,(pg?'تعديل':'نشر')+' خبر: '+n.title);
  msg('جارٍ تحديث قائمة المستجدات…');L.sort(function(a,b){return a.date<b.date?1:-1});await ghPut(o,'akhbar.json',b64t(JSON.stringify(L,null,1)),g&&g.sha,'تحديث المستجدات');
  await putMap(o,L);LIST=L;draw();$('eid').value=n.id;$('bpub').textContent='احفظ التعديل';msg('✓ تم النشر. يظهر الخبر في الموقع خلال دقيقتين تقريبًا.','ok')
 }catch(err){msg(errTxt(err),'err')}btn.disabled=false};
window.addEventListener('pagehide',function(){$('tk').value=''});
loadList();
})();
