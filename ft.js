/* تذييل موحّد لموقع معين الأستاذ – ألوانه تتبع ألوان الصفحة */
(function(){
if(document.querySelector('footer.mft'))return;
var FB='https://www.facebook.com/share/1C6ttMFxjJ/';
var APP=!!document.querySelector('.choices,#tabs');
var I={home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5h4v5"/>',
news:'<rect x="3" y="5" width="15" height="15" rx="2"/><path d="M18 9h3v9a2 2 0 0 1-2 2h-1"/><path d="M7 9h7M7 13h7M7 16h4"/>',
book:'<path d="M12 6c-2.5-1.6-5.5-2-9-1.4v14c3.5-.6 6.5-.2 9 1.4 2.5-1.6 5.5-2 9-1.4v-14C17.5 4 14.5 4.4 12 6z"/><path d="M12 6v14"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
shield:'<path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6z"/><path d="m9 12 2 2 4-4"/>',
doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>'};
function ic(k){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+I[k]+'</svg>'}
var L=[['./','home','التطبيق'],['akhbar','news','أخبار التعليم'],['maqalat','book','مقالات تربوية'],['about','info','من نحن'],['contact','mail','اتصل بنا'],['privacy','shield','سياسة الخصوصية'],['terms','doc','شروط الاستخدام']];
/* ألوان الصفحة: التطبيق (أزرق الأيقونات + أحمر الهامش) أو صفحات المقالات والأخبار (شريط العنوان الكحلي بحوافه الخضراء) */
var P=APP?{bg:'#fffdf8',bd:'#dde3ee',top:'#c8372d',tile:'#f3eee3',tb:'#e6dcc8',ink:'#1c2a44',ic:'#2d5fa8',sub:'#5b6b86',cp:'#f4efe3',sh:'rgba(29,58,138,.10)'}
        :{bg:'rgba(255,255,255,.92)',bd:'#e3e8f2',top:'#1f8a7a',tile:'#eef3fb',tb:'#dbe4f3',ink:'#1d3a8a',ic:'#0f766e',sub:'#5d6a84',cp:'#f2f6fc',sh:'rgba(27,39,66,.08)'};
var css='@font-face{font-family:MftT;src:url(f-mutitle.woff) format("woff");font-display:swap}@font-face{font-family:MftC;src:url(f-cairo-700.woff2) format("woff2");font-weight:700;font-display:swap}'+
'footer.mft{margin:30px 0 0;background:'+P.bg+';border:1px solid '+P.bd+';border-radius:24px;padding:20px 16px 0;color:'+P.ink+';overflow:hidden;direction:rtl;text-align:right;font-family:MftC,Cairo,Tahoma,sans-serif;box-shadow:0 10px 26px '+P.sh+'}'+
'footer.mft .br{display:flex;align-items:center;gap:12px;padding-bottom:14px;border-bottom:1px solid '+P.bd+';text-decoration:none}footer.mft .br img{width:56px;height:56px;border-radius:15px;box-shadow:0 4px 12px rgba(29,58,138,.22);flex:none}'+
'footer.mft .br b{display:block;font:400 34px/1.2 MftT,MuTitle,serif;background:linear-gradient(135deg,#1d3a8a,#2d5fa8 55%,#c8372d);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}footer.mft .br i{display:block;font:700 13.5px/1.5 MftC,Cairo,Tahoma,sans-serif;font-style:normal;color:'+P.sub+'}'+
'footer.mft nav{position:static!important;border:0!important;box-shadow:none!important;background:none!important;padding:0!important;overflow:visible!important;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:0 0 14px}footer.mft nav a{display:flex;flex-direction:column;align-items:center;gap:5px;padding:10px 2px;border-radius:14px;background:'+P.tile+';border:1px solid '+P.tb+';color:'+P.ink+';text-decoration:none;font:700 12.5px/1.3 MftC,Cairo,Tahoma,sans-serif;text-align:center}'+
'footer.mft nav a:active{transform:scale(.97)}footer.mft nav svg{width:24px;height:24px;color:'+P.ic+'}'+
'footer.mft .so{display:flex;align-items:center;gap:10px;font:700 14px MftC,Cairo,Tahoma,sans-serif;color:'+P.sub+';margin-bottom:14px;text-decoration:none}footer.mft .so span:first-child{width:42px;height:42px;border-radius:50%;background:#1877f2;color:#fff;display:flex;align-items:center;justify-content:center;flex:none}footer.mft .so svg{width:24px;height:24px}'+
'footer.mft .cp{display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px;margin:0 -16px;padding:10px 16px;background:'+P.cp+';border-top:1px solid '+P.bd+';font:700 12px/1.6 MftC,Cairo,Tahoma,sans-serif;color:'+P.sub+'}'+
(APP?'.dev,.dev.hlk,.ftr{display:none!important}footer.mft .ac{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 14px}footer.mft .ac button{display:flex;align-items:center;justify-content:center;gap:6px;padding:11px 4px;white-space:nowrap;border-radius:999px;border:1px solid '+P.tb+';background:'+P.tile+';color:'+P.ink+';font:700 13px MftC,Cairo,Tahoma,sans-serif;cursor:pointer}footer.mft .ac svg{width:19px;height:19px;color:'+P.ic+'}':'')+'@media(min-width:700px){footer.mft nav{grid-template-columns:repeat(7,1fr)}}@media print{footer.mft{display:none!important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var y=new Date().getFullYear();if(y<2026)y=2026;
var f=document.createElement('footer');f.className='mft';
f.innerHTML='<nav aria-label="روابط الموقع">'+L.map(function(x){return '<a href="'+x[0]+'">'+ic(x[1])+'<span>'+x[2]+'</span></a>'}).join('')+'</nav>'+
(APP?'<div class="ac"><button type="button" data-x="share"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8 15.7 6.2M8.3 13.2l7.4 4.6"/></svg>شارك التطبيق</button><button type="button" data-x="rep"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>أبلغ عن مشكل أو اقترح</button></div>':'')+'<a class="so" href="'+FB+'" target="_blank" rel="noopener"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V14h2.7v8z"/></svg></span><span>تابع جديد معين الأستاذ على فيسبوك</span></a>'+
'<div class="cp"><span>© '+y+' معين الأستاذ</span><span>مبادرة مستقلة – ليست تابعة للوزارة</span></div>';
f.addEventListener('click',function(e){var b=e.target.closest('[data-x]');if(!b)return;var t=b.dataset.x=='share'?document.querySelector('.ftr [data-act=share]'):document.querySelector('#ct-app');if(t)t.click()});
var old=document.querySelector('nav.ft');
if(old){old.parentNode.insertBefore(f,old);old.remove()}
else{var m=document.querySelector('main');(m||document.body).appendChild(f)}
})();
