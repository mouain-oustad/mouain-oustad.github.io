/* قراءة ملفات Excel ومسار (مشترك) */
(function(){
async function unzipEntries(buf,want){
  const dv=new DataView(buf),u8=new Uint8Array(buf);let eocd=-1;
  for(let i=u8.length-22;i>=Math.max(0,u8.length-70000);i--){if(dv.getUint32(i,true)===0x06054b50){eocd=i;break}}
  if(eocd<0)throw new Error('ليس ملف pptx صالحاً');
  let n=dv.getUint16(eocd+10,true),off=dv.getUint32(eocd+16,true);const out={},td=new TextDecoder();
  for(let k=0;k<n;k++){
    const comp=dv.getUint16(off+10,true),csz=dv.getUint32(off+20,true),nl=dv.getUint16(off+28,true),el=dv.getUint16(off+30,true),cl=dv.getUint16(off+32,true),lho=dv.getUint32(off+42,true);
    const name=td.decode(u8.subarray(off+46,off+46+nl));off+=46+nl+el+cl;
    if(!want(name))continue;
    const lnl=dv.getUint16(lho+26,true),lel=dv.getUint16(lho+28,true),st=lho+30+lnl+lel,raw=u8.subarray(st,st+csz);
    if(comp===0)out[name]=td.decode(raw);
    else{const ds=new DecompressionStream('deflate-raw');const s=new Blob([raw]).stream().pipeThrough(ds);out[name]=await new Response(s).text()}
  }
  return out}
function xmlDecode(s){return s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&#(\d+);/g,(m,d)=>String.fromCharCode(+d)).replace(/&amp;/g,'&')}
function colN(ref){var m=ref.match(/^([A-Z]+)/)[1],n=0;for(var i=0;i<m.length;i++)n=n*26+m.charCodeAt(i)-64;return n-1}
async function readXlsx(buf){var f=await unzipEntries(buf,function(n){return /^xl\/(sharedStrings\.xml|workbook\.xml|_rels\/workbook\.xml\.rels|worksheets\/sheet\d+\.xml)$/.test(n)});
 for(var k0 in f)f[k0]=f[k0].replace(/<(\/?)[A-Za-z0-9]+:(?=[A-Za-z])/g,'<$1');
 var ss=[];(f['xl/sharedStrings.xml']||'').replace(/<si>([\s\S]*?)<\/si>|<si\s[^>]*>([\s\S]*?)<\/si>/g,function(m,a,b){ss.push(xmlDecode(((a||b).match(/<t[^>]*>([\s\S]*?)<\/t>/g)||[]).map(function(t){return t.replace(/<[^>]+>/g,'')}).join('')))});
 var path='xl/worksheets/sheet1.xml',wb=f['xl/workbook.xml']||'',rels=f['xl/_rels/workbook.xml.rels']||'',m=wb.match(/<sheet [^>]*r:id="([^"]+)"/);
 if(m){var re=new RegExp('<Relationship [^>]*Id="'+m[1]+'"[^>]*Target="([^"]+)"'),t=rels.match(re)||rels.match(new RegExp('<Relationship [^>]*Target="([^"]+)"[^>]*Id="'+m[1]+'"'));if(t)path='xl/'+t[1].replace(/^\/?(xl\/)?/,'')}
 var xml=f[path]||f[Object.keys(f).filter(function(k){return /worksheets/.test(k)})[0]]||'';var rows=[];
 (xml.match(/<row[ >][\s\S]*?<\/row>/g)||[]).forEach(function(rw){var rn=+(rw.match(/<row [^>]*r="(\d+)"/)||[0,rows.length+1])[1]-1;var row=rows[rn]=rows[rn]||[];
  (rw.match(/<c [^>]*?(?:\/>|>[\s\S]*?<\/c>)/g)||[]).forEach(function(c){var r=(c.match(/ r="([A-Z]+\d+)"/)||[])[1];if(!r)return;var t=(c.match(/ t="(\w+)"/)||[])[1],v=(c.match(/<v>([\s\S]*?)<\/v>/)||[])[1],val='';
   if(t=='s')val=ss[+v]||'';else if(t=='inlineStr')val=xmlDecode((c.match(/<t[^>]*>([\s\S]*?)<\/t>/)||[0,''])[1]);else if(v!=null)val=xmlDecode(v);row[colN(r)]=String(val).trim()})});
 for(var i=0;i<rows.length;i++)rows[i]=rows[i]||[];return rows.filter(function(r){return r.some(function(x){return x!=null&&x!==''})}).map(function(r){var o=[];for(var i=0;i<r.length;i++)o.push(r[i]==null?'':r[i]);return o})}
function readCsv(txt){txt=txt.replace(/^﻿/,'');var first=txt.split(/\r?\n/)[0]||'',d=[';','\t',','].sort(function(a,b){return first.split(b).length-first.split(a).length})[0],rows=[],row=[],cur2='',q=false;
 for(var i=0;i<txt.length;i++){var ch=txt[i];if(q){if(ch=='"'){if(txt[i+1]=='"'){cur2+='"';i++}else q=false}else cur2+=ch}else if(ch=='"')q=true;else if(ch==d){row.push(cur2.trim());cur2=''}else if(ch=='\n'||ch=='\r'){if(ch=='\r'&&txt[i+1]=='\n')i++;row.push(cur2.trim());cur2='';if(row.some(Boolean))rows.push(row);row=[]}else cur2+=ch}
 row.push(cur2.trim());if(row.some(Boolean))rows.push(row);return rows}
var MKEY=function(x){return String(x||'').replace(/[:：\s]+/g,' ').trim()};
function massar(rows){var hasID=rows.some(function(r){return r.some(function(x){return x==='ID'})}),hasN=rows.some(function(r){return r.some(function(x){return x==='النقطة'})});if(!(hasID&&hasN))return null;
 var meta={},L={'المستوى':'lv','القسم':'cl','الدورة':'ses','نقط':'ev','المادة':'sub','السنة الدراسية':'yr','الاستاذ':'tch'};
 rows.slice(0,16).forEach(function(r){r.forEach(function(x,i){var k=L[MKEY(x)];if(k&&!meta[k]){for(var j=i+1;j<r.length;j++){if(r[j]!==''&&r[j]!=null){meta[k]=String(r[j]).trim();break}}}})});
 var st=[];rows.forEach(function(r){var iD=-1;for(var i=0;i<r.length;i++){if(/^\d{5,}$/.test(String(r[i]||''))){iD=i;break}}if(iD<0)return;var code='',dob='',nm='';
  r.forEach(function(x,i){if(i<=iD)return;x=String(x||'').trim();if(!x)return;if(/^[A-Za-z]\d{6,}$/.test(x))code=x;else if(/^\d{1,2}[-\/]\d{1,2}[-\/]\d{4}$/.test(x))dob=x;else if(!nm&&/[ء-ي]/.test(x))nm=x.replace(/\s+/g,' ')});
  if(nm)st.push({id:String(r[iD]),code:code,dob:dob,n:nm})});
 if(!st.length)return null;
 var hdr=rows.filter(function(r){return r.some(function(x){return x==='النقطة'})})[0],grp=[];
 var gr=rows.filter(function(r){return r.some(function(x){return /^#\d+#$/.test(String(x||''))})&&!r.some(function(x){return x==='ID'})}).pop()||[];
 var hi=rows.indexOf(hdr),nr=rows[hi-1]||[],sg=rows.filter(function(r){return r.some(function(x){return x==='sgs'})})[0]||[];
 hdr.forEach(function(x,i){if(x==='النقطة'){var mx=parseFloat(String(sg[i]).replace(',','.'));grp.push({col:i,code:gr[i]||gr[i-1]||'',name:String(nr[i]||nr[i+1]||meta.sub||'').trim(),max:isFinite(mx)&&mx>0?mx:10})}});
 rows.forEach(function(r){var iD=-1;for(var i=0;i<r.length;i++){if(/^\d{5,}$/.test(String(r[i]||''))){iD=i;break}}if(iD<0)return;var o=st.filter(function(x){return x.id==String(r[iD])})[0];if(!o)return;o.sc=grp.map(function(g){var v=parseFloat(String(r[g.col]==null?'':r[g.col]).replace(',','.')),a=String(r[g.col+1]==null?'':r[g.col+1]).trim();return {s:isFinite(v)?v:null,a:a}})});
 meta.groups=grp;return {meta:meta,st:st}}
window.MASSAR={readXlsx:readXlsx,readCsv:readCsv,parse:massar};
})();
