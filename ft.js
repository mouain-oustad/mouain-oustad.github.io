/* تذييل معين الأستاذ: بلا إطار، بلون خلفية الصفحة كامتداد لها */
(function(){
if(document.querySelector('footer.mft'))return;
var FB='https://www.facebook.com/share/1AH2KrxnA9/',IG='https://www.instagram.com/mouinoustad',WA='https://wa.me/212666434909',GP='https://play.google.com/store/apps/details?id=com.mouinoustad.app';
var APP=!!document.querySelector('.choices,#tabs'),NEWS=document.body.classList.contains('nw');
var I={home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5h4v5"/>',
news:'<rect x="3" y="5" width="15" height="15" rx="2"/><path d="M18 9h3v9a2 2 0 0 1-2 2h-1"/><path d="M7 9h7M7 13h7M7 16h4"/>',
book:'<path d="M12 6c-2.5-1.6-5.5-2-9-1.4v14c3.5-.6 6.5-.2 9 1.4 2.5-1.6 5.5-2 9-1.4v-14C17.5 4 14.5 4.4 12 6z"/><path d="M12 6v14"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
shield:'<path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6z"/><path d="m9 12 2 2 4-4"/>',
doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
share:'<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8 15.7 6.2M8.3 13.2l7.4 4.6"/>',
chat:'<path d="M4 5h16v11H9l-5 4z"/>',calc:'<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 7h8M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>'};
function ic(k){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+I[k]+'</svg>'}
var L=[['./','home','التطبيق'],['maktaba','book','المكتبة التربوية'],['hisab-al-ujra','calc','مساري المهني'],['akhbar','news','أخبار التعليم'],['about','info','من نحن'],['contact','mail','اتصل بنا'],['privacy','shield','سياسة الخصوصية'],['terms','doc','شروط الاستخدام']];
/* ألوان كل صفحة */
var P=APP?{ac:'#2d5fa8',ink:'#1c2a44',mu:'#5b6b86',ln:'#d9cfba'}
     :NEWS?{ac:'#a3241c',ink:'#3b1411',mu:'#7d6660',ln:'#e8cfc6'}
          :{ac:'#0f766e',ink:'#123f38',mu:'#5f7a74',ln:'#cfe3da'};
var F='MftC,Cairo,Tahoma,sans-serif';
var css='@font-face{font-family:MftC;src:url(f-cairo-700.woff2) format("woff2");font-weight:700;font-display:swap}'+
'footer.mft{margin:34px 0 0;padding:0 4px 20px;background:none;border:0;color:'+P.ink+';direction:rtl;text-align:center;font-family:'+F+'}'+
'footer.mft a{text-decoration:none!important}'+
'footer.mft .dv{display:flex;align-items:center;gap:10px;margin:0 0 14px}footer.mft .dv:before,footer.mft .dv:after{content:"";flex:1;height:1px;background:'+P.ln+'}footer.mft .dv i{width:8px;height:8px;transform:rotate(45deg);background:'+P.ac+'}'+
'footer.mft nav{position:static!important;border:0!important;box-shadow:none!important;background:none!important;padding:0!important;margin:0!important;display:flex!important;flex-wrap:wrap;justify-content:center;gap:4px 18px;overflow:visible!important}'+
'footer.mft nav a{display:inline-flex;align-items:center;gap:6px;padding:6px 0;font:700 14.5px/1.5 '+F+';color:'+P.ink+'}footer.mft nav svg,footer.mft .ac svg{width:18px;height:18px;flex:none;color:'+P.ac+'}'+
'footer.mft .ac{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 18px;margin:12px 0 0}footer.mft .ac button{display:inline-flex;align-items:center;gap:6px;border:0;background:none;padding:4px 0;cursor:pointer;font:700 14px '+F+';color:'+P.ac+'}'+
'footer.mft .gp{display:flex;width:max-content;align-items:center;gap:10px;margin:18px auto 4px;background:#111;color:#fff;border-radius:12px;padding:8px 16px 8px 18px;text-decoration:none;box-shadow:0 8px 18px -10px rgba(0,0,0,.6)}footer.mft .gp svg{width:26px;height:26px}footer.mft .gp span{display:flex;flex-direction:column;line-height:1.15;text-align:start}footer.mft .gp small{font:700 10.5px '+F+';opacity:.85}footer.mft .gp b{font:800 17px Arial,sans-serif;letter-spacing:.2px}footer.mft .so{display:flex;justify-content:center;gap:12px;margin:14px 0 10px}footer.mft .so a{width:42px;height:42px;border-radius:50%;color:#fff;display:flex;align-items:center;justify-content:center}footer.mft .so svg{width:22px;height:22px}'+
'footer.mft .cp{font:700 12.5px/1.8 '+F+';color:'+P.mu+'}'+
(APP?'.dev,.dev.hlk,.ftr{display:none!important}@media(prefers-color-scheme:dark){:root:not([data-theme=light]) footer.mft{color:#e2e8f0}:root:not([data-theme=light]) footer.mft nav a{color:#e2e8f0}:root:not([data-theme=light]) footer.mft nav svg,:root:not([data-theme=light]) footer.mft .ac svg,:root:not([data-theme=light]) footer.mft .ac button{color:#8fb4ff}:root:not([data-theme=light]) footer.mft .dv:before,:root:not([data-theme=light]) footer.mft .dv:after{background:#334155}:root:not([data-theme=light]) footer.mft .dv i{background:#8fb4ff}:root:not([data-theme=light]) footer.mft .cp{color:#9fb0cb}}':'')+
'@media print{footer.mft{display:none!important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var y=new Date().getFullYear();if(y<2026)y=2026;
var f=document.createElement('footer');f.className='mft';
f.innerHTML='<div class="dv"><i></i></div><nav aria-label="روابط الموقع">'+L.map(function(x){return '<a href="'+x[0]+'">'+ic(x[1])+'<span>'+x[2]+'</span></a>'}).join('')+'</nav>'+
'<div class="ac"><button type="button" data-x="share">'+ic('share')+(APP?'شارك التطبيق':'شارك الصفحة')+'</button><button type="button" data-x="rep">'+ic('chat')+'أبلغ عن مشكل أو اقترح</button></div>'+
'<a class="gp" href="'+GP+'" target="_blank" rel="noopener" aria-label="حمّل التطبيق من Google Play"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#34a853" d="M3.6 2.3 13.8 12 3.6 21.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z"/><path fill="#fbbc04" d="m17.1 8.7-3.3 3.3 3.3 3.3 3.8-2.1c.8-.5.8-1.7 0-2.2z"/><path fill="#ea4335" d="M3.6 21.7 13.8 12l3.3 3.3-11.6 6.6c-.7.4-1.4.3-1.9-.2z"/><path fill="#4285f4" d="M3.6 2.3c.5-.5 1.2-.6 1.9-.2l11.6 6.6-3.3 3.3z"/></svg><span><small>حمّله من</small><b>Google Play</b></span></a>'+
'<div class="so"><a href="'+FB+'" target="_blank" rel="noopener" aria-label="صفحتنا على فيسبوك" style="background:#1877f2"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V14h2.7v8z"/></svg></a><a href="'+IG+'" target="_blank" rel="noopener" aria-label="حسابنا على إنستغرام" style="background:radial-gradient(circle at 30% 107%,#fdf497 0,#fd5949 45%,#d6249f 60%,#285aeb 90%)"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg></a><a href="'+WA+'" target="_blank" rel="noopener" aria-label="تواصل معنا عبر واتساب" style="background:#25d366"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.3-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1-1.4-1-2.7s.7-1.9.9-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg></a></div>'+
'<div class="cp">© '+y+' معين الأستاذ · مبادرة مستقلة</div>';
f.addEventListener('click',function(e){var b=e.target.closest('[data-x]');if(!b)return;var t=b.dataset.x=='share'?document.querySelector('.ftr [data-act=share]'):document.querySelector('#ct-app');if(t){t.click();return}
 if(b.dataset.x=='rep'){location.href='contact';return}
 var u=location.href.split('#')[0],ti=document.title;
 if(navigator.share){navigator.share({title:ti,url:u}).catch(function(){})}
 else{window.open('https://wa.me/?text='+encodeURIComponent(ti+' '+u),'_blank','noopener')}});
var old=document.querySelector('nav.ft');
if(old){old.parentNode.insertBefore(f,old);old.remove()}
else{var m=document.querySelector('main');(m||document.body).appendChild(f)}
})();

/* v210: أزرار المشاركة تحت كل خبر */
(function(){if(!/\/khabar-/.test(location.pathname)||document.getElementById('nw-sh'))return;
var S=[["واتساب", "#128c4a", "https://wa.me/?text={t}%20{u}", "<path fill=\"currentColor\" d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z\"/>"], ["فيسبوك", "#1877f2", "https://www.facebook.com/sharer/sharer.php?u={u}", "<path fill=\"currentColor\" d=\"M14 8V6.5c0-.7.2-1.2 1.2-1.2H17V2.2C16.6 2.1 15.6 2 14.5 2 12.1 2 10.5 3.4 10.5 6v2H8v3.4h2.5V22H14V11.4h2.7L17 8z\"/>"], ["تيليغرام", "#229ed9", "https://t.me/share/url?url={u}&text={t}", "<path fill=\"currentColor\" d=\"M21.5 3.6 2.9 10.8c-1.3.5-1.2 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.7c.3-1.3-.5-1.9-1.5-1.5zM9.4 14.3l8.8-7.6-7 8.7-.3 3.4z\"/>"], ["إكس (X)", "#111", "https://twitter.com/intent/tweet?url={u}&text={t}", "<path fill=\"currentColor\" d=\"M17.8 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3L5.4 21H2.3l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z\"/>"]],C="<path d=\"M9 9h10v12H9z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M5 15V3h10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>";
var t=encodeURIComponent((document.querySelector('h1,h2')||document).textContent.trim()||document.title),u=encodeURIComponent(location.href.split('#')[0]);
var h='<section id="nw-sh" class="nw-sh"><h2>شارك الخبر مع زملائك</h2><div class="nw-shg">'+S.map(function(s){return '<a href="'+s[2].replace('{t}',t).replace('{u}',u)+'" target="_blank" rel="noopener" style="background:'+s[1]+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+s[3]+'</svg>'+s[0]+'</a>'}).join('')+'<button type="button" id="nw-copy"><svg viewBox="0 0 24 24" aria-hidden="true">'+C+'</svg><span>نسخ الرابط</span></button></div></section>';
var at=document.querySelector('.nwback')||document.querySelector('main nav.ft');if(!at)return;at.insertAdjacentHTML('beforebegin',h);
var st=document.createElement('style');st.textContent='.nw-sh{margin:22px 0 10px;padding:16px;border-radius:18px;background:#fff;border:1px solid #eadfd9;box-shadow:0 6px 16px rgba(163,36,28,.08)}.nw-sh h2{margin:0 0 12px;font:800 18px Cairo,Tahoma,sans-serif;color:#a3241c}.nw-shg{display:grid;grid-template-columns:1fr 1fr;gap:10px}.nw-shg a,.nw-shg button{display:flex;align-items:center;justify-content:center;gap:8px;border-radius:14px;padding:12px;color:#fff!important;text-decoration:none;font:800 16px Cairo,Tahoma,sans-serif;border:0;cursor:pointer}.nw-shg button{background:#fff;color:#a3241c!important;border:2px solid #a3241c}.nw-shg svg{width:22px;height:22px}';document.head.appendChild(st);
var b=document.getElementById('nw-copy');b.onclick=function(){var x=location.href.split('#')[0];(navigator.clipboard?navigator.clipboard.writeText(x):Promise.reject()).then(function(){b.lastChild.textContent='تم النسخ ✓'},function(){prompt('انسخ الرابط:',x)})};
})();

/* v219: خط Rubik للأخبار المنشورة سابقًا */
(function(){if(document.querySelector('link[href="rubik.css"]'))return;var l=document.createElement('link');l.rel='stylesheet';l.href='rubik.css';document.head.appendChild(l)})();

/* Cloudflare Web Analytics (بلا كوكيز) */
(function(){if(document.querySelector('script[data-cf-beacon]'))return;var s=document.createElement('script');s.defer=true;s.src='https://static.cloudflareinsights.com/beacon.min.js';s.setAttribute('data-cf-beacon','{"token": "290d78c6f4794ff8a8462cbd9508bd1b"}');(document.head||document.documentElement).appendChild(s);})();

/* أسماء واضحة للملفات المحمّلة */
(function(){
var SB={ar:'اللغة العربية',fr:'اللغة الفرنسية',ma:'الرياضيات',sc:'النشاط العلمي',is:'التربية الإسلامية',ij:'الاجتماعيات',fn:'التربية الفنية',bd:'التربية البدنية',am:'اللغة الأمازيغية',en:'اللغة الإنجليزية'};
var LV=['','المستوى الأول','المستوى الثاني','المستوى الثالث','المستوى الرابع','المستوى الخامس','المستوى السادس'];
function cl(t){return String(t||'').replace(/\s+/g,' ').replace(/^[⬇\s]+/,'').replace(/^(تحميل|حمّل|حمل)\s+/,'').replace(/\s*\((جميع المواد|كل المواد)\)/g,'').replace(/\s+جاهز(ة)? (بصيغ|للتحميل|بصيغة).*$/,'').replace(/\s+(Word|PDF|Excel)(\s*(و|،)\s*(Word|PDF|Excel))*\s*$/,'').replace(/[\\/:*?"<>|]+/g,'-').trim()}
function txt(el){if(!el)return '';var c=el.cloneNode(true);[].forEach.call(c.querySelectorAll('small,svg,em,i,.nb,.p,.w'),function(x){x.remove()});return cl(c.textContent)}
function nameFor(a){var href=a.getAttribute('href')||'',f=href.split('?')[0].split('/').pop(),ext=(f.split('.').pop()||'').toLowerCase();if(!/^(pdf|docx?|xlsx?|pptx?)$/.test(ext))return '';
 var parts=[],m=f.match(/^tw-(\d)-([a-z]+)-(\d+)\./);
 if(m){parts=['التوزيع السنوي',SB[m[2]]||m[2],LV[+m[1]]||('المستوى '+m[1])];if(+m[3]>1)parts.push('النسخة '+m[3])}
 else{var tr=a.closest('tr'),row=tr?txt(tr.querySelector('td b,td:first-child,th:first-child')):'';
  var card=a.closest('.wd-card,.wp-c,.tu-d,.th-card,.hm-ready,.card,article,li');var ct=card?txt(card.querySelector('b,h3,h2')):'';
  var sec=a.closest('section');var st=sec?txt(sec.querySelector('h2')):'';var h1=txt(document.querySelector('main h1,h1'));
  [row,ct,st||h1].forEach(function(x){if(x&&x.length<90&&parts.indexOf(x)<0)parts.push(x)});
  if(!parts.length)parts.push(cl(document.title.split('–')[0].split('|')[0]));
  var lt=txt(a);if(/الإجابة/.test(lt))parts.push('عناصر الإجابة')}
 parts.push('معين الأستاذ');return parts.filter(Boolean).join(' – ')+'.'+ext}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[download]');if(!a)return;var d=a.getAttribute('download');if(d&&/[\u0600-\u06FF]/.test(d))return;var n=nameFor(a);if(n)a.setAttribute('download',n)},true);
window.MUIN_DLNAME=nameFor;
})();
