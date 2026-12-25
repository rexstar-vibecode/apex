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
 gt3:{
  title:'Ещё одну десятую',
  facts:['4,0 л · 6 цилиндров','Задний','7 передач · PDK'],
  paragraphs:[
   'У обычного 911 под передней крышкой помещается багаж. У GT3 RS поколения 992 там стоит огромный радиатор, наклонённый почти как на гоночном Porsche 911 RSR. По бокам освободилось место для подвижных аэродинамических элементов. Вот на что здесь променяли место для твоего чемодана.',
   'За задней осью работает атмосферная оппозитная «шестёрка» мощностью 525 л. с. Коробка PDK с двумя сцеплениями щёлкает передачи, и через 3,2 секунды после старта на спидометре уже сотня. Но главная причина выбрать RS ждёт тебя в длинной скоростной дуге.',
   'На 200 км/ч аэродинамика создаёт 409 кг прижимной силы. На прямой можно открыть DRS и уменьшить сопротивление воздуха. А при экстренном торможении на высокой скорости передние и задние элементы встают под крутым углом, помогая осадить машину. Время круга складывается из таких мелочей. Ещё заезд?'
  ]
 },
 nsx:{
  title:'Перевал после заката',
  facts:['3,0 л · V6','Задний','5 передач · МКПП'],
  paragraphs:[
   'Подними фары и взгляни на короткий нос NSX. Трёхлитровый V6 спрятан совсем в другом месте — поперёк кузова, сразу за креслами. В 1990 году Honda выпустила среднемоторный спорткар, в котором даже с низкой посадкой отлично видно, куда уходит дорога за поворотом.',
   'Для кузова и подвески инженеры широко использовали алюминий. По оценке Honda, на одном только кузове удалось сэкономить около 140 кг по сравнению со стальным. Японская NSX с пятиступенчатой механикой весила 1 350 кг. На тесном перевале эту лёгкость чувствуешь при каждой смене направления.',
   'У атмосферного C30A есть любимый диапазон оборотов. На высоких оборотах система VTEC меняет режим работы клапанов, звук за спиной становится резче, а пик мощности в 280 л. с. приходится на 7 300 об/мин. К третьей шпильке ты уже знаешь на слух, когда пора переключаться.'
  ]
 },
 i8:{
  title:'Тихий старт',
  facts:['1,5 л · 3 цилиндра','Полный в режиме Sport','Подключаемый гибрид'],
  paragraphs:[
   'Двери i8 поднимаются вверх, а со старта купе может уехать почти бесшумно. В электрическом режиме эту BMW тянут передние колёса. Нажми на газ сильнее, и за спиной проснётся бензиновый мотор, который крутит задние. Так у i8 появляется полный привод.',
   'У первого серийного купе 2014 года полуторалитровая турботройка выдавала 231 л. с., а электромотор добавлял ещё 131. Вместе они разгоняли машину до 100 км/ч за 4,4 секунды. Передняя ось подхватывает сразу, пока сзади набирает обороты маленький турбомотор.',
   'Теперь присмотрись к широкому порогу под поднятой дверью. Ты видишь часть углепластиковой капсулы салона. Под ней находится алюминиевое шасси, а тяжёлую батарею BMW уложила низко в центральном тоннеле между креслами. Поэтому в поворотах гибрид ощущается таким собранным.'
  ]
 },
 g:{
  title:'Тяжёлый бас',
  facts:['4,0 л · V8 битурбо','Постоянный полный','9 передач · автомат'],
  paragraphs:[
   'Плоское стекло, запаска на задней двери, наружные петли. По силуэту G 63 легко принять за старый армейский внедорожник. А потом из боковых труб раздаётся бас четырёхлитрового V8 с двумя турбинами, и этот чёрный квадрат набирает сотню за 4,5 секунды.',
   'У версии W463A под капотом 585 л. с. и 850 Н·м. В обычных условиях трансмиссия отправляет 60 процентов тяги назад и 40 вперёд. Девятиступенчатый автомат быстро перебирает передачи, но перед тесным поворотом придётся учитывать высоту и массу внедорожника.',
   'Самое интересное начинается там, где кончается асфальт. В раздаточной коробке есть понижающая передача, а на панели — три кнопки блокировки дифференциалов. Когда одно колесо повисает над колеёй, тяга всё ещё может добраться до тех, что цепляются за грунт.'
  ]
 },
 s:{
  title:'Особый пассажир',
  facts:['3,0 л · 6 цилиндров','Полный · 4MATIC','9 передач · автомат'],
  paragraphs:[
   'Попробуй развернуть пятиметровый S-Класс на тесной парковке. На W223 с опциональным подруливанием ты крутишь руль влево, а задние колёса смотрят вправо. На малой скорости они могут отклоняться на целых 10 градусов. В некоторых комплектациях это сокращает диаметр разворота на два метра.',
   'У седана 2023 года было несколько силовых установок. Возьмём S 500 4MATIC. Его трёхлитровая рядная «шестёрка» с турбонаддувом работает в паре со встроенным стартер-генератором. При разгоне он помогает бензиновому мотору, пока девятиступенчатый автомат подбирает передачу.',
   'На скоростной дуге задние колёса уже смотрят в ту же сторону, что и передние. Так длинный седан спокойнее меняет полосу. Пневмоподвеска AIRMATIC подстраивает жёсткость амортизаторов под дорогу. Пассажир сзади продолжает разговор, а ты успеваешь заметить, как быстро исчезли огни отеля в зеркале.'
  ]
 },
 r8:{
  title:'Вторая передача',
  facts:['5,2 л · V10','Полный у quattro','Сухой картер'],
  paragraphs:[
   'У въезда в тоннель опусти стёкла. У атмосферного V10 объёмом 5,2 литра есть свой ритм. Вспышки в цилиндрах чередуются с интервалами в 54 и 90 градусов поворота коленвала. Отсюда тот самый неровный пульс, который к верхней части тахометра сливается в пронзительный вой.',
   'Десять цилиндров разместились между кабиной и задней осью. Благодаря системе смазки с сухим картером основной запас масла хранится в отдельном баке. Это позволило установить мотор ниже и обеспечить подачу масла даже в затяжных поворотах, когда тебя самого крепко вжимает в боковину кресла.',
   'За годы выпуска V10 успел сменить несколько настроек. При дебюте второго поколения в 2015 году обычная R8 V10 развивала 540 л. с., а V10 plus — 610. У обеих за сцепление на выходе из виража отвечал полный привод quattro. А вот за выбор тоннеля отвечаешь ты.'
  ]
 },
 quattro:{
  title:'Удар после паузы',
  facts:['2,1 л · 5 цилиндров','Полный · quattro','Ралли · группа B'],
  paragraphs:[
   'В 1985 году на раллийные трассы вышла Audi, которую можно узнать ещё до того, как она покажется между деревьями. Под коротким капотом Sport quattro S1 E2 работает рядная турбопятёрка. По данным Audi, при массе всего 1 090 кг одна из боевых версий развивала 476 л. с.',
   'Двигатель сильно выступал за переднюю ось. Чтобы разгрузить нос, инженеры перенесли радиаторы и аккумулятор назад. Отсюда и воздухозаборники на задних крыльях. Короткая колёсная база помогала машине быстрее менять направление, а огромные спойлеры прижимали её к дороге на быстрых участках.',
   'Перед шпилькой рокот обрывается. Миг спустя турбина снова выходит на наддув, и из-под всех четырёх колёс летит гравий. В октябре 1985-го Вальтер Рёрль и Кристиан Гайстдёрфер привели такую Audi к победе на ралли Сан-Ремо. В 3D-просмотре включи раскраску №5 и посмотри на неё в боевых цветах.'
  ]
 },
 lp:{
  title:'Плакат оживает',
  facts:['5,2 л · V12','Задний','5 передач · МКПП'],
  paragraphs:[
   'Сначала из жёлтого клина поднимаются фары. Потом вверх уходит дверь, открывая широкий порог и кресло почти у самого асфальта. Перед тобой Countach LP 5000 QV образца 1985 года. Две последние буквы означают Quattrovalvole — четыре клапана на цилиндр.',
   'За спиной водителя таких цилиндров двенадцать. Инженеры увеличили объём двигателя до 5,2 литра, установили новые головки блока и в карбюраторной версии получили 455 л. с. Шесть карбюраторов Weber разместились сверху. Ради них пришлось сделать выступ на крышке двигателя, и без того скромный обзор назад стал ещё хуже.',
   'Вся эта мощность уходит на широченные задние шины через пятиступенчатую механику. Выжимаешь тяжёлое сцепление, проводишь рычаг по прорези металлической кулисы и слышишь сухой щелчок. В детстве у тебя над кроватью висела картинка. Вот чего ей тогда не хватало.'
  ]
 },
 aventador:{
  title:'Сигнал к старту',
  facts:['6,5 л · V12','Полный','7 передач · ISR'],
  paragraphs:[
   'В 2011 году Aventador сменил Murciélago. От предшественника ему досталась традиция поднимать двери вверх, а для разгона Lamborghini разработала новый атмосферный V12. В индексе LP 700-4 зашифрованы продольная установка двигателя за кабиной, 700 л. с. и четыре ведущих колеса.',
   'Под острыми гранями кузова скрыт углепластиковый монокок. В подвеске колёса через толкатели и рычаги передают усилие на пружины и амортизаторы, уложенные внутри кузова. Похожую схему можно увидеть у гоночных одноместных машин.',
   'С места до 100 км/ч купе разгоняется за 2,9 секунды. Самое яркое ощущение приходит при смене передачи. В коробке ISR один шток ещё выводит из зацепления предыдущую ступень, а другой уже начинает включать следующую. В самом резком режиме на смену хватает 50 миллисекунд. Спина запомнит каждую.'
  ]
 },
 r34:{
  title:'Четыре красных круга',
  facts:['2,6 л · 6 цилиндров','Полный · ATTESA E-TS','6 передач · МКПП'],
  paragraphs:[
   'Четыре круглых фонаря вдали — знакомый финал заезда против Skyline GT-R. В 1999 году Nissan выпустил GT-R поколения R34 с рядной «шестёркой» RB26DETT. Каждую тройку цилиндров обслуживает своя турбина. Завод заявлял 280 л. с., а переключать передачи доверил водителю и шестиступенчатой механике Getrag.',
   'Секрет R34 лучше всего раскрывается на выходе из поворота. Обычно основная тяга идёт назад. Когда электроника ATTESA E-TS замечает, что задним шинам не хватает сцепления, муфта перебрасывает часть момента вперёд. Чувствуешь, как нос машины вытягивает тебя из дуги?',
   'А теперь загляни в салон. Там, где у многих машин конца девяностых стояли часы, у Skyline был цветной экран диагональю 5,8 дюйма. На него можно было вывести давление наддува и температуру масла. В GT-R ты получал маленький инженерный пульт прямо с завода.'
  ]
 },
 sti:{
  title:'По голосу',
  facts:['2,0 л · 4 цилиндра','Постоянный полный','5 передач · МКПП'],
  paragraphs:[
   '«Через сто — левый три, за гребнем сразу правый». На такой связке становится понятно, за что любят первую Impreza WRX STI. В январе 1994 года в Японии появился компактный седан GC8 с полным приводом и двухлитровой турбочетвёркой EJ20 мощностью 250 л. с.',
   'У оппозитного мотора цилиндры лежат горизонтально по обе стороны от коленвала. Двигатель получился низким, а прямо над ним Subaru поставила интеркулер. Через ковш на капоте к нему поступает наружный воздух, чтобы остудить воздух, сжатый турбиной, перед подачей в цилиндры.',
   'Синий кузов с жёлтыми полосами напоминает о заводской раллийной команде. На боевых Impreza Subaru трижды подряд выиграла зачёт производителей чемпионата мира по ралли — в 1995, 1996 и 1997 годах. В 3D-просмотре включи раскраску №3. Осталось выбрать, что сегодня под колёсами — мокрый асфальт или гравий.'
  ]
 },
 supra:{
  title:'Оставим как есть',
  facts:['3,0 л · 6 цилиндров','Задний','6 передач · МКПП у RZ'],
  paragraphs:[
   '«Только диски поменяю», — сказал ты, когда пригнал эту Supra в гараж. Но стоило поднять капот, и планы изменились. В 1993 году четвёртая Supra вышла в Японии с двумя вариантами трёхлитровой рядной «шестёрки». У SZ стоял атмосферный 2JZ-GE, а RZ и GZ получили 2JZ-GTE с двумя турбинами.',
   'В заводской системе наддува турбины вступают в дело по очереди. На низких оборотах работает первая, чтобы двигатель быстрее откликался на газ. С ростом оборотов к ней подключается вторая. На выходе из поворота ты уже чувствуешь тягу, а на прямой у мотора словно открывается второе дыхание.',
   'Для RZ Toyota предложила шестиступенчатую механику Getrag. Вся тяга идёт на задние колёса, и на старте заезда на четверть мили многое решает то, как аккуратно ты отпустишь сцепление. Прошёл месяц. На верстаке лежит огромная турбина. Диски всё ещё родные.'
  ]
 },
 '499p':{
  title:'Двадцать четвёртый час',
  facts:['3,0 л · V6 битурбо','Гибридный полный','7-ступенчатая секвентальная'],
  paragraphs:[
   'В 2023 году Ferrari вернулась в высший класс гонок на выносливость с заводским прототипом после полувекового перерыва. Первый же Ле-Ман закончился победой. За рулём красной 499P под номером 51 сменяли друг друга Алессандро Пьер Гвиди, Джеймс Каладо и Антонио Джовинацци.',
   'В 3D-просмотре сними задний кожух. Сразу за кокпитом стоит трёхлитровый V6 с двумя турбинами. Он приводит в движение задние колёса. Переднюю ось крутит электромотор мощностью до 200 кВт. Когда пилот тормозит перед шиканой, машина возвращает часть энергии в батарею, чтобы потом снова потратить её на разгон.',
   'В Ле-Мане быстрый круг приходится повторять сотни раз. Ночью, под дождём, в потоке более медленных машин. В 2023 году после 342 кругов и целых суток борьбы Ferrari №51 опередила ближайшую Toyota всего на 81,793 секунды.'
  ]
 }
};
const reading={
 "gt3": [
  [
   "Porsche",
   "https://newsroom.porsche.com/en/2022/products/porsche-911-gt3-rs-world-premiere-29177.html"
  ],
  [
   "Аэродинамика",
   "https://www.porsche.com/stories/innovation/eight-things-you-need-to-know-about-the-911-gt3/"
  ]
 ],
 "nsx": [
  [
   "Honda",
   "https://global.honda/jp/news/1990/4900913.html"
  ],
  [
   "Характеристики",
   "https://www.honda.co.jp/factbook/auto/NSX/19900913/ns90-036.html"
  ]
 ],
 "i8": [
  [
   "BMW",
   "https://www.press.bmwgroup.com/global/article/detail/T0145324EN/the-bmw-i8?language=en"
  ]
 ],
 "g": [
  [
   "Mercedes-AMG",
   "https://media.mercedes-benz.com/en/article/774b6e06-c667-48b3-b04b-050bdd11cdae"
  ]
 ],
 "s": [
  [
   "Mercedes-Benz",
   "https://media.mbusa.com/news/the-new-mercedes-benz-s-class-2021"
  ],
  [
   "S 500",
   "https://www.caranddriver.com/mercedes-benz/s-class/specs/2023/mercedes-benz_s-class_mercedes-benz-s-class-sedan_2023"
  ]
 ],
 "r8": [
  [
   "Audi Sport · PDF",
   "https://www.audi-mediacenter.com/en/press-releases/homage-to-ten-years-of-the-v10-engine-the-audi-r8-v10-decennium-11338/download#page=3"
  ]
 ],
 "quattro": [
  [
   "Audi",
   "https://www.audi.com/en/images/detail/40-years-40-figures-40-images-fascinating-facts-and-tales-about-audi-s-quattro-technology-95781"
  ],
  [
   "Сан-Ремо",
   "https://www.audi.com/en/images/detail/audi-sport-quattro-s1-e2-131039"
  ]
 ],
 "lp": [
  [
   "Lamborghini",
   "https://www.lamborghini.com/en-en/history/milestones"
  ],
  [
   "История модели",
   "https://www.sportscarmarket.com/kb/lamborghini-countach"
  ]
 ],
 "aventador": [
  [
   "Пресс-кит · PDF",
   "https://www.ausmotive.com/downloads/Lamborghini/Aventador-full-release-Mar2011.pdf#page=3"
  ],
  [
   "Характеристики",
   "https://www.lamborghiniregistry.com/lamborghini-models/aventador-lp-700-4/tech-specs"
  ]
 ],
 "r34": [
  [
   "Каталог Nissan",
   "https://www.nengun.com/oem/nissan/skyline-gt-r-bnr34/skyline-gt-r-midnight-purple-ii-january-1999-brochure"
  ],
  [
   "История GT-R",
   "https://australia.nissannews.com/en-AU/releases/godzillas-last-stand-iconic-nissan-gt-r-roars-into-the-history-books-as-a-record-smashing-performance-car-legend?lang=en-AU"
  ]
 ],
 "sti": [
  [
   "Subaru",
   "https://ucar.subaru.jp/php/catalog/grade.php?cat_id=4502856"
  ],
  [
   "Архив STI",
   "https://www.sti.jp/portfolio/detail/?race=4&round=31&year=8"
  ]
 ],
 "supra": [
  [
   "Toyota",
   "https://global.toyota/en/detail/7868203"
  ],
  [
   "Наддув",
   "https://media.toyota.co.uk/vehicles/supra-archive-1993/"
  ]
 ],
 "499p": [
  [
   "Техника",
   "https://www.fia.com/news/wec-ferrari-499p-hypercar-breaks-cover"
  ],
  [
   "Итоги Ле-Мана",
   "https://www.fia.com/events/world-endurance-championship/season-2023/24-hours-le-mans/race-classification"
  ]
 ]
};
const variants={
 nsx:'Япония · 1990',i8:'Купе · 2014',s:'S 500 4MATIC · 2023',r8:'V10 quattro · 2015',lp:'Карбюраторная версия',
 sti:'Япония · 1994',supra:'RZ · Япония',r34:'Япония · 1999','499p':'Ле-Ман · 2023'
};
function story(car,full=false){
 const {title,paragraphs}=dossiers[car.id];
 const copy=full?paragraphs:paragraphs.slice(0,1);
 return `<div class="story"><p class="story-title">${title}</p>${copy.map(p=>`<p class="story-copy">${p}</p>`).join('')}
 ${full?'':`<button class="more-story" data-profile="${car.id}" aria-haspopup="dialog" aria-controls="dossier" aria-label="Читать полностью — ${car.brand} ${car.name}">Читать полностью <span aria-hidden="true">→</span></button>`}</div>`;
}
const dossier=by('dossier');
dossier.onclick=e=>{if(e.target===dossier)dossier.close()};
function showDossier(car){
 const {id,brand,code,name}=car;
 const labels=['Двигатель','Привод',({quattro:'Класс',i8:'Тип',r8:'Смазка'})[id]||'Коробка'];
 dossier.innerHTML=`<div class="profile">
   <button id="dismiss" class="round" type="button" aria-label="Закрыть досье" autofocus>${ico('cross')}</button>
   <div class="profile-side">
    <div class="profile-photo">${img(car)}<div class="profile-label">APEX <span>/</span> Досье</div></div>
    <div class="profile-data">
     <div class="profile-brand">${brand} · ${code}</div>
     <h2 id="dossier-name">${name}</h2>
     ${variants[id]?`<p class="profile-variant">${variants[id]}</p>`:''}
     <dl>${dossiers[id].facts.map((value,i)=>`<div><dt>${labels[i]}</dt><dd>${value}</dd></div>`).join('')}</dl>
    </div>
   </div>
   <div class="profile-body">${story(car,true)}
    <div class="reading">Источники ${reading[id].map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span></a>`).join('')}</div>
   </div>
  </div>`;
 by('dismiss').onclick=()=>dossier.close();
 dossier.showModal();
 dossier.scrollTop=0;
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
function img(c){return `<img src="pics/${c.id}-car.webp${c.id==='lp'?'?v=lp3':c.id==='r8'?'?v=2':''}" alt="${c.brand} ${c.name}">`}
function brandIcon(c){return `<img src="marks/${c.id}.svg" alt="" class="badge ${c.id}">`}
function open3d(c){return `<a class="cta" href="#3d/${c.id}">${ico('cube')}Открыть в 3D</a>`}
function hero(){
 const c=featured[slide];
 by('feature').innerHTML=`<img class="heroimg" fetchpriority="high" src="pics/${c.id}.webp${c.id==='lp'?'?v=lp3':''}" alt="${c.brand} ${c.name}">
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
 return `<div class="grid">${cars.map(c=>`<article><a href="#3d/${c.id}">${img(c)}<div class="info"><span>${c.brand}</span><h3>${c.name}</h3><div class="sub">${ico('cube')}${kind(c)}</div></div></a>${PrintKit.button(c)}${heart(c)}</article>`).join('')}</div>`;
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
   </a>${story(c)}${PrintKit.button(c)}${heart(c)}
  </article>`).join('')}</div>`
}
function route(){
 PrintKit.close();
 if(dossier.open)dossier.close();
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
  <div class="btns">${open3d(v)}${PrintKit.button(v)}${heart(v)}</div></div></article>`).join('')}</section>`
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
 if(item.dataset.print)PrintKit.open(item.dataset.print);
 if(item.dataset.profile)showDossier(cars.find(c=>c.id===item.dataset.profile));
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
