/* معين الأستاذ: محرك PDF مشترك */
(function(){
function u8(x){return new TextEncoder().encode(x)}
function cat(a){var n=0;a.forEach(function(x){n+=x.length});var o=new Uint8Array(n),p=0;a.forEach(function(x){o.set(x,p);p+=x.length});return o}
function buildPdf(pg){var parts=[],pos=0,off=[];function add(b){parts.push(b);pos+=b.length}function head(n){off[n]=pos;add(u8(n+' 0 obj\n'))}
 var N=pg.length,kids=[];for(var i=0;i<N;i++)kids.push((3+3*i)+' 0 R');add(u8('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'));
 head(1);add(u8('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n'));head(2);add(u8('<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+N+' >>\nendobj\n'));
 pg.forEach(function(p,i){var a=3+3*i,c=a+1,m=a+2;head(a);add(u8('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+p.PW+' '+p.PH+'] /Resources << /XObject << /Im0 '+m+' 0 R >> >> /Contents '+c+' 0 R >>\nendobj\n'));
  var cs=u8('q '+p.PW+' 0 0 '+p.PH+' 0 0 cm /Im0 Do Q');head(c);add(u8('<< /Length '+cs.length+' >>\nstream\n'));add(cs);add(u8('\nendstream\nendobj\n'));
  head(m);add(u8('<< /Type /XObject /Subtype /Image /Width '+p.w+' /Height '+p.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+p.jpg.length+' >>\nstream\n'));add(p.jpg);add(u8('\nendstream\nendobj\n'))});
 var xr=pos,tot=3+3*N,x='xref\n0 '+tot+'\n0000000000 65535 f \n';for(var k=1;k<tot;k++)x+=('0000000000'+off[k]).slice(-10)+' 00000 n \n';add(u8(x+'trailer\n<< /Size '+tot+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF'));return cat(parts)}
function loadHti(){return window.htmlToImage?Promise.resolve():new Promise(function(r,j){var sc=document.createElement('script');sc.src='hti.js?v=1';sc.onload=r;sc.onerror=j;document.head.appendChild(sc)})}
function overlay(est){if(!document.getElementById('pdfov-st')){var sy=document.createElement('style');sy.id='pdfov-st';sy.textContent='@keyframes pdfspin{to{transform:rotate(360deg)}}@keyframes pdffill{from{width:0}to{width:96%}}.pdfov{position:fixed;inset:0;z-index:2147483000;background:#0b3d2e;display:flex;align-items:center;justify-content:center;font-family:Rubik,Tahoma,sans-serif;direction:rtl}.pdfov .cd{width:min(300px,82vw);background:#fffdf7;color:#0b3d2e;border-radius:24px;padding:26px 22px 22px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.4)}.pdfov .rg{position:relative;width:96px;height:96px;margin:0 auto 14px}.pdfov .rg i{position:absolute;inset:0;border-radius:50%;border:6px solid #dff3e8;border-top-color:#f2b632;animation:pdfspin 1s linear infinite}.pdfov .rg b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 38px Rubik,Tahoma,sans-serif;color:#13a26f}.pdfov h4{margin:0 0 4px;font:800 19px Rubik,Tahoma,sans-serif}.pdfov p{margin:0 0 14px;font:600 14px Rubik,Tahoma,sans-serif;color:#5a7a6c}.pdfov .br{height:8px;border-radius:99px;background:#e3f4eb;overflow:hidden}.pdfov .br u{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#0b6b4f,#20c08a);animation:pdffill var(--d) ease-out forwards}';document.head.appendChild(sy)}
 var ov=document.createElement('div');ov.className='pdfov';ov.style.setProperty('--d',est+'s');ov.innerHTML='<div class="cd"><div class="rg"><i></i><b>'+est+'</b></div><h4>جارٍ تنزيل ملف PDF</h4><p>لحظات ويبدأ التنزيل…</p><div class="br"><u></u></div></div>';document.body.appendChild(ov);var n=ov.querySelector('b'),l=est,tm=setInterval(function(){l=Math.max(1,l-1);n.textContent=l},1000);
 return function(ok,msg){clearInterval(tm);ov.querySelector('.cd').innerHTML='<div style="font-size:54px;line-height:1;margin-bottom:8px">'+(ok?'✅':'⚠️')+'</div><h4>'+msg+'</h4>';setTimeout(function(){ov.remove()},ok?1100:2400)}}

async function save(nodes,name){var fin=overlay(Math.max(3,Math.min(20,2+nodes.length*2)));await new Promise(function(r){setTimeout(r,80)});
 try{await loadHti();try{await document.fonts.ready}catch(x){}var out=[];
  for(var i=0;i<nodes.length;i++){var src=nodes[i],w=src.offsetWidth,h=src.offsetHeight;var host=document.createElement('div');host.style.cssText='position:fixed;left:0;top:0;width:0;height:0;overflow:hidden;z-index:-1;pointer-events:none';var cl=src.cloneNode(true);cl.style.boxShadow='none';cl.style.margin='0';cl.style.zoom='';cl.style.transform='none';host.appendChild(cl);document.body.appendChild(host);
   var land=w>h,PW=land?841.89:595.28,PH=land?595.28:841.89,ratio=Math.min(2.2,3200/Math.max(w,h)),o1={pixelRatio:ratio,backgroundColor:'#ffffff',width:w,height:h},cv;
   try{cv=await htmlToImage.toCanvas(cl,o1)}catch(e1){o1.skipFonts=true;cv=await htmlToImage.toCanvas(cl,o1)}host.remove();
   var bl=await new Promise(function(r){cv.toBlob(r,'image/jpeg',0.9)});out.push({jpg:new Uint8Array(await bl.arrayBuffer()),w:cv.width,h:cv.height,PW:PW,PH:PH})}
  var b=new Blob([buildPdf(out)],{type:'application/pdf'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name.replace(/[\\/:*?"<>|]+/g,'-')+'.pdf';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);a.remove()},1500);fin(true,'تم التنزيل')}
 catch(e){try{console.error(e)}catch(x){}fin(false,'تعذّر إنشاء PDF، جرّب «طباعة»')}}
window.PDFKIT={save:save};
})();
