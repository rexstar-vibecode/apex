'use strict';
function viewer(car){
 const id=car.id,ferrari=id==='499p',sti=id==='sti',aventador=id==='aventador';
 const rally=sti||id==='quattro',racePaint=sti?2:3,doors=aventador||id==='i8';
 const rearAction=ferrari||id==='g'||id==='r8',hasHood=id==='r34'||id==='supra',startDist=ferrari?7.68:aventador?7.52:sti?7.08:rally?7.27:hasHood?6.98:id==='s'?7.42:id==='g'?7.64:id==='i8'?7.16:6.91;
 const garage=(hasHood||aventador)?garageControls(id):null;
 const lampVersion=id==='supra'?'?v=steer1':garage?'?v=garage1':id==='lp'?'?v=lp3':id==='nsx'?'?v=flush2':'';
 const actionText=open=>ferrari?(open?'Вернуть кожух':'Снять кожух'):sti?'Ралли №3':rally?'Ралли №5':hasHood?(open?'Закрыть капот':'Открыть капот'):id==='s'?(open?'Выключить фары':'Включить фары'):id==='g'?(open?'Закрыть багажник':'Открыть багажник'):doors?(open?'Закрыть двери':'Открыть двери'):id==='r8'?(open?'Опустить спойлер':'Поднять спойлер'):(id==='nsx'||id==='lp')?(open?'Спрятать фары':'Поднять фары'):(open?'Закрыть DRS':'Открыть DRS');
 const colors=id==='s'?['#36557a','#0d0e10','#bdc3cc','#8d2335']:[{'499p':'#df1321',gt3:'#efefef',nsx:'#e91714',g:'#08090c',r34:'#1957d7',i8:'#ebeff7',supra:'#ff7320',r8:'#b6c3cf',lp:'#ffd319',quattro:'#dd1a20',sti:'#dd1a20',aventador:'#ff6507'}[id],id==='g'?'#61666f':'#24262b',(id==='r34'||id==='lp')?'#d5241d':aventador?'#82e020':sti?'#1950ce':id==='g'?'#234a88':'#1f66df',id==='gt3'?'#ffbf05':id==='i8'?'#dc2820':'#ebedf0'];
 const labels=id==='s'?['Тёмно-синий','Чёрный','Серебристый','Бордовый']:[(rally||ferrari)?'Красный':id==='g'?'Чёрный':id==='r34'?'Синий':id==='lp'?'Жёлтый':id==='r8'?'Серебристый':(aventador||id==='supra')?'Оранжевый':'Исходный цвет','Графитовый',(id==='r34'||id==='lp')?'Красный':aventador?'Лаймовый':'Синий',id==='gt3'?'Жёлтый':id==='i8'?'Красный':'Белый'];
 main.innerHTML=`<section class="viewer${garage?' garage':''}${sti?' quattro sti':rally?' quattro':''}">
 <div class="top wrap"><div>${crumbs(car.name,'brand/'+car.slug,car.brand)}<h1>${car.name}</h1><div class="model-meta">
  <div class="sub"><span>${kind(car)} модель · </span>${car.code}</div>
  <button type="button" class="read-story" id="read-story" aria-haspopup="dialog" aria-controls="dossier">Досье</button>
  ${PrintKit.button(car)}
 </div></div>${heart(car)}</div>
 <div class="stage"><div class="poster">${img(car)}</div><canvas id="car" tabindex="0" aria-label="Вращение машины мышью, касанием или клавишами со стрелками"></canvas>
 <div class="zooms"><button class="round" id="plus" aria-label="Приблизить">${ico('plus')}</button><button class="round" id="minus" aria-label="Отдалить">${ico('minus')}</button><button class="round" id="home" aria-label="Исходный ракурс" title="Исходный ракурс">${ico('reset')}</button></div></div>
 <div class="bottom"><div id="tools" hidden><div class="paints">${colors.map((v,i)=>`<button aria-label="${labels[i]}" title="${labels[i]}" id="paint${i}" style="--swatch:${v}" aria-pressed="${!rally&&i===0}"></button>`).join('')}</div>
 <div class="switches">${garage?garage.html:`<button id="spin" aria-pressed="false">${ico('play')}Вращать</button>${car.full?`<button id="lamps" aria-pressed="${rally}">${actionText(false)}</button>`:''}`}</div></div>
 <div id="hint" role="status">Загружаю 3D-модель…</div></div></section>`;
 by('read-story').onclick=()=>showDossier(car);
 const c=by('car'),spin=by('spin'),lamps=by('lamps'),hint=by('hint'),panel=by('tools'),wrap=main.firstChild;
 const ctrl=new AbortController(),signal=ctrl.signal;
 let stop=()=>{},raf=0,g;
 // Remember the last solid paint while the rally graphics are shown.
 let livery=rally,solid=racePaint;
 function bindRally(refresh){
  function select(enabled){
   livery=enabled;
   lamps.setAttribute('aria-pressed',String(enabled));
   lamps.title=enabled?'Снять раллийную раскраску':'Нанести раллийную раскраску';
   for(let i=0;i<4;i++)by('paint'+i).setAttribute('aria-pressed',String(!enabled&&i===solid));
   refresh()
  }
  lamps.title=livery?'Снять раллийную раскраску':'Нанести раллийную раскраску';
  lamps.onclick=()=>select(!livery);
  for(let i=0;i<4;i++)by('paint'+i).onclick=()=>{solid=i;select(false)};
 }
 async function launch(){
 g=c.getContext('webgl',{antialias:true,alpha:false,depth:true});
 if(!g||!window.DecompressionStream)throw Error(g?'Decompression':'No WebGL');
 const [spec,file]=await Promise.all(['json','gz'].map(ext=>fetch('models/'+id+'.'+ext+lampVersion,{signal})));
 if(!spec.ok||!file.ok)throw Error('Mesh');
 const [groups,materials,vert,frag]=await spec.json();
 let data=new Uint8Array(await file.arrayBuffer());
 if(data[0]===31&&data[1]===139)data=new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 if(signal.aborted)return;
  const pr=g.createProgram();
 function compile(type,src){
  const shader=g.createShader(type);g.shaderSource(shader,src);g.compileShader(shader);
  if(!g.getShaderParameter(shader,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(shader));
  g.attachShader(pr,shader);
 }
 compile(g.VERTEX_SHADER,vert);compile(g.FRAGMENT_SHADER,frag);
 g.bindAttribLocation(pr,0,'p');g.bindAttribLocation(pr,1,'n');g.linkProgram(pr);
 if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error(g.getProgramInfoLog(pr));g.useProgram(pr);
 const loc={};for(const k of ['plane','base','cam','size','angle','wings','aim','part','surface','mat'])loc[k]=g.getUniformLocation(pr,k);
 const A=g.ARRAY_BUFFER,B=g.ELEMENT_ARRAY_BUFFER;
 function buffer(kind,bytes){const b=g.createBuffer();g.bindBuffer(kind,b);g.bufferData(kind,bytes,g.STATIC_DRAW);return b}
 const floor=buffer(A,new Float32Array([-1,-1,3,-1,-1,3])),mesh=buffer(A,data),indices=buffer(B,data);
 g.enableVertexAttribArray(0);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);
 let az=-.74,el=.228,dist=startDist,lift=0,light=false,play=false,queued=false,last=0;
 let paint=0,orbit=null;
 const options=[[materials[0],materials[14]],[[.019,.022,.03],[.56,.317,.113]],[[.014,.133,.69],[.63,.69,.78]],[[.92,.47,.008],[.013,.014,.017]]];
 if(rally)options[0][0]=[.715,.01,.014];
 if(sti)options[2][0]=[.007,.065,.627];
 if(aventador)options[2][0]=[.224,.757,.013];
 if(id==="s"){options[1][0]=[.006,.007,.009];options[2][0]=[.503,.534,.582]}
 if(id==="g"){options[1][0]=[.115,.127,.148];options[2][0]=[.019,.085,.276]}
 if(id!=="gt3")options[3][0]=[.87,.88,.92];if(id==="s")options[3][0]=[.267,.012,.028];if(id==="i8")options[3][0]=[.73,.024,.016];if(id==="r34"||id==="lp")options[2][0]=[.64,.008,.01];if(!rally)for(let i=0;i<4;i++)by('paint'+i).onclick=()=>{by('paint'+paint).setAttribute('aria-pressed','false');paint=i;by('paint'+paint).setAttribute('aria-pressed','true');request()};
 const motion=garage?garageMotion(garage,startDist,{
  get:()=>[az,el,dist],set:(a,e,d)=>{az=a;el=e;dist=d}
 },request):null;
 function draw(){
  g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  const wings=(doors||id==='g')?lift*lift*(3-2*lift):0;
  let radius=dist+(id==='g'?.91:aventador?.67:.36)*wings;
  const angles=motion?.angles();
  if(motion){
   g.uniform3f(loc.aim,...motion.aim);
   radius=dist;
  }else if(ferrari){
   const focus=lift*lift*(3-2*lift);
   radius=dist*(1-.495*focus);
   g.uniform1f(loc.wings,focus);
  }else if(hasHood){
   const hood=lift*lift*(3-2*lift),t=Math.max(0,Math.min(1,(-Math.sin(az)-.22)/.63));
   const focus=t*t*(3-2*t);
   radius=dist*(1+hood*(.095-.425*focus));
   g.uniform1f(loc.wings,hood);
  }else if(id==='s')g.uniform1f(loc.wings,lift*lift*(3-2*lift));
  else if(doors||id==='g')g.uniform1f(loc.wings,wings);
  g.uniform3f(loc.cam,az,el,radius*(1+(motion?clamp((dist-4)/2.8,0,1):1)*Math.min(1,c.width/c.height/1.6)**3*(.16*Math.sin(az)**6+(ferrari?.56*(1-lift):.56)*Math.sin(el)**3)));g.uniform2f(loc.size,c.width,c.height);
  g.disable(g.BLEND);g.disable(g.DEPTH_TEST);g.disableVertexAttribArray(1);
  g.bindBuffer(A,floor);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
  g.uniform1f(loc.plane,1);g.drawArrays(g.TRIANGLES,0,3);
  g.enable(g.DEPTH_TEST);g.enableVertexAttribArray(1);g.bindBuffer(A,mesh);g.uniform1f(loc.plane,0);
  for(const [off,n,len,m,moving] of groups){
   if(rally&&moving&&!livery)continue;
   if(m===(id==="nsx"?14:9))g.enable(g.BLEND);
   const [r,b,k,rough,metal]=materials[m];
   const rgb=(m===0||(m===14&&id==="gt3"))?options[rally?(livery?racePaint:solid):paint][m===0?0:1]:[r,b,k];
   g.uniform3f(loc.base,rgb[0],rgb[1],rgb[2]);g.uniform2f(loc.surface,rough,metal);g.uniform1f(loc.mat,m);
   if(motion){
    g.uniform1f(loc.part,moving);g.uniform1f(loc.angle,angles[moving]);
   }else g.uniform1f(loc.angle,(ferrari?-1:hasHood?-1.07:id==="r8"?-1:id==="lp"?-.65:id==="nsx"?-.49:id==="g"?-1.49:aventador?-1.13:id==="i8"?-1.12:-.30)*moving*lift*lift*(3-2*lift));
   g.vertexAttribPointer(0,3,g.SHORT,false,12,off);g.vertexAttribPointer(1,3,g.BYTE,true,12,off+6);
   g.drawElements(g.TRIANGLES,len,g.UNSIGNED_SHORT,off+12*n);
  }
 }
 function update(now){
  queued=false;const dt=Math.min(.06,(now-last)/1000);last=now;
  if(motion){if(motion.tick(dt))request();draw();return}
  if(orbit){
   orbit.progress=Math.min(1,orbit.progress+dt*1.22);
   const p=orbit.progress*orbit.progress*(3-2*orbit.progress);
   az=orbit.az+orbit.delta*p;
   el=orbit.el+((ferrari&&light?.946:hasHood&&light?.66:id==="r8"&&light?.29:.221)-orbit.el)*p;
   dist=orbit.dist+(startDist-orbit.dist)*p;
   if(orbit.progress===1)orbit=null;
  }else if(play)az-=dt*.43;
  lift=light?Math.min(1,lift+dt*2):Math.max(0,lift-dt*2);
  draw();if(orbit||play||lift!==+light)request();
 }
 function request(){if(!queued){queued=true;raf=requestAnimationFrame(update)}}
 const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
 function resize(){
  const ratio=Math.min(2.6,window.devicePixelRatio||1,1980/Math.max(1,c.clientWidth,c.clientHeight));
  c.width=Math.max(1,Math.round(c.clientWidth*ratio));c.height=Math.max(1,Math.round(c.clientHeight*ratio));
  g.viewport(0,0,c.width,c.height);request();
 }
 function toggleSpin(v){if(motion){motion.pause();return}orbit=null;play=v;spin.innerHTML=ico(v?'pause':'play')+(v?'Пауза':'Вращать');spin.setAttribute('aria-pressed',String(v));request()}
 if(motion)by('home').onclick=motion.home;
 else{
 spin.onclick=()=>toggleSpin(!play);
 if(rally)bindRally(request);
 else if(lamps)lamps.onclick=()=>{light=!light;
  if(rearAction||hasHood){
   toggleSpin(false);
   const direction=(light?(ferrari?.57:hasHood?-1.24:1.102):-.74)-az;
   orbit={az,el,dist,progress:0,delta:Math.atan2(Math.sin(direction),Math.cos(direction))};
  }
  lamps.textContent=actionText(light);lamps.setAttribute('aria-pressed',String(light));request()};
 by('home').onclick=()=>{az=ferrari&&light?.57:hasHood&&light?-1.24:id==="r8"&&light?1.102:-.74;el=ferrari&&light?.946:hasHood&&light?.66:id==="r8"&&light?.29:.228;dist=startDist;toggleSpin(false)};
 }
 function change(a,e,d){orbit=null;az+=a;el=clamp(el+e,.034,1.53);dist=clamp(dist*d,motion?1.82:ferrari&&light?3.7:2.96,ferrari&&light?17:11);request()}
 const pts=new Map();
 function gap(){let [a,b]=pts.values();return Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))}
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);toggleSpin(false)};
 c.onlostpointercapture=c.onpointerup=c.onpointercancel=e=>pts.delete(e.pointerId);
 c.onpointermove=e=>{
  if(!pts.has(e.pointerId))return;
  const [x,y]=pts.get(e.pointerId),d=pts.size===2?gap():1;pts.set(e.pointerId,[e.clientX,e.clientY]);
  if(pts.size===2)change(0,0,d/gap());
  else if(pts.size===1)change((x-e.clientX)*4.7/c.clientWidth,(e.clientY-y)*3/Math.min(c.clientWidth,c.clientHeight),1);
 };
 c.addEventListener('wheel',e=>{e.preventDefault();change(0,0,Math.exp(e.deltaY*.001))},{passive:false});
 c.onkeydown=e=>{const op={ArrowLeft:[.1,0,1],ArrowRight:[-.1,0,1],ArrowUp:[0,.08,1],ArrowDown:[0,-.08,1],'+':[0,0,.91],'-':[0,0,1.1]}[e.key];if(op){e.preventDefault();change(...op)}};
 const ro=new ResizeObserver(resize);ro.observe(c);stop=()=>{ro.disconnect();cancelAnimationFrame(raf)};resize();draw();
 if(g.getError()!==0)throw Error('WebGL');

 by('plus').onclick=()=>change(0,0,.84);by('minus').onclick=()=>change(0,0,1.19);
 wrap.classList.add('ready');panel.hidden=false;
 hint.textContent=navigator.maxTouchPoints?'Поворот одним пальцем, масштаб двумя':'Вращай мышью, меняй масштаб колёсиком';
 c.onwebglcontextlost=()=>{if(!signal.aborted)fallback()};
 }
 function fallback(){
 if(signal.aborted)return;
 stop();
 wrap.classList.remove('ready');
 c.remove();
 const motion=document.createElement('canvas');motion.className='motion';motion.tabIndex=0;
 motion.setAttribute('aria-label','Обзор 360 градусов. Потяни в сторону или используй стрелки.');
 if(garage){
  for(const key of Object.keys(garage.state))garage.state[key]=false;
  for(let i=0;i<4;i++)by('paint'+i).setAttribute('aria-pressed',String(i===0));
  stop=garageFrames(garage,id,wrap,panel,hint,motion,signal);return;
 }
 const ctx=motion.getContext('2d');
 let src,version=0,paint=0,open=false,zoom=1;
 const sheetPath=()=>'pics/'+id+'-view'+(rally?(livery?racePaint+'1':solid+'0'):String(paint)+Number(open))+'.webp'+(id==='nsx'&&!open?'':lampVersion);
 const message='Обзор 360° · Потяни в сторону';
 const sprite=new Image();
 sprite.onload=()=>{
 if(signal.aborted)return;
 src=sprite;motion.width=src.width/4;motion.height=src.height/6;
 wrap.querySelector('.poster').replaceChildren(motion);
 wrap.classList.add('fallback');if(car.full)wrap.classList.add('variants');panel.hidden=false;
 let at=0,x=0,start=0,timer;
 const frame=a=>{
 at=(a%24+24)%24;
 const w=motion.width,h=motion.height;
 ctx.drawImage(src,at%4*w,Math.floor(at/4)*h,w,h,0,0,w,h);
 };
 frame(0);
 function scale(f){zoom=Math.min(2.1,Math.max(.7,zoom*f));motion.style.transform='scale('+zoom+')'}
 by('plus').onclick=()=>scale(1.19);by('minus').onclick=()=>scale(.84);
 by('home').onclick=()=>{pause();scale(1/zoom);frame(open&&ferrari?5:open&&hasHood?22:open&&id==="r8"?7:0)};
 motion.onwheel=e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.001))};
 if(car.full){
  const show=(reframe=false)=>{
   const batch=++version;
   let sheet=new Image();
   hint.textContent='Загружаю ракурсы…';
   sheet.onload=()=>{if(batch===version&&!signal.aborted){src=sheet;frame(reframe&&hasHood?(open?22:0):reframe&&rearAction?(open?(ferrari?5:7):0):at);hint.textContent=message}};
   sheet.onerror=()=>{if(batch===version&&!signal.aborted){hint.innerHTML='Не удалось загрузить. <button id="again">Повторить</button>';by('again').onclick=show}};
   sheet.src=sheetPath();
  };
  if(!rally)for(let i=0;i<4;i++)by('paint'+i).onclick=()=>{by('paint'+paint).setAttribute('aria-pressed','false');paint=i;by('paint'+paint).setAttribute('aria-pressed','true');show()};
  if(rally)bindRally(show);
  else lamps.onclick=()=>{
   open=!open;lamps.setAttribute('aria-pressed',String(open));
   lamps.textContent=actionText(open);
   if(rearAction||hasHood){pause();scale(1/zoom)}
   show(true)
  };
 }
 function pause(){clearInterval(timer);timer=null;spin.innerHTML=ico('play')+'Вращать';spin.setAttribute('aria-pressed','false')}
 motion.onpointerdown=e=>{pause();x=e.clientX;start=at;motion.setPointerCapture(e.pointerId)};
 motion.onpointermove=e=>{if(motion.hasPointerCapture(e.pointerId))frame(start+Math.round((x-e.clientX)/motion.clientWidth*24))};
 motion.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft')frame(at+(e.key==='ArrowLeft'?1:-1))};
 spin.onclick=()=>{if(timer)pause();else{timer=setInterval(()=>frame(at-1),140);spin.innerHTML=ico('pause')+'Пауза';spin.setAttribute('aria-pressed','true')}};
 stop=pause;hint.textContent=message;
 };
 sprite.onerror=()=>{hint.innerHTML='Не удалось открыть модель. <button id="again">Попробовать ещё раз</button>';by('again').onclick=route};
 sprite.src=car.full?sheetPath():'pics/'+id+'-spin.webp';
 }
 launch().catch(e=>{if(!signal.aborted)console.warn('APEX 360',e.message);fallback()});
 return ()=>{ctrl.abort();stop();g?.getExtension('WEBGL_lose_context')?.loseContext()}
}


// Articulated meshes share a part convention. Part 1 is the engine cover,
// part 2 the doors, parts 3 and 4 the rolling assemblies. Calipers stay fixed.
function garageControls(id){
 const av=id==='aventador',sky=id==='r34';
 const motor=av?'6.5 V12':sky?'RB26DETT · 2.6': '2JZ-GTE · 3.0';
 const buttons=[
  ['spin','Обзор','M9 5l11 7-11 7z','Вращать машину'],
  ['doors','Двери','M3 19V9l6-5h11v15H3ZM4 11h15M15 14h2','Открыть двери'],
  ['engine','Мотор','M2 10v6m0-3h3m5-9h6m-3 0v3M5 8h4l2-1h5l2 3v2h2V9h2v9h-2v-3h-2v4h-7l-4-3H5z','Показать двигатель'],
  ['wheels','Колёса','M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M12 5v7l6 3M6 15l6-3','Запустить вращение колёс'],
  ['cabin','Салон','M5 10a7 7 0 1 0 14 0M3 12a9 9 0 1 1 18 0 9 9 0 0 1-18 0M5 10h14m-7 0v9','Показать салон']
 ];
 const html=buttons.map(([key,title,path,t])=>`<button id="${key}" aria-pressed="false" title="${t}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>${title}</button>`).join('');
 const state={spin:false,doors:false,engine:false,wheels:false,cabin:false};
 function sync(){
  const titles={spin:'Остановить обзор',doors:'Закрыть двери',engine:'Закрыть моторный отсек',wheels:'Остановить колёса',cabin:'Выйти из салона'};
  for(const [key,,,t] of buttons){
   by(key).setAttribute('aria-pressed',String(state[key]));
   by(key).title=state[key]?titles[key]:t;
  }
 }
 function bind(action){
  for(const [key] of buttons)by(key).onclick=()=>action(key);
 }
 function status(fallback=false){
  const tags=[];
  if(state.cabin)tags.push('Салон · '+(av?'левый руль':'правый руль'));
  else if(state.engine)tags.push(motor);
  if(state.wheels)tags.push('Колёса вращаются');
  if(state.doors&&!state.cabin)tags.push(av?'Двери подняты':'Двери открыты');
  by('hint').textContent=tags.join(' · ')||(fallback?'Обзор 360° · Потяни в сторону':navigator.maxTouchPoints?'Поворот одним пальцем, масштаб двумя':'Вращай мышью, меняй масштаб колёсиком');
 }
 return {av,sky,html,state,sync,bind,status};
}
function garageMotion(controls,distance,cam,request){
 const {av,sky,state:s,sync,bind,status}=controls;
 const ease=x=>x*x*(3-2*x);
 let door=0,hood=0,roll=0,speed=0,flight=null;
 const aim=[0,av?.601:sky?.663:.647,0];
 function move(a,e,d,target){
  const start=cam.get(),delta=a-start[0];
  flight={from:[...start,...aim],to:[start[0]+Math.atan2(Math.sin(delta),Math.cos(delta)),e,d,...target],t:0};
 }
 function wide(a=-.74,e=.228){
  move(a,e,distance+(s.doors?(av?.66:.77):0)+(s.engine?.56:0),[0,(av?.601:.66)+(av&&s.doors?.32:0)+(s.engine?.18:0),0]);
 }
 function refresh(){sync();status();request()}
 function pause(){
  s.spin=false;flight=null;refresh();
 }
 function home(){
  s.spin=s.cabin=s.wheels=s.engine=s.doors=false;wide();refresh();
 }
 bind(key=>{
  s[key]=!s[key];
  if(key!=='spin')s.spin=false;
  if(key!=='cabin'&&key!=='wheels')s.cabin=false;
  if(key==='doors'){
   if(s.doors)wide(av?-.73:-.44,.293);else wide();
  }else if(key==='engine'){
   if(s.engine)move(av?1.23:-1.24,.864,3.98,av?[1.34,.967,0]:[-1.516,.853,0]);
   else wide();
  }else if(key==='wheels'){
   if(s.wheels){s.cabin=false;wide(-.19,.151)}
  }else if(key==='cabin'){
   if(s.cabin){
    s.doors=true;
    move(av?.666:2.52,.184,2.77,av?[-.247,.671,.289]:[-.212,.746,-.268]);
   }else wide(-.43,.284);
  }else if(s.spin)wide(cam.get()[0],.247);
  else flight=null;
  refresh();
 });
 function tick(dt){
  if(flight){
   const f=flight;
   f.t=Math.min(1,f.t+dt*1.16);
   const p=ease(f.t),view=f.from.map((v,i)=>v+(f.to[i]-v)*p);
   cam.set(...view);
   for(let i=0;i<3;i++)aim[i]=view[i+3];
   if(f.t===1)flight=null;
  }else if(s.spin){
   const [a,e,r]=cam.get();cam.set(a-dt*.42,e,r);
  }
  const approach=(x,goal,rate)=>x+Math.min(rate*dt,Math.max(-rate*dt,goal-x));
  door=approach(door,+s.doors,1.47);hood=approach(hood,+s.engine,1.57);
  speed=approach(speed,+s.wheels,2.12);
  roll=(roll+dt*speed*2.35)%(2*Math.PI);
  return !!flight||s.spin||door!==+s.doors||hood!==+s.engine||speed>0;
 }
 return {aim,home,pause,tick,angles:()=>[0,ease(hood)*(av?1.18:-1.07),ease(door)*(av?1.13:1.07),roll,roll]};
}

// Lightweight turntables rendered from the articulated geometry for devices
// without WebGL. Each sheet is fetched only for its selected pose and paint.
function garageFrames(controls,id,wrap,panel,hint,canvas,signal){
 const {av,state:s,bind,sync,status}=controls;
 const ctx=canvas.getContext('2d');
 let version=0,paint=0,zoom=1,index=0,timer,src,drag=null;
 const mode=()=>s.cabin?'cabin':s.wheels?'wheels':'orbit';
 function frame(n){
  if(!src)return;
  index=s.cabin?Math.max(0,Math.min(7,n)):((n%24)+24)%24;
  const tile=s.wheels?index+8:index,w=canvas.width,h=canvas.height;
  ctx.drawImage(src,tile%4*w,Math.floor(tile/4)*h,w,h,0,0,w,h);
 }
 function scale(z){
  zoom=Math.min(2.6,Math.max(.7,z));
  canvas.style.transform='scale('+zoom+')';
 }
 function stop(){clearInterval(timer)}
 function show(){
  stop();sync();src=null;const token=++version;
  const img=new Image();
  hint.textContent='Загружаю ракурсы…';
  img.onload=()=>{
   if(token!==version||signal.aborted)return;
   src=img;canvas.width=img.width/4;canvas.height=img.height/(mode()==='orbit'?6:8);
   wrap.querySelector('.poster').replaceChildren(canvas);
   wrap.classList.add('fallback','variants');panel.hidden=false;
   frame(index);status(true);
   if(s.wheels||s.spin)timer=setInterval(()=>frame(index+(s.wheels?1:-1)),s.wheels?54:132);
  };
  img.onerror=()=>{
   if(token!==version||signal.aborted)return;
   hint.innerHTML='Не удалось загрузить. <button id="again">Повторить</button>';by('again').onclick=show;
  };
  const path=mode()!=='orbit'?'detail'+paint:s.engine&&s.doors?'both'+paint:
   (av?s.engine:s.doors)?'extra'+paint:'view'+paint+Number(s.doors||s.engine);
  img.src='pics/'+id+'-'+path+'.webp'+(id==='supra'?'?v=steer1':'');
 }
 bind(key=>{
  const previous=mode(),turnOn=!s[key];
  s.spin=false;s.cabin=false;s.wheels=false;
  s[key]=turnOn;
  if(s.cabin)s.doors=true;
  if(s.wheels){s.doors=false;s.engine=false}
  if(s.cabin)index=3;
  else if(s.wheels)index=0;
  else if(key==='engine'&&s.engine)index=av?8:22;
  else if(key!=='spin'||previous!=='orbit')index=0;
  if(key!=='spin'||previous!=='orbit')scale(1);
  show();
 });
 for(let i=0;i<4;i++)by('paint'+i).onclick=()=>{
  by('paint'+paint).setAttribute('aria-pressed','false');paint=i;
  by('paint'+i).setAttribute('aria-pressed','true');show();
 };
 by('home').onclick=()=>{for(const key of Object.keys(s))s[key]=false;index=0;scale(1);show()};
 by('plus').onclick=()=>scale(zoom*1.19);by('minus').onclick=()=>scale(zoom*.84);
 canvas.onwheel=e=>{e.preventDefault();scale(zoom*Math.exp(-e.deltaY*.001))};
 function pauseTurn(){
  if(s.spin){stop();s.spin=false;sync()}
 }
 canvas.onpointerdown=e=>{
  pauseTurn();drag={x:e.clientX,from:index};canvas.setPointerCapture(e.pointerId);
 };
 canvas.onpointermove=e=>{
  if(!drag||!canvas.hasPointerCapture(e.pointerId)||s.wheels)return;
  frame(drag.from+Math.round((drag.x-e.clientX)/canvas.clientWidth*(s.cabin?10:24)));
 };
 canvas.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault();pauseTurn();frame(index+(e.key==='ArrowLeft'?1:-1));
  }
 };
 show();return stop;
}
