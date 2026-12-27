/* رأس صفحات المقالات: القائمة الجانبية لبوابات معين الأستاذ */
(function(){var L=['التحضير',['jd','📝','الجذاذات'],['mm','🧠','الخطاطات الذهنية'],['md','📒','المذكرة اليومية'],['ms','📚','الملخصات'],['wt','🗂','الوثائق التربوية'],['rl','🖥','دروس الرائدة'],
'التقويم والنتائج',['fr','✍️','الفروض والامتحانات'],['dm','🤝','الدعم والمعالجة'],['gr','🧮','شبكة التنقيط'],['nq','🔢','حساب نقط الدورة'],['gc','📋','شبكات الكفايات'],['un','📊','تقرير الوحدة'],['rp','📈','تقرير نتائج الدورة'],['ac','⭐','تقارير الأنشطة والأعياد'],
'قسمي',['ros','👥','لائحة التلاميذ'],['ab','📅','ملف الغياب'],['mf','📁','ملف الأستاذ السنوي'],
'المدرسة الرائدة',['tr','🌱','بوابة TaRL'],
'وثائق جاهزة',['@wathaiq-jahiza','📥','وثائق جاهزة للتحميل'],['@hayat-madrasiya','🎨','الحياة المدرسية'],['@wathaiq-idariya','🏛️','الوثائق الإدارية'],['@thanawi-idadi','🎓','الثانوي الإعدادي'],['@thanawi-taahili','🎓','الثانوي التأهيلي'],
'مساري المهني',['@hisab-al-ujra','🧮','حاسبة الأجرة'],['@taqaudi','🏖️','تقاعدي'],['@nuqat-haraka','🔁','نقاط الحركة'],['@tarqiya','📈','نقط الترقية'],
'مقالات تربوية',['@maqalat','📖','مقالات تربوية']];
var d=document.createElement('div');d.className='drw';d.hidden=true;
d.innerHTML='<div class="dp" role="dialog" aria-label="البوابات"><div class="dh"><img src="./icon-192.png" alt=""><b>بوابات معين الأستاذ</b><button type="button" class="dx" aria-label="إغلاق">✕</button></div>'+L.map(function(x){return typeof x=='string'?'<div class="dg">'+x+'</div>':'<a href="'+(x[0][0]=='@'?x[0].slice(1):'./?go='+x[0])+'">'+x[1]+' '+x[2]+'</a>'}).join('')+'</div>';
document.body.appendChild(d);var b=document.querySelector('.bm');if(!b)return;
function op(o){d.hidden=!o;b.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':''}
b.onclick=function(){op(true)};d.addEventListener('click',function(e){if(e.target===d||e.target.closest('.dx'))op(false);else if(e.target.closest('a'))op(false)});document.addEventListener('keydown',function(e){if(e.key=='Escape')op(false)})})();
