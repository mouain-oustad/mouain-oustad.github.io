/* رأس صفحات المقالات: القائمة الجانبية لبوابات معين الأستاذ */
(function(){var L=[['./?go=jd','📝','التحضير'],['./?go=mm','🧠','الخطاطات الذهنية'],['./?go=md','📒','المذكرة اليومية'],['./?go=fr','✍️','التقويم والدعم'],['./?go=nq','📈','النتائج والتقارير'],['./?go=tr','🌱','بوابة TaRL'],['./?go=ros','👥','قسمي'],['./?go=mf','🗂','ملف الأستاذ السنوي'],0,['maqalat.html','📚','تحميل الوثائق التربوية'],['maqalat.html#akhbar','📰','المستجدات التربوية']];
var d=document.createElement('div');d.className='drw';d.hidden=true;
d.innerHTML='<div class="dp" role="dialog" aria-label="البوابات"><div class="dh"><img src="./icon-192.png" alt=""><b>بوابات معين الأستاذ</b><button type="button" class="dx" aria-label="إغلاق">✕</button></div>'+L.map(function(x){return x?'<a href="'+x[0]+'">'+x[1]+' '+x[2]+'</a>':'<hr>'}).join('')+'</div>';
document.body.appendChild(d);var b=document.querySelector('.bm');if(!b)return;
function op(o){d.hidden=!o;b.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':''}
b.onclick=function(){op(true)};d.addEventListener('click',function(e){if(e.target===d||e.target.closest('.dx'))op(false);else if(e.target.closest('a'))op(false)});document.addEventListener('keydown',function(e){if(e.key=='Escape')op(false)})})();
