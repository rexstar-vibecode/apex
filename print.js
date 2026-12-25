'use strict';
const PrintKit=(()=>{
 // Master geometry in vehicle coordinates (mm). The chosen length always
 // refers to the body, even if a printer needs extra bearing clearance.
 const specs={
  r34:{name:'Nissan Skyline GT-R R34',ref:4600,length:4720.412,width:2134.335,height:1370.436,front:325,rear:325,spokes:6},
  supra:{name:'Toyota Supra Mk4',ref:4520,length:4620.366,width:2095.234,height:1315.687,front:322,rear:322,spokes:5},
  nsx:{name:'Honda NSX 1990',ref:4430,length:4450.3535,width:2035.262,height:1175.687,front:295,rear:309,spokes:5},
  'lp':{"name":"Lamborghini Countach LP 5000 QV","ref":4441,"length":4472.6245,"width":2233.422,"height":1270.716,"front":330,"rear":330,"spokes":5,"frontWidth":265,"rearWidth":335},
  'r8':{"name":"Audi R8 V10","ref":4514,"length":4535.5566,"width":2286.011,"height":1251.376,"front":335,"rear":335,"spokes":10,"frontWidth":294,"rearWidth":309},
  'sti':{"name":"Subaru Impreza WRX STI","ref":4463,"length":4493.3936,"width":2121.371,"height":1487.725,"front":315,"rear":315,"spokes":6,"frontWidth":248,"rearWidth":248},
  'quattro':{"name":"Audi Sport quattro S1 E2","ref":4581,"length":4613.1587,"width":2107.442,"height":1431.724,"front":335,"rear":335,"spokes":12,"frontWidth":278,"rearWidth":278},
  'gt3':{"name":"Porsche 911 GT3 RS","ref":4572,"length":4606.2925,"width":2149.342,"height":1445.713,"front":343,"rear":357,"spokes":10,"frontWidth":275,"rearWidth":294},
  'aventador':{"name":"Lamborghini Aventador LP 700-4","ref":4904,"length":4935.4609,"width":2429.421,"height":1193.724,"front":347,"rear":347,"spokes":5,"frontWidth":337,"rearWidth":358},
  'i8':{"name":"BMW i8","ref":4797,"length":4816.4463,"width":2261.436,"height":1319.724,"front":342,"rear":342,"spokes":5,"frontWidth":292,"rearWidth":302},
  '499p':{"name":"Ferrari 499P","ref":4966,"length":4998.127,"width":2009.47,"height":1214.68,"front":341,"rear":341,"spokes":10,"frontWidth":302,"rearWidth":302},
  's':{"name":"Mercedes-Benz S-Class 2023","ref":4971,"length":4998.4482,"width":2177.495,"height":1424.724,"front":339,"rear":339,"spokes":12,"frontWidth":245,"rearWidth":245},
  'g':{"name":"Mercedes-Benz G 63 AMG","ref":4933,"length":4965.2769,"width":2333.726,"height":2009.02,"front":404,"rear":404,"spokes":8,"frontWidth":318,"rearWidth":318}
 };
 const printer='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11.6h1.7"/></svg>';
 function button(c){
  if(!specs[c.id])return '';
  return '<button class="print-btn" type="button" aria-haspopup="dialog" aria-controls="print-dialog" data-print="'+c.id+'" aria-label="3D-печать, '+specs[c.id].name+'">'+printer+'Печать</button>';
 }
 function dimensions(m,mm){
  const s=mm/m.length;
  return {s,mm,width:s*m.width,height:s*m.height,diameter:142*s-.65,axle:1490*s,depth:110*s};
 }
 function bodyMesh(buf){
  const [np,nf]=new Uint32Array(buf,0,2);
  if(!np||!nf||buf.byteLength!==8+12*(np+nf))throw Error('mesh');
  return {p:new Float32Array(buf,8,3*np),f:new Uint32Array(buf,8+12*np,3*nf)};
 }
 // Join consecutive section rings, collapsing a pole to a single vertex.
 function surface(mesh,n,point){
  let prev;
  return (r,z)=>{
   const row=[];
   for(let i=0;i<n;i++){
    if(i&&!r){row.push(row[0]);continue}
    row.push(mesh.p.length/3);
    mesh.p.push(...point(r,typeof z==='function'?z(i):z,i));
   }
   if(prev)for(let i=0;i<n;i++){
    const j=(i+1)%n;
    if(prev[i]!==prev[j])mesh.f.push(prev[i],prev[j],row[j]);
    if(row[i]!==row[j])mesh.f.push(prev[i],row[j],row[i]);
   }
   prev=row;
  }
 }
 function wheels(m,d,radius,width=241){
  const mesh={p:[],f:[]},n=m.spokes*24,R=radius*d.s,W=width*d.s,H=d.diameter/2+.13;
  for(let k=0;k<2;k++){
   const ring=surface(mesh,n,(r,z,i)=>{
    const a=2*Math.PI*i/n;
    return [R+k*(2*R+4)+r*Math.cos(a),R+r*Math.sin(a),z];
   });
   // Print on the inboard side. Blind sockets stop both wheels at an
   // equal depth, leaving 20 master units between each hub and its arch.
   ring(0,d.depth);ring(H,d.depth);ring(H,.32);ring(H+.32,0);
   ring(.44*R,0);ring(.48*R,.04*R);ring(.91*R,.04*R);
   ring(.976*R,.095*R);ring(R,.15*R);
   ring(R,W-.15*R);ring(.978*R,W-.092*R);
   ring(.93*R,W-.053*R);ring(.86*R,W-.042*R);
   ring(.78*R,W-.07*R);ring(.735*R,W-.07*R);
   ring(.71*R,W-.018*R);ring(.635*R,W-.018*R);
   const edge=m===specs.lp?6:m.spokes>8?4:3;
   const spokes=i=>W-((i%24<=edge||i%24>=24-edge)?12:65)*d.s;
   ring(.589*R,spokes);ring(.32*R,spokes);
   ring(.256*R,W-.048*R);ring(.17*R,W-.048*R);ring(.14*R,W);ring(0,W);
  }
  return mesh;
 }
 function axles(d){
  const mesh={p:[],f:[]},R=d.diameter/2,L=d.axle,n=61;
  // A shallow flat keeps the shaft stable on the bed. The circular
  // envelope (including the corners of the flat) fits the through-hole.
  for(let k=0;k<2;k++){
   const ring=surface(mesh,n,(r,x,i)=>{
    const a=Math.PI*(-1/3+5*i/(3*(n-1)));
    return [x,R+k*(2*R+5)+r*Math.cos(a),Math.max(0,R*Math.sqrt(.75)+r*Math.sin(a))];
   });
   ring(0,0);ring(R-.3,0);ring(R,.3);ring(R,L-.3);ring(R-.3,L);ring(0,L);
  }
  return mesh;
 }
 function stl({p,f},scale=1){
  const xyz=Float32Array.from(p,x=>x*scale),buf=new ArrayBuffer(84+50*f.length/3),v=new DataView(buf);
  v.setUint32(80,f.length/3,true);
  let at=84;
  function vec(x,y,z){v.setFloat32(at,x,true);v.setFloat32(at+4,y,true);v.setFloat32(at+8,z,true);at+=12}
  for(let i=0;i<f.length;i+=3){
   const a=f[i]*3,b=f[i+1]*3,c=f[i+2]*3;
   const x=xyz[a],y=xyz[a+1],z=xyz[a+2];
   const u=xyz[b]-x,j=xyz[b+1]-y,w=xyz[b+2]-z;
   const h=xyz[c]-x,k=xyz[c+1]-y,l=xyz[c+2]-z;
   const nx=j*l-w*k,ny=w*h-u*l,nz=u*k-j*h,len=Math.sqrt(nx*nx+ny*ny+nz*nz);
   if(!(len>0))throw Error('triangle');
   vec(nx/len,ny/len,nz/len);
   vec(x,y,z);vec(xyz[b],xyz[b+1],xyz[b+2]);vec(xyz[c],xyz[c+1],xyz[c+2]);at+=2;
  }
  return new Uint8Array(buf);
 }
 // Store binary STL directly, with UTF-8 filenames and CRCs. No third-party
 // scripts, server uploads or compression library are needed.
 function zip(files){
  const enc=new TextEncoder(),records=[],chunks=[],crcTable=new Uint32Array(256);
  for(let i=0;i<256;i++){
   let c=i;
   for(let j=0;j<8;j++)c=c&1?0xedb88320^(c>>>1):c>>>1;
   crcTable[i]=c;
  }
  let offset=0,centralSize=0;
  for(const [name,data] of Object.entries(files)){
   const key=enc.encode(name),a=new Uint8Array(30+key.length),b=new Uint8Array(46+key.length);
   let crc=-1;
   for(let i=0;i<data.length;i++)crc=crcTable[(crc^data[i])&255]^(crc>>>8);
   const local=new DataView(a.buffer),central=new DataView(b.buffer);
   local.setUint32(0,0x04034b50,true);local.setUint16(4,20,true);local.setUint16(6,2048,true);
   local.setUint16(12,33,true);local.setUint32(14,~crc,true);
   local.setUint32(18,data.length,true);local.setUint32(22,data.length,true);
   local.setUint16(26,key.length,true);a.set(key,30);
   central.setUint32(0,0x02014b50,true);central.setUint16(4,20,true);
   b.set(a.subarray(4,30),6);central.setUint32(42,offset,true);b.set(key,46);
   chunks.push(a,data);records.push(b);offset+=a.length+data.length;centralSize+=b.length;
  }
  const end=new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);end.setUint16(8,records.length,true);end.setUint16(10,records.length,true);
  end.setUint32(12,centralSize,true);end.setUint32(16,offset,true);
  return new Blob([...chunks,...records,end.buffer],{type:'application/zip'});
 }
 const fmt=(v,n=1)=>Number(v.toFixed(n)).toString().replace('.',',');
 function pairNote(m){
  if(m.front!==m.rear)return 'Задние колёса больше по диаметру.';
  if(m.frontWidth!==m.rearWidth)return 'Задние колёса шире передних.';
  return 'Обе пары одинаковые.';
 }
 function detailNote(m){
  if(m===specs.lp||m===specs.nsx)return 'Фары закрыты и печатаются вместе с кузовом.';
  if(m===specs.g)return 'Запаска на задней двери печатается вместе с кузовом.';
  if([specs.gt3,specs.sti,specs.quattro,specs['499p']].includes(m))return 'Антикрыло печатается вместе с кузовом. Проверь поддержки под ним.';
  if(m===specs.i8||m===specs.aventador)return 'Двери закрыты и печатаются вместе с кузовом.';
  return '';
 }
 function kit(m,body,mm){
  const d=dimensions(m,mm);
  const guide=`APEX  /  ${m.name}
Длина × ширина с зеркалами × высота в сборе ≈ ${fmt(mm,2)} × ${fmt(d.width)} × ${fmt(d.height)} мм
Масштаб по длине модели ≈ 1:${fmt(m.ref/mm,2)}

ПЕЧАТЬ
Распакуй архив. Импортируй STL в миллиметрах, 100%. Для другого размера скачай новый комплект на сайте — так сохранятся зазоры.
01_body — кузов, плоским днищем вниз. ${detailNote(m)} Проверь, что он помещается на стол.
02_front — два передних колеса, дисками вверх.
03_rear — два задних колеса, дисками вверх. ${pairNote(m)}
04_axles — две оси. Печатай лёжа на плоской грани.
Каждый файл печатай один раз. В файлах 02–04 уже по две детали.

Начальные настройки для FDM: слой 0,16–0,2 мм, 3 периметра, заполнение кузова 12–18%, оси 100%. В слайсере проверь опоры под зеркалами, антикрылом и в арках. Заблокируй поддержки внутри каналов и гнёзд. Убери заусенцы, особенно с плоской стороны осей.
Сначала попробуй напечатать оси и одну пару колёс. Посадка зависит от калибровки принтера.
Ось Ø${fmt(d.diameter,2)} × ${fmt(d.axle,2)} мм, гнездо Ø${fmt(d.diameter+.26,2)} мм глубиной ${fmt(d.depth,2)} мм. Номинальный зазор в канале по диаметру 0,65 мм.

СБОРКА
1. Сначала собери без клея. Вставь ось в канал поперёк кузова. Она должна легко вращаться. Если заедает, аккуратно зашлифуй неровности и проверь снова.
2. Надень колёса на концы оси до упора, дисками наружу. Выровняй по центру. Между ступицей и стенкой арки с каждой стороны оставь около ${fmt(20*d.s,2)} мм. Проверь, что пара вращается свободно.
3. Сними колёса. Нанеси по маленькой капле подходящего для пластика клея на дно каждого гнезда. Снова надень колёса до упора, держи их параллельно. Не допускай попадания клея в каналы кузова.
4. Повтори для второй оси. После полного высыхания клея проверь ход обеих пар на ровной поверхности.
`;
  return zip({'01_body.stl':stl(body,d.s),'02_front.stl':stl(wheels(m,d,m.front,m.frontWidth)),
   '03_rear.stl':stl(wheels(m,d,m.rear,m.rearWidth)),'04_axles.stl':stl(axles(d)),
   'Сборка.txt':new TextEncoder().encode('\uFEFF'+guide.replace(/\n/g,'\r\n'))});
 }
 // Interface
 const modal=()=>document.getElementById('print-dialog');
 function close(){if(modal()?.open)modal().close()}
 function open(id){
  const dlg=modal(),m=specs[id];
  if(!m||!dlg)return;
  // Make every preset reachable, including 1:12 on the long bodies.
  const limit=Math.max(400,10*Math.ceil(m.ref/120));
  dlg.innerHTML=`<div class="kit">
   <div class="kit-photo"><img src="print/${id}.webp${id==='nsx'?'?v=flush2':''}" width="900" height="430" alt="Модель в сборе">
    <span>${printer} 3D-печать</span>
    <button class="round" type="button" aria-label="Закрыть" autofocus>${ico('cross')}</button>
   </div>
   <div class="kit-pane">
    <h2 id="kit-name">${m.name}</h2>
    <p>7 деталей · Колёса вращаются попарно</p>
    ${detailNote(m)?'<p>'+detailNote(m)+'</p>':''}
    <div class="kit-size"><label for="kit-cm">Длина машинки</label><div><input id="kit-cm" aria-describedby="kit-range" inputmode="decimal" maxlength="7" autocomplete="off"> см</div></div>
    <input type="range" min="135" max="${limit}" step="1" id="kit-mm" aria-label="Длина в миллиметрах">
    <div id="kit-range"><span>13,5 см</span><span>${limit/10} см</span></div>
    <div class="kit-scales" role="group" aria-label="Масштаб по длине модели">${[32,24,18,12].map(n=>'<button data-scale="'+n+'">1:'+n+'</button>').join('')}</div>
    <div id="kit-dim" aria-live="polite"></div>
    <details><summary>Как собрать машинку</summary>
     <p>В архиве кузов, две пары колёс, две оси и инструкция. ${pairNote(m)} Масштаб рассчитан по длине 3D-модели. Печатай в миллиметрах при 100%. Проверь размер стола и поддержки под арками, зеркалами и спойлером.</p>
     <p>Примерь детали без клея. Оси должны свободно вращаться в кузове. Приклей колёса только к концам осей. Зазоры могут потребовать подгонки под твой принтер.</p>
    </details>
    <button type="button" class="cta" id="kit-save" disabled>Загрузка…</button>
    <div role="status" id="kit-status"></div>
   </div></div>`;
  const el=q=>dlg.querySelector(q),cm=el('#kit-cm'),slider=el('#kit-mm'),dim=el('#kit-dim'),save=el('#kit-save'),status=el('#kit-status');
  const presets=dlg.querySelectorAll('[data-scale]');
  let body=null,mm,failed=false,valid=true;
  function refresh(){save.disabled=!valid||(!body&&!failed)}
  function set(value,typing=false){
   valid=Number.isFinite(value)&&value>=135&&value<=limit;
   cm.setAttribute('aria-invalid',!valid);refresh();
   for(const b of presets)b.setAttribute('aria-pressed',valid&&Math.abs(m.ref/b.dataset.scale-value)<.0001);
   if(!valid){dim.textContent='Укажи длину от 13,5 до '+limit/10+' см';return}
   mm=value;
   const d=dimensions(m,mm);
   if(!typing)cm.value=fmt(mm/10,3);
   slider.value=Math.round(mm);
   slider.setAttribute('aria-valuetext',fmt(mm,2)+' мм');
   dim.innerHTML='<span>'+fmt(mm,2)+' × '+fmt(d.width)+' × '+fmt(d.height)+' мм</span><span>≈ 1:'+fmt(m.ref/mm,2)+'</span>';
  }
  cm.oninput=()=>{
   const s=cm.value.trim().replace(',','.');
   set(/^\d+(?:\.\d{0,3})?$/.test(s)?Number(s)*10:NaN,true);
  };
  cm.onkeydown=e=>{if(e.key==='Enter')cm.blur()};
  slider.oninput=()=>set(+slider.value);
  for(const b of presets)b.onclick=()=>set(m.ref/b.dataset.scale);
  set(m.ref/24);
  el('.round').onclick=close;
  dlg.onclick=e=>{if(e.target===dlg)close()};
  dlg.showModal();dlg.scrollTop=0;
  async function load(){
   failed=false;refresh();status.textContent='';save.textContent='Загрузка…';
   try{
    const response=await fetch('print/'+id+'.bin'+(id==='nsx'?'?v=flush3':id==='r34'?'?v=bed2':''));
    if(!response.ok)throw Error('fetch');
    body=bodyMesh(await response.arrayBuffer());
    save.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg> Скачать STL · ZIP';
   }catch{
    failed=true;
    save.textContent='Попробовать ещё раз';
    status.textContent='Не удалось загрузить модель. Проверь подключение.';
   }
   refresh();
  }
  save.onclick=()=>{
   if(failed)return load();
   if(!body||!valid)return;
   try{
    const url=URL.createObjectURL(kit(m,body,mm)),link=document.createElement('a');
    link.href=url;link.download='APEX-'+id+'-'+fmt(mm,2).replace(',','.')+'mm'+(['nsx','r34'].includes(id)?'-v2':'')+'.zip';
    dlg.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
    status.textContent='Распакуй ZIP и открой «Сборка.txt».';
   }catch{status.textContent='Не удалось собрать архив. Обнови страницу и попробуй снова.'}
  };
  load();
 }
 return {button,open,close};
})();
