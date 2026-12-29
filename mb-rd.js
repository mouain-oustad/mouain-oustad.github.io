/* صفحات المحاور: فهرس + قراءة بخلفية بيضاء */
(function(){
var A=[].slice.call(document.querySelectorAll('.ix .u-cd'));if(!A.length)return;
A.forEach(function(c){var o=c.querySelector('[data-ok]');try{var v=JSON.parse(localStorage.getItem('mb.t.'+c.dataset.tid)||'null');if(v!=null)o.textContent=' · ✓ '+v+'/20'}catch(e){}});
var q=new URLSearchParams(location.search).get('m'),h=location.hash.match(/^#m-(.+)/);
if(!q&&h){q=h[1];try{history.replaceState(null,'',location.pathname+'?m='+q)}catch(e){}}
if(!q)return;
var TB={'mubarayat-tarbiya':'ulm','mubarayat-wadiya':'wad','mubarayat-qiyada':'qy','mubarayat-didactique-mihani':'did','mubarayat-didactique-taftish':'did'},sl=location.pathname.replace(/^\/|\.html$/g,'');
try{var rf=document.referrer?new URL(document.referrer):null,mt=rf&&rf.host==location.host&&rf.pathname.match(/mubarayat-(mihani|idara|tawjih|taftish)/);if(mt)sessionStorage.setItem('mb.ret.'+sl,'mubarayat-'+mt[1]+(TB[sl]?'#'+TB[sl]:''));var rt=sessionStorage.getItem('mb.ret.'+sl);if(rt){var bb=document.querySelector('.rd-bar .mb-back');if(bb)bb.href=rt}}catch(e){}
var i=A.findIndex(function(c){return c.dataset.id===q});if(i<0)return;
var c=A[i],base=location.pathname,sec=(document.querySelector('.mb-top h1')||{}).textContent||'';
document.body.classList.add('rd');c.classList.add('cur');
var tb=document.querySelector('.mb-tabs button[data-t=ax]');if(tb)tb.click();
document.querySelector('.rd-pos').textContent=sec.trim()+' · المحور '+(i+1)+' من '+A.length;
document.querySelector('.rd-hd .k').textContent=c.dataset.d;
document.querySelector('.rd-h2').textContent=c.dataset.t;
document.title=c.dataset.t+' – '+document.title;
var pv=document.querySelector('.rd-nav .pv'),nx=document.querySelector('.rd-nav .nx');
if(i>0)pv.href=base+'?m='+A[i-1].dataset.id;else pv.classList.add('off');
if(i<A.length-1)nx.href=base+'?m='+A[i+1].dataset.id;else nx.classList.add('off');
document.querySelectorAll('.mb-qz .sec button').forEach(function(x){x.addEventListener('click',function(){document.body.classList.remove('qz-on')})});
document.querySelector('.rd-nav .go').onclick=function(){document.body.classList.add('qz-on');var t=c.querySelector('.mb-test');if(t)t.click();setTimeout(function(){var z=c.querySelector('.mb-qz');if(z)z.scrollIntoView({behavior:'smooth',block:'start'})},80)};
window.scrollTo(0,0);
})();
