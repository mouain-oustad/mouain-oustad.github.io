/* تذييل معين الأستاذ: بلا إطار، بلون خلفية الصفحة كامتداد لها */
(function(){
if(document.querySelector('footer.mft'))return;
var FB='https://www.facebook.com/share/1C6ttMFxjJ/';
var APP=!!document.querySelector('.choices,#tabs'),NEWS=document.body.classList.contains('nw');
var I={home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5h4v5"/>',
news:'<rect x="3" y="5" width="15" height="15" rx="2"/><path d="M18 9h3v9a2 2 0 0 1-2 2h-1"/><path d="M7 9h7M7 13h7M7 16h4"/>',
book:'<path d="M12 6c-2.5-1.6-5.5-2-9-1.4v14c3.5-.6 6.5-.2 9 1.4 2.5-1.6 5.5-2 9-1.4v-14C17.5 4 14.5 4.4 12 6z"/><path d="M12 6v14"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
shield:'<path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6z"/><path d="m9 12 2 2 4-4"/>',
doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
share:'<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8 15.7 6.2M8.3 13.2l7.4 4.6"/>',
chat:'<path d="M4 5h16v11H9l-5 4z"/>'};
function ic(k){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+I[k]+'</svg>'}
var L=[['./','home','التطبيق'],['akhbar','news','أخبار التعليم'],['maqalat','book','مقالات تربوية'],['about','info','من نحن'],['contact','mail','اتصل بنا'],['privacy','shield','سياسة الخصوصية'],['terms','doc','شروط الاستخدام']];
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
'footer.mft .so{display:flex;justify-content:center;margin:16px 0 10px}footer.mft .so a{width:40px;height:40px;border-radius:50%;background:#1877f2;color:#fff;display:flex;align-items:center;justify-content:center}footer.mft .so svg{width:22px;height:22px}'+
'footer.mft .cp{font:700 12.5px/1.8 '+F+';color:'+P.mu+'}'+
(APP?'.dev,.dev.hlk,.ftr{display:none!important}@media(prefers-color-scheme:dark){:root:not([data-theme=light]) footer.mft{color:#e2e8f0}:root:not([data-theme=light]) footer.mft nav a{color:#e2e8f0}:root:not([data-theme=light]) footer.mft nav svg,:root:not([data-theme=light]) footer.mft .ac svg,:root:not([data-theme=light]) footer.mft .ac button{color:#8fb4ff}:root:not([data-theme=light]) footer.mft .dv:before,:root:not([data-theme=light]) footer.mft .dv:after{background:#334155}:root:not([data-theme=light]) footer.mft .dv i{background:#8fb4ff}:root:not([data-theme=light]) footer.mft .cp{color:#9fb0cb}}':'')+
'@media print{footer.mft{display:none!important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var y=new Date().getFullYear();if(y<2026)y=2026;
var f=document.createElement('footer');f.className='mft';
f.innerHTML='<div class="dv"><i></i></div><nav aria-label="روابط الموقع">'+L.map(function(x){return '<a href="'+x[0]+'">'+ic(x[1])+'<span>'+x[2]+'</span></a>'}).join('')+'</nav>'+
(APP?'<div class="ac"><button type="button" data-x="share">'+ic('share')+'شارك التطبيق</button><button type="button" data-x="rep">'+ic('chat')+'أبلغ عن مشكل أو اقترح</button></div>':'')+
'<div class="so"><a href="'+FB+'" target="_blank" rel="noopener" aria-label="صفحتنا على فيسبوك"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V14h2.7v8z"/></svg></a></div>'+
'<div class="cp">© '+y+' معين الأستاذ · مبادرة مستقلة، ليست تابعة للوزارة</div>';
f.addEventListener('click',function(e){var b=e.target.closest('[data-x]');if(!b)return;var t=b.dataset.x=='share'?document.querySelector('.ftr [data-act=share]'):document.querySelector('#ct-app');if(t)t.click()});
var old=document.querySelector('nav.ft');
if(old){old.parentNode.insertBefore(f,old);old.remove()}
else{var m=document.querySelector('main');(m||document.body).appendChild(f)}
})();
