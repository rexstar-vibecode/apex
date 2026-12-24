'use strict';
const by=id=>document.getElementById(id);
const paths={
 heart:'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21l8.84-8.61a5.5 5.5 0 0 0 0-7.78Z',
 find:'M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
 cube:'M12 1.8 21 7v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10',
 sort:'M3 6h18M3 12h13M3 18h8',menu:'M3 6h18M3 12h18M3 18h18',
 cross:'M5 5l14 14M5 19 19 5',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 spin:'M4 15C-1 12 3 8 12 8s13 4 8 7M7 16h10 M10 13l-3 3 3 3',reset:'M4 4h5M4 4v5M20 4h-5M20 4v5M20 20v-5M20 20h-5M4 20v-5M4 20h5',
 play:'M7 4L20 12 7 20Z',pause:'M8 5V19M16 5V19'
};
const ico=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
const cars=[
 ['gt3','Porsche','911 GT3 RS','992','Купе','порше порш гт3'],
 ['nsx','Honda','NSX','NA1 · 1990','Купе','хонда нсх'],
 ['i8','BMW','i8','I12','Купе','бмв i8 бмв ай8 бмв и8 и8 ай8 гибрид bmw i8 coupe'],
 ['g','Mercedes-Benz','G 63 AMG','W463A','Внедорожник','мерседес гелик гелендваген мерседес амг г63 г 63 амг g63 g-class mercedes amg g63 мерс гелик 63 мерседес g63 мерседес g класс мерс g класс g class г класс'],
 ['s','Mercedes-Benz','S-Class','W223 · 2023','Седан','мерседес s класс 2023 мерс s класс мерседес эс класс эска s class mercedes s class 2023 s223 w223 s класс с класс мерседес s class мерседес бенц s класс мерседес с класс 2023'],
 ['r8','Audi','R8','V10','Купе','ауди р8 ауди r8 эр8 р 8 в10 v10'],
 ['quattro','Audi','Sport quattro','S1 E2 · 1985','Ралли','ауди кватро ауди кваттро кватро спорт ауди спорт кваттро audi quattro s1 e2 ауди с1 группа б ралли раллийная rally group b quattro sport'],
 ['lp','Lamborghini','Countach','LP 5000 QV','Купе','ламбо ламборгини кунташ каунтач ламборджини каунтач кунтач коунтач 5000 qv lp5000 countach'],
 ['aventador','Lamborghini','Aventador','LP 700-4','Купе','ламбо авентадор авентодор авентадор ламборгини авентадор ламборджини авентадор lamborghini aventador lp700 lp 700 4'],
 ['r34','Nissan','Skyline GT-R','R34','Купе','ниссан скайлайн гтр р34 нисан скайлайн гтр ниссан гтр нисан гтр nissan gtr r34 skyline r34 bnr34 rb26 скай гтр'],
 ['sti','Subaru','Impreza WRX STI','GC8','Ралли','субару импреза импрезa врх сти импреза wrx sti суба субарик импреза врикс сти субару врх сти gc8 subaru wrx sti subaru impreza rally wrc ралли 22b'],
 ['supra','Toyota','Supra Mk4','A80','Купе','тойота супра мк4 тойота супра мк 4 таёта супра супра mk4 тойота супра mk4 toyota supra a80 supra mkiv jza80 2jz 2джейзет супра а80'],
 ['499p','Ferrari','499P','LMH · №51','Гиперкар','феррари феррари 499п 499 п 499 p ferrari 499p ле ман леман ле ман 24 часа гонки гоночный гиперкар прототип hypercar le mans wec 51']
].map(([id,brand,name,code,type,alias],i)=>({id,brand,name,code,type,alias,slug:brand.toLowerCase(),full:['499p','gt3','nsx','i8','g','s','r34','supra','lp','r8','quattro','sti','aventador'].includes(id)}));
const dossiers={
 gt3:[
  'Ещё одну десятую',
  'В боксах уже гасят свет, а ты всё смотришь на время второго сектора. А если в той затяжной дуге довериться огромному антикрылу GT3 RS и открыть газ чуть раньше? Ладно. Ещё один круг.'
 ],
 nsx:[
  'Перевал после заката',
  'Щёлкни переключателем. Из капота поднимутся две фары, и в их свете покажется первая шпилька. Мотор NSX поёт прямо за спиной. К третьему повороту ты уже знаешь, на какой ноте переключаться.'
 ],
 i8:[
  'Тихий старт',
  'Двери взлетают вверх, и вся парковка достаёт телефоны. А потом i8 почти бесшумно выкатывается на старт. Парень в соседней машине кричит, что ты забыл завести мотор. Секунду спустя он видит только твои задние фонари.'
 ],
 g:[
  'Тяжёлый бас',
  'Сначала по лужам на нижнем ярусе паркинга идёт рябь. Потом из-за колонны выкатывается чёрный G 63. Он встаёт рядом, и боковые трубы AMG выдают такой бас, что твой сабвуфер можно выключить.'
 ],
 s:[
  'Особый пассажир',
  'У отеля тебя ждёт S-Класс. С заднего сиденья самый быстрый гонщик города протягивает тебе ключи. Дверь закрывается, бас из клуба стихает. В тишине салона ты слышишь шёпот. «Догони их».'
 ],
 r8:[
  'Вторая передача',
  'У местных есть традиция. Перед въездом в тоннель опускаешь стёкла, включаешь вторую и даёшь V10 раскрутиться. Эхо ещё гуляет под сводами, когда твоя R8 уже ловит первые лучи рассвета.'
 ],
 quattro:[
  'Удар после паузы',
  'Рёв пяти цилиндров обрывается перед шпилькой. Ты жмёшь на газ. Короткая пауза, свист турбины — и quattro выстреливает из поворота, швыряя гравий всеми четырьмя колёсами. Добро пожаловать в группу B.'
 ],
 lp:[
  'Плакат оживает',
  'В детстве ты знал наизусть каждую грань жёлтого клина над кроватью. Теперь сидишь так низко, что видишь в боковом окне колёса соседей по старту. Подними фары. Пора выяснить, как звучал тот плакат.'
 ],
 aventador:[
  'Сигнал к старту',
  'В гараже спорят, кто сегодня откроет ночной заезд. Ты опускаешь дверь, поднимаешь красную крышку над кнопкой запуска и будишь V12. Когда ворота уходят вверх, все уже выстроились за тобой.'
 ],
 r34:[
  'Четыре красных круга',
  'На эстакаду вы вышли вровень. Свистнули две турбины, и к следующей развязке ты видел лишь четыре красных круга вдалеке. Хочешь реванш? На этот раз ключи от Skyline R34 у тебя.'
 ],
 sti:[
  'По голосу',
  '«Через сто — левый три, за гребнем сразу правый». Лобовое в грязи, дворники едва успевают, а штурман уже диктует следующую связку. Синяя Impreza скользит боком. Жёлтые полосы мелькают между соснами.'
 ],
 supra:[
  'Оставим как есть',
  '«Только диски поменяю», — сказал ты, когда пригнал эту Supra в гараж. Месяц спустя на 2JZ уже стоит турбина побольше, а весь район гадает, за сколько ты проедешь четверть мили. Диски всё ещё родные.'
 ],
 '499p':[
  'Двадцать четвёртый час',
  'На рассвете ты узнавал соперников по рисунку фар. Теперь из-за поворота видны трибуны Ле-Мана. «Пятьдесят первый, последний круг!» Впервые за сутки у инженера дрогнул голос. За гулом трибун ты едва слышишь собственную Ferrari.'
 ]
};
function story(car){
 const [title,copy]=dossiers[car.id];
 return `<div class="story"><p class="story-title">${title}</p><p class="story-copy">${copy}</p></div>`;
}

const featured=['499p','sti','aventador','quattro','r8','lp','supra','r34','s','g','i8','gt3','nsx'].map(id=>cars.find(v=>v.id===id));
let fav=new Set,slide=0,sortAZ=false,cleanup=()=>{},page='';
try{fav=new Set(JSON.parse(localStorage.apexCars||'[]').filter(id=>cars.some(c=>c.id===id)))}catch{}
const main=by('main'),finder=by('finder'),term=by('term');
by('search').innerHTML=ico('find')+'<span>Поиск</span><kbd>/</kbd>';
by('saved').innerHTML=ico('heart')+'<span>Избранное</span>';
by('menu').innerHTML=ico('menu');
by('close').innerHTML=ico('cross');
by('close').onclick=()=>finder.close();
function menu(on){
 document.querySelector('nav').classList.toggle('show',on);
 by('menu').innerHTML=ico(on?'cross':'menu');by('menu').setAttribute('aria-expanded',on)
}
by('menu').onclick=()=>menu(by('menu').getAttribute('aria-expanded')!=='true');
function heart(c){return `<button type="button" class="heart round" data-love="${c.id}" aria-pressed="${fav.has(c.id)}" aria-label="Избранное, ${c.brand} ${c.name}">${ico('heart')}</button>`}
function img(c){return `<img src="pics/${c.id}-car.webp${['r8','lp'].includes(c.id)?'?v=2':''}" alt="${c.brand} ${c.name}">`}
function brandIcon(c){return `<img src="marks/${c.id}.svg" alt="" class="badge ${c.id}">`}
function open3d(c){return `<a class="cta" href="#3d/${c.id}">${ico('cube')}Открыть в 3D</a>`}
function hero(){
 const c=featured[slide];
 by('feature').innerHTML=`<img class="heroimg" fetchpriority="high" src="pics/${c.id}.webp" alt="${c.brand} ${c.name}">
 <div class="wrap heroContent"><div><a class="eyebrow" href="#brand/${c.slug}">${c.brand}</a>
 <h1 class="${(['r34','lp','quattro','sti','aventador'].includes(c.id))?'skyline':''}">${c.id==='i8'?'i8 Coupé':c.id==='sti'?'Impreza':c.name}</h1>
 <div class="meta">${c.id==='sti'?'WRX STI · GC8':c.code} <i></i> ${c.type}</div>
 <div class="btns">${open3d(c)}${heart(c)}</div></div>
 <div class="slides">${featured.map((v,i)=>`<button data-index="${i}" aria-label="Показать ${v.brand} ${v.name}" aria-pressed="${slide===i}"></button>`).join('')}</div>
 </div>`;
 let x,y;
 const f=by('feature');
 f.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};
 f.ontouchend=e=>{let p=e.changedTouches[0];if(Math.abs(p.clientX-x)>60&&Math.abs(p.clientY-y)<50){slide=(slide+(p.clientX<x?1:-1)+featured.length)%featured.length;hero()}}
}
function brands(){
 const list=cars.filter((car,i)=>cars.findIndex(v=>v.slug===car.slug)===i);
 if(sortAZ)list.sort((a,b)=>a.brand.localeCompare(b.brand));
 by('marks').innerHTML=`<div class="title"><h2>Марки</h2><button id="order" aria-pressed="${sortAZ}">${ico('sort')}По алфавиту</button></div>
 <div class="tiles">${list.map(c=>`<a href="#brand/${c.slug}">${brandIcon(c)}<span>${c.brand}</span></a>`).join('')}</div>`;
 by('order').onclick=()=>{sortAZ=!sortAZ;brands();by('order').focus({preventScroll:true})}
}
function kind(c){return c.full?'Детальная':'Стилизованная'}
function cards(cars){
 return `<div class="grid">${cars.map(c=>`<article><a href="#3d/${c.id}">${img(c)}<div class="info"><span>${c.brand}</span><h3>${c.name}</h3><div class="sub">${ico('cube')}${kind(c)}</div></div></a>${heart(c)}</article>`).join('')}</div>`;
}
const crumbs=(label,link='brands',title='Марки')=>`<div class="crumb"><a href="#${link}">${title}</a> <span>/</span> ${label}</div>`;
function mercedesClasses(){
 const models=['s','g'].map(id=>cars.find(v=>v.id===id));
 return `<div class="classes" aria-label="Выбор класса">${models.map(c=>`
  <article>
   <a class="choice" href="#3d/${c.id}">${img(c)}
    <div><h2>${c.id.toUpperCase()}-Класс</h2>
    <div class="meta">${c.id==='s'?c.code:c.name} <i></i> ${c.type}</div></div>
    <span class="cta">${ico('cube')}Открыть в 3D</span>
   ${story(c)}</a>${heart(c)}
  </article>`).join('')}</div>`
}
function route(){
 cleanup();cleanup=()=>{};menu(false);finder.close();
 let [where,key]=location.hash.slice(1).split('/');
 if(where==='3d'&&key==='m3'){key='i8';try{history.replaceState(null,'','#3d/i8')}catch{}}
 let c=cars.find(c=>where==='brand'?c.slug===key:c.id===key);
 page=where||'home';
 if((page==='brand'||page==='3d')&&!c)page='home';
 document.body.classList.toggle('viewing',page==='3d');
 for(let a of document.querySelectorAll('header a'))a.classList.toggle('active',a.hash==='#'+(page==='brand'?'brands':page));
 let title='Автомобили в 3D';
 if(page==='brand'){
  title=c.brand;
  main.innerHTML=`<section class="wrap screen">${crumbs(c.brand)}<h1 class="brandTitle">${brandIcon(c)}${title}</h1>
  ${c.slug==='mercedes-benz'?mercedesClasses():cars.filter(v=>v.slug===c.slug).map(v=>`<article class="wide ${v.id}"><a href="#3d/${v.id}">${img(v)}</a><div class="detail">
  <div class="sub">${ico('cube')}${kind(v)} модель</div><a href="#3d/${v.id}"><h2>${v.name}</h2></a>
  <div class="meta">${v.code} <i></i> ${v.type}</div>
  ${story(v)}
  <div class="btns">${open3d(v)}${heart(v)}</div></div></article>`).join('')}</section>`
 }else if(page==='3d'){
  title=c.brand+' '+c.name;
  cleanup=viewer(c);
 }else if(page==='favorites'){
  title='Избранное';
  const list=cars.filter(c=>fav.has(c.id));
  main.innerHTML=`<section class="wrap screen"><h1>${title}</h1>${list.length?cards(list):`<div class="empty">${ico('heart')}<h2>Здесь пока пусто</h2><p>Нажми на сердечко рядом с моделью, чтобы сохранить её на этом устройстве.</p><a class="cta" href="#all">Выбрать модель</a></div>`}</section>`;
 }else if(page==='all'){
  title='Все модели';main.innerHTML=`<section class="wrap screen"><h1>${title}</h1>${cards(cars)}</section>`
 }else if(page==='brands'){
  title='Марки';main.innerHTML='<section id="marks" class="wrap screen"></section>';brands()
 }else{
  main.innerHTML=`<section id="feature" aria-label="Детальные модели"></section><div class="wrap catalog"><section id="marks"></section><section><div class="title"><h2>Модели в 3D</h2></div>${cards(cars)}</section></div>`;
  hero();brands()
 }
 document.title=title+' — APEX';window.scrollTo(0,0);
}
function results(){
 const clean=s=>s.toLowerCase().replace(/[^a-zа-я0-9]/gi,'');
 const list=cars.filter(c=>clean([c.brand,c.name,c.code,c.alias].join(' ')).includes(clean(term.value))||clean(c.alias).includes(clean(term.value)));
 by('results').innerHTML=list.map(c=>`<a href="#3d/${c.id}">${img(c)}<div>${c.brand} ${c.name}<small>${c.code}</small></div>${ico('cube')}</a>`).join('')||'<p>Совпадений нет. Попробуй другую марку или модель.</p>'
}
by('search').onclick=()=>{menu(false);term.value='';results();finder.showModal();term.focus()};
term.oninput=results;term.onkeydown=e=>{if(e.key==='Enter')finder.querySelector('a')?.click()};
finder.onclick=e=>{if(e.target===finder||e.target.closest('a'))finder.close()};
document.addEventListener('keydown',e=>{if(e.key==='/'&&!document.querySelector('dialog[open]')){e.preventDefault();by('search').click()}if(e.key==='Escape')menu(false)});
document.addEventListener('click',e=>{
 const item=e.target.closest('a,button');
 if(!e.target.closest('#menu'))menu(false);
 if(!item)return;
 if(item.dataset.index!==undefined){slide=+item.dataset.index;hero()}
 if(item.dataset.love){
  let k=item.dataset.love;fav.has(k)?fav.delete(k):fav.add(k);
  try{localStorage.apexCars=JSON.stringify([...fav])}catch{}
  for(let b of document.querySelectorAll(`[data-love="${k}"]`))b.setAttribute('aria-pressed',fav.has(k));
  if(page==='favorites')route()
 }
});
addEventListener('hashchange',route);
route();
