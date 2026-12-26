(()=>{
'use strict';
function drawPartition({width,height,glass,frame,door,lang}) {
  const W = +width, H = +height;
  if (!(W >= 600 && W <= 20000 && H >= 1000 && H <= 6000)) return '';
  const kk = lang === 'kk', frost = glass === 'frost', blinds = glass === 'blinds', silver = frame === 'silver';
  const left = door === 'left', hasDoor = left || door === 'right';
  const fmt = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
  const name = (kk ? 'Кеңсе қалқасы' : 'Офисная перегородка') + ', ' + fmt(W) + ' × ' + fmt(H) + ' мм, ' +
    (blinds ? (kk ? 'жалюзимен' : 'с жалюзи') : frost ? (kk ? 'күңгірт жолақ' : 'матовая полоса') : (kk ? 'мөлдір әйнек' : 'прозрачное стекло')) +
    ', ' + (hasDoor ? (left ? (kk ? 'есік сол жақта' : 'дверь слева') : (kk ? 'есік оң жақта' : 'дверь справа')) : (kk ? 'есіксіз' : 'без двери'));
  const sc = Math.min(526/W,292/H), w = W*sc, h = H*sc;
  const x = 347-w/2, y = 161-h/2, r = x+w, b = y+h;
  const base = silver ? '#94a3ad' : '#192a38', glint = silver ? '#ebf0f2' : '#4d5a63';
  const ink = silver ? '#5b6c79' : '#0d1e2a', blue = '#2563ce';
  const dw = hasDoor ? (W < 1300 ? W : Math.min(950, W*0.65))*sc : 0;
  const main = w-dw, count = Math.max(0, Math.round((W-dw/sc)/1060));
  const n = main>0.01 ? Math.max(1,count) : 0;
  const bar = Math.max(2.2,Math.min(8,sc*46,h/10));
  const id = 'adp' + (silver?'s':'k');
  const box = (a,c,u,v,color,attr='') => u>0 && v>0 ? '<rect x="'+a+'" y="'+c+'" width="'+u+'" height="'+v+'" fill="'+color+'" '+attr+'/>' : '';
  const line = (a,c,u,v,color,size=1,alpha=1) => '<line x1="'+a+'" y1="'+c+'" x2="'+u+'" y2="'+v+'" stroke="'+color+'" stroke-width="'+size+'" opacity="'+alpha+'"/>';
  let out = '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+name+'" viewBox="0 0 640 390" width="100%" style="height:auto;display:block" preserveAspectRatio="xMidYMid meet"><title>'+name+'</title>';
  out += '<defs><linearGradient id="'+id+'g" x1="0" y1="0" x2="0.9" y2="1"><stop stop-color="#ccdeeb"/><stop offset="0.45" stop-color="#edf6fa"/><stop offset="1" stop-color="#c2d7e3"/></linearGradient><linearGradient id="'+id+'m" x1="0" y1="0" x2="1" y2="0"><stop stop-color="'+ink+'"/><stop offset=".3" stop-color="'+base+'"/><stop offset=".8" stop-color="'+base+'"/><stop offset="1" stop-color="'+glint+'"/></linearGradient><pattern id="'+id+'b" width="8" height="5.5" patternUnits="userSpaceOnUse"><rect width="8" height="4.5" fill="#adbfcb"/><path d="M0 0.7H8" stroke="#f5fafc" stroke-width="1.4"/><path d="M0 4.2H8" stroke="#7993a2" stroke-width=".8"/></pattern></defs>';
  out += line(x-14,b+1,r+14,b+1,'#8da2ae',1.4) + line(x,b+3,r,b+3,'#aabccb',2.3,.38);
  out += box(x,y,w,h,'url(#'+id+'g)');
  const panel = (a,u,isDoor) => {
    if (u<=0) return;
    const lo = a+u*.08, strip = u*.14;
    out += '<path d="M'+lo+' '+b+' l'+(u*.53)+' '+(-h)+' h'+strip+' l'+(-u*.53)+' '+h+' Z" fill="#fff" opacity=".37"/>';
    out += '<path d="M'+(lo+strip*1.45)+' '+b+' l'+(u*.53)+' '+(-h)+' h'+(strip*.29)+' l'+(-u*.53)+' '+h+' Z" fill="#fff" opacity=".4"/>';
    if (blinds) {
      out += box(a,y,u,h,'url(#'+id+'b)');
      for (const p of [.18,.82]) out += line(a+u*p,y,a+u*p,b,'#6b8193',.9,.66);
    }
    if (frost) {
      const center = b-Math.min(1420*sc,h*.6), band = Math.min(630*sc,h*.43);
      out += box(a,center-band/2,u,band,'#fff','opacity=".92"');
      for (const sign of [-1,1]) for (const p of [.56,.63]) out += box(a,center+sign*band*p-band*.014,u,band*.028,'#fff');
    }
    if (isDoor) {
      const top = H>2350 ? b-2100*sc : y+bar/2;
      const f = Math.min(bar*.85,u*.12,(b-top)*.12), inset = bar*.55+f/2;
      if (H>2350) out += box(a,top-bar/2,u,bar,base);
      out += box(a+inset,top+inset,u-2*inset,b-top-inset-f/2,'none','stroke="'+base+'" stroke-width="'+f+'"');
      const hx = left ? a+u-inset-f*.6 : a+inset+f*.6;
      const hy = b-Math.min(1020*sc,(b-top)*.5), hl = (left?-1:1)*Math.min(u*.29,Math.max(6,sc*145));
      const hinge = left ? a+inset : a+u-inset;
      for (const t of [.18,.8]) out += box(hinge-f*.7,top+(b-top)*t-f,f*1.4,f*2,ink);
      out += box(hx-f*.52,hy-1.3*f,1.04*f,3.1*f,ink,'rx=".8"');
      out += line(hx,hy,hx+hl,hy,ink,Math.max(1.8,f*.73)) + line(hx,hy-f*.25,hx+hl,hy-f*.25,'#e5f1fc',1);
    }
  };
  const start = x+(left?dw:0);
  for(let i=0;i<n;i++) panel(start+i*main/n,main/n,false);
  if(hasDoor) panel(left?x:r-dw,dw,true);
  if (H>3750 && n) out += box(start,b-2100*sc-bar/2,main,bar,base);
  const rail = a => box(a,y,bar,h,'url(#'+id+'m)');
  for(let i=1;i<n;i++) out += rail(start+i*main/n-bar/2);
  if(hasDoor && n) out += rail((left?start:r-dw)-bar/2);
  out += box(x,y,w,bar,base) + box(x,b-bar,w,bar,base) + rail(x) + rail(r-bar);
  out += line(x,y+.8,r,y+.8,glint,.9) + line(x,b-bar+.6,r,b-bar+.6,glint,.9);
  const dx = x-32, dy = b+28;
  for(const xx of [x,r]) out += line(xx,b+6,xx,dy+10,blue,1.25,.64)+line(xx-5,dy+5,xx+5,dy-5,blue,2.3);
  for(const yy of [y,b]) out += line(x-6,yy,dx-10,yy,blue,1.25,.64)+line(dx-5,yy+5,dx+5,yy-5,blue,2.3);
  out += line(x-6,dy,r+6,dy,blue,1.5)+line(dx,y-6,dx,b+6,blue,1.5);
  out += '<g font-family="Arial,sans-serif" font-size="24" font-weight="500" fill="'+blue+'" text-anchor="middle"><text x="347" y="'+(dy+34)+'">'+fmt(W)+' мм</text><text transform="translate('+(dx-14)+' 161) rotate(-90)">'+fmt(H)+' мм</text></g>';
  return out+'</svg>';
}

'use strict';
const $=s=>document.getElementById(s), pane=$('pane'), device=$('device'), modal=$('modal');
const symbols={
 layers:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
 phone:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 19h2"/>',
 computer:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 18v3m-5 0h10"/>',
 expand:'<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>',
 shrink:'<path d="M3 9h6V3m12 6h-6V3M3 15h6v6m6 0v-6h6"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.8"/>',
 wa:'<path d="M3.6 16.75A9.8 9.8 0 1 1 7.3 20.6L2 22z"/><path fill="currentColor" stroke="none" d="M8.3 6.7c-.4 0-1.7 1-1.7 2.5 0 2.8 4.3 7.9 8.6 8 1.4 0 2.4-1.2 2.5-2.1.1-.5 0-.7-.3-.9l-2.6-1.3c-.4-.2-.6-.2-.9.2l-1.1 1.3a9.4 9.4 0 0 1-3.8-3.5l1.1-1.3c.2-.2.2-.5.1-.7L9 6.8c-.1-.2-.4-.1-.7-.1Z"/>',
 call:'<path d="M6.4 3H4.3C3.2 3 2.5 4 2.6 5c.8 8.7 7.7 15.6 16.4 16.4 1 .1 2-.6 2-1.7v-2.3c0-.8-.4-1.4-1.2-1.7l-3.8-1.3c-.7-.2-1.4-.1-1.9.5l-1.2 1.4a15.6 15.6 0 0 1-5.2-5.2l1.4-1.2c.6-.5.7-1.2.5-2L8.2 4.2C8 3.4 7.4 3 6.4 3z"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8v3H8zM8 13h.2m3.8 0h.2m3.8 0v5m-8 0h.2m3.8 0h.2"/>',
 menu:'<path d="M2 6h20M2 12h20M2 18h20"/>', close:'<path d="m5 5 14 14M19 5 5 19"/>',
 prev:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',down:'<path d="m6 9 6 6 6-6"/>',
 zoom:'<circle cx="10" cy="10" r="7"/><path d="m16 16 5 5M7 10h6m-3-3v6"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h.5"/>'
};
const ic=n=>n?`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[n]}</svg>`:'';
document.querySelectorAll('[data-ic]').forEach(e=>e.innerHTML=ic(e.dataset.ic));
let lang=document.documentElement.lang,slide=0,filter='all',more=false,view='',active=0,project=0,previousFocus,toastTimer,selectedVariant=0;
const L=(ru,kk)=>lang==='kk'?kk:ru, label=p=>L(...p), number=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}),num=n=>number.format(n);
const textEscape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const btn=(action,txt,cls='',icon='',attrs='')=>`<button type="button" data-action="${action}" class="${cls}" ${attrs}>${ic(icon)}${txt}</button>`;
const iBtn=(action,icon,txt,cls='round')=>btn(action,'',cls,icon,`aria-label="${txt}" title="${txt}"`);
const photo=(n,alt,loading='lazy')=>`<img src="${asset(n)}" alt="${textEscape(alt)}" loading="${loading}" draggable="false">`;
function asset(n){return /^(portfolio-|slide[A-Z]|business-office-|office\.webp$)/.test(n)?'home/'+n:'img/'+(/^(pvc-windows-interior|pvc-door-transom-front)/.test(n)?'pvc-installations/':'')+n}
const files={
 upperGlass:"photo13.jpg",work_upperGlass:"photo13.jpg",
 atriumGlass:"photo14.jpg",work_atriumGlass:"photo14.jpg",

 deskGlass:"reception-asbis.jpg",work_deskGlass:"reception-asbis.jpg",
 patioGlass:"work-40-1.jpg",work_patioGlass:"work-40-1.jpg",
 storeGlass:"work-29-1.jpg",work_storeGlass:"work-29-1.jpg",
 panorama:"install-panorama.webp",work_panorama:"install-panorama.webp",
 facadeLift:"install-facade-lift.webp",work_facadeLift:"install-facade-lift.webp",
 officeLanding:"install-office-landing.webp",work_officeLanding:"install-office-landing.webp",
 officeFrame:"install-office-frame.webp",work_officeFrame:"install-office-frame.webp",
 showerRail:"install-shower-rail.webp",work_showerRail:"install-shower-rail.webp",
 room:"work-19-2.jpg",room2:"work-19-1.jpg", privacy:"work-23-1.jpg",blinds:"photo4.jpg",frost:"photo6.jpg", black:"corner-glass-partition.webp",black2:"corner-partition-front.webp",fold:"work-15-1.jpg",opened:"work-15-3.jpg",doors:"work-20-1.jpg",entrance:"glazed-entrance-dec26.webp",house:"photo5.jpg",sliding:"work-22-1.jpg",window:"pvc-windows-interior.jpg",pvc:"pvc-door-transom-front.jpg",mirror:"work-41-1.jpg",led:"work-43-1.jpg",shower:"work-31-1.jpg",shower2:"work-31-2.jpg",wall:"work-40-1.jpg",door:"photo9.jpg",al:"work-17-1.jpg",profile:"office-partition-samples.webp",frosted:"office-corner-frosted.webp",kitchen:"sliding-partition-closed.jpg",kitchen2:"sliding-partition-open.jpg",hero:"office.webp",
 slideHome:"slideHome.webp",slideFacade:"slideFacade.webp",businessOffice:"business-office-19.webp",
 work_privacy:"portfolio-privacy.webp",
 work_entrance:"portfolio-entrance.webp",
 work_sliding:"portfolio-sliding.webp",
 work_shower:"portfolio-shower.webp",
 work_fold:"portfolio-fold.webp",
 work_blinds:"portfolio-blinds.webp",
 work_led:"portfolio-led.webp",
 work_window:"portfolio-window.webp",
 work_black:"portfolio-black.webp",
 work_mirror:"portfolio-mirror.webp",
 work_door:"portfolio-door.webp"
};
const img=(key,alt,loading)=>photo(files[key],alt,loading), isConcept=key=>['hero','slideHome','slideFacade','frosted','kitchen','kitchen2','profile'].includes(key);
// Only the portfolio uses retouched copies. Product pages and enquiry links use the original assets.
const workPhoto=(key,alt,loading)=>img(key==='room'?'businessOffice':'work_'+key,alt,loading);
const sourceURL=k=>['hero','slideHome','slideFacade'].includes(k)?'':'https://ainekdesign.kz/img/'+(['window','pvc'].includes(k)?'pvc-installations/':'')+files[k==='businessOffice'?'room':k];
const destinations=['office-partitions','interior-partitions','warm-entrance-doors','glass-partitions','pvc-windows-doors','facades','garmoshka','shower-screens','mirrors','aluminium-windows-doors','demontazh','aluminium-partitions'];
function service(i,variant=0){
 const [slug,hash]=destinations[i].split('#');
 const page=slug==='pvc-windows-doors' && variant===1?'pvc-doors':slug;
 const option=slug==='aluminium-partitions'?[4,2,3][variant]:slug==='glass-partitions'?2:variant;
 const query=['facades','aluminium-windows-doors','aluminium-partitions','glass-partitions'].includes(slug)?'?variant='+option:'';
 return page+L('-ru','')+'.html'+query+(hash?'#'+hash:'')
}
const product=(name,desc,cover,variants)=>({name,desc,cover,variants});
const products=[
 product(['Офисные перегородки','Кеңсе қалқалары'],['Для кабинетов и переговорных. Выберите прозрачное стекло, матовую полосу или жалюзи.','Кабинеттер мен келіссөз бөлмелеріне арналған. Мөлдір әйнекті, күңгірт жолақты немесе жалюзиді таңдаңыз.'],'frosted',[[ 'Прозрачное стекло','Мөлдір әйнек','room'],['Матовая полоса','Күңгірт жолақ','frost'],['С жалюзи','Жалюзимен','blinds']]),
 product(['Межкомнатные перегородки','Бөлмеаралық қалқалар'],['Для кухни, спальни и гардеробной. Посмотрите, как открывается раздвижная перегородка.','Асүйге, жатын бөлмеге және киім бөлмесіне арналған. Жылжымалы қалқаның қалай ашылатынын көріңіз.'],'kitchen',[['Закрыто','Жабық','kitchen'],['Открыто','Ашық','kitchen2'],['Пример в квартире','Пәтердегі үлгі','sliding']]),
 product(['Тёплые входные двери','Жылы кіреберіс есіктер'],['Алюминиевые двери с терморазрывом для частного дома, магазина или офиса.','Жеке үйге, дүкенге және кеңсеге арналған термоүзілісі бар алюминий есіктер.'],'entrance',[['Для магазина','Дүкенге','entrance'],['Для дома','Үйге','doors']]),
 product(['Цельностеклянные перегородки','Тұтас әйнек қалқалар'],['Прозрачные и матовые решения для зонирования без массивных стоек.','Кеңістікті ірі тіреулерсіз бөлетін мөлдір және күңгірт әйнек қалқалар.'],'privacy',[['С матированием','Күңгірт әйнек','privacy']]),
 product(['Окна и двери из ПВХ','ПВХ терезелер мен есіктер'],['Окна, балконные блоки и двери по размерам проёма.','Ойықтың өлшеміне сай терезелер, балкон блоктары мен есіктер.'],'window',[['Окна','Терезелер','window'],['Двери','Есіктер','pvc']]),
 product(['Фасады и витражи','Қасбеттер мен витраждар'],['Остекление входных групп, коммерческих помещений и террас.','Кіреберістерді, коммерциялық нысандарды және террасаларды әйнектеу.'],'room',[['Витражная стена','Витраж қабырға','room'],['Входная группа','Кіреберіс','entrance']]),
 product(['Складные системы','Жиналмалы жүйелер'],['Створки складываются у края проёма и освобождают проход на террасу.','Жармалар ойықтың шетіне жиналып, террасаға өтетін жолды ашады.'],'fold',[['Закрыто','Жабық','fold'],['Открыто','Ашық','opened']]),
 product(['Душевые перегородки','Душ қалқалары'],['Стеклянные ограждения и двери по размерам ванной комнаты.','Жуынатын бөлме өлшеміне сай әйнек қоршаулар мен есіктер.'],'shower',[['Угловая кабина','Бұрыштық кабина','shower'],['Дверь','Есік','shower2']]),
 product(['Зеркала и зеркальные панно','Айналар мен айна панельдері'],['Настенные зеркала, панно и варианты со встроенной подсветкой.','Қабырға айналары, айна панельдері және кіріктірілген жарығы бар айналар.'],'led',[['Панно','Панель','mirror'],['С подсветкой','Жарықпен','led']]),
 product(['Алюминиевые окна и двери','Алюминий терезелер мен есіктер'],['Окна для дома и остеклённые двери для общественных помещений.','Үйге арналған терезелер мен қоғамдық орындарға арналған әйнекті есіктер.'],'door',[['Окна','Терезелер','al'],['Двери','Есіктер','door']]),
 product(['Демонтаж стекла и алюминия','Әйнек пен алюминийді бөлшектеу'],['Уточним условия доступа, объём работ и необходимость сохранить материалы.','Жұмыс көлемін, нысанға кіру шарттарын және материалдарды сақтау қажеттігін нақтылаймыз.'],'wall',[['Обсудить объект','Нысанды талқылау','wall']]),
 product(['Алюминиевые перегородки','Алюминий қалқалар'],['Перегородки на алюминиевом каркасе для кабинетов и переговорных.','Кабинеттер мен келіссөз бөлмелеріне арналған алюминий қаңқалы қалқалар.'],'frost',[['Матовая полоса','Күңгірт жолақ','frost'],['С жалюзи','Жалюзиі бар','blinds'],['Угловой кабинет','Бұрыштық кабинет','black']])
];
const works=[
 ['office',0,'room','Остекление второго уровня офиса','Кеңсенің екінші қабатын әйнектеу','Витражная стена вдоль антресоли.','Антресоль бойындағы витраж қабырға.'],
 ['office',0,'privacy','Перегородка с матовым стеклом','Күңгірт әйнекті қалқа','Матовая полоса на уровне глаз.','Көз деңгейіндегі күңгірт жолақ.'],
 ['doors',2,'entrance','Витраж с входной группой','Витражды кіреберіс','Тёмный алюминиевый профиль и стекло.','Күңгірт түсті алюминий профиль мен әйнек.'],
 ['home',1,'sliding','Раздвижная перегородка','Жылжымалы қалқа','Межкомнатное остекление в квартире.','Пәтердегі бөлмеаралық әйнек қалқа.'],
 ['home',7,'shower','Угловая душевая','Бұрыштық душ кабинасы','Прозрачное ограждение с дверью.','Есігі бар мөлдір қоршау.'],
 ["doors",6,"panorama","Панорамное остекление террасы","Террасаны панорамалық әйнектеу","Монтаж складных дверей и остекления под скатами крыши.","Жиналмалы есіктерді орнату және шатыр астын әйнектеу."],
 ["office",0,"officeLanding","Остекление у лестницы","Баспалдақ маңын әйнектеу","Угловая офисная перегородка с распашной дверью.","Айқара ашылатын есігі бар бұрыштық кеңсе қалқасы."],
 ["office",0,"officeFrame","Монтаж каркаса перегородки","Қалқа қаңқасын орнату","Проверка положения стоек лазерным уровнем.","Тіректердің орналасуын лазерлік деңгейөлшегішпен тексеру."],
 ["doors",5,"facadeLift","Монтаж фасадного витража","Қасбет витражын орнату","Работа с автовышки на фасаде здания.","Ғимарат қасбетіндегі жұмыс автокөтергішпен орындалды."],
 ["home",7,"showerRail","Монтаж душевого ограждения","Душ қоршауын орнату","Установка верхней направляющей стеклянной двери.","Әйнек есіктің жоғарғы бағыттауышын бекіту."],
 ["office",0,"upperGlass","Остекление антресоли","Антресольді әйнектеу","Прозрачные перегородки в чёрном профиле.","Қара профильдегі мөлдір қалқалар."],
 ["office",0,"atriumGlass","Перегородки вокруг атриума","Атриум айналасындағы қалқалар","Вид из холла на остекление второго этажа.","Екінші қабаттың әйнек қалқалары залдан осылай көрінеді."],
 ["office",0,"blinds","Офисная перегородка с жалюзи","Жалюзиі бар кеңсе қалқасы","Горизонтальные жалюзи и прозрачные верхние секции.","Көлденең жалюзи мен мөлдір жоғарғы бөліктер."],
 ["office",0,"deskGlass","Зона ресепшена ASBIS","ASBIS қабылдау аймағы","Светлые панели с логотипом за стойкой.","Қабылдау үстелінің артындағы логотипі бар ашық түсті панельдер."],
 ["doors",6,"patioGlass","Остекление веранды","Веранданы әйнектеу","Монтаж стеклянных секций в тёмном профиле.","Қара түсті профильге әйнек орнату."],
 ["doors",5,"storeGlass","Витрина торгового павильона","Сауда павильонының витринасы","Монтаж витрины со стеклянной входной дверью.","Кіреберісінде әйнек есігі бар витринаны орнату."],
 ['doors',6,'fold','Складная система на террасе','Террасадағы жиналмалы жүйе','Створки собираются у края проёма.','Жармалар ойықтың шетіне жиналады.'],
 ['home',8,'led','Зеркало с подсветкой','Жарығы бар айна','Встроенная подсветка по краям.','Шеттеріне жарық орнатылған.'],
 ['doors',4,'window','Окна из ПВХ','ПВХ терезелер','Остекление жилой комнаты.','Тұрғын бөлмені әйнектеу.'],
 ['office',0,'black','Угловая перегородка','Бұрыштық қалқа','Тёмный профиль и стеклянная дверь.','Қара профиль мен әйнек есік.'],
 ['home',8,'mirror','Зеркальная стена','Айна қабырға','Панели от пола до потолка.','Еденнен төбеге дейінгі айна панельдері.'],
 ['doors',9,'door','Стеклянная дверь в офисе','Кеңседегі әйнек есік','Чёрный профиль и прозрачное стекло.','Қара профиль мен мөлдір әйнек.']
];
const banners=[
 ['hero','Стеклянные<br>перегородки','Әйнек<br>қалқалар','Разделим пространство в офисе или дома. Изготовим и установим по вашим размерам.','Кеңсе мен үйдің кеңістігін бөлеміз. Өлшеміңізге сай жасап, орнатамыз.',0],
 ['slideHome','Раздвижные<br>перегородки','Жылжымалы<br>қалқалар','Отделите кухню от гостиной, сохранив естественный свет и свободный проход.','Табиғи жарық пен кең өткелді сақтай отырып, асүйді қонақ бөлмеден бөліңіз.',1],
 ['slideFacade','Фасады<br>и витражи','Қасбеттер мен<br>витраждар','Остекление офисов, магазинов и входных групп в алюминиевом профиле.','Кеңселерді, дүкендерді және кіреберістерді алюминий профильмен әйнектейміз.',5]
];
const headings=()=>({catalog:L("Каталог","Каталог"),works:L("Наши работы","Жұмыстарымыз"),business:L("Для бизнеса","Бизнеске"),contact:L("Контакты","Байланыс")});
const price=()=>L('от 45 000 ₸/м²','45 000 ₸/м² бастап');
const nav=()=>Object.entries(headings()).map(([k,v])=>btn('go:'+k,v)).join('');
const titleLogo=()=>btn('go:top','<strong>AINEK</strong>DESIGN','brand','', 'aria-label="AINEK DESIGN"');
const request=()=>L('Рассчитать стоимость','Бағасын есептеу');
const similar=()=>L('Хочу похожее','Осындай керек');
const vlabel=()=>L('Визуализация','Визуализация');
const concept=k=>isConcept(k)?`<span class="note">${vlabel()}</span>`:'';
const langButton=l=>'<a lang="'+l+'" href="'+(l==='kk'?'kz.html':'/')+'" aria-current="'+(l===lang?'page':'false')+'">'+(l==='kk'?'ҚАЗ':'РУС')+'</a>';
const tel=()=>btn('call','+7 700 720 20 31','direct','call');
const config={width:4000,height:2800,glass:'clear',door:'right',frame:'black'};
const allServices=()=>L('Все услуги','Барлық қызметтер');
const showWa=(code,txt='WhatsApp')=>btn(code,txt,'btn wa','wa');
function heroMarkup(){
 let [key,ru,kk,blurb,blurbK,id]=banners[slide];
 return `<div class="heroImg${key==="hero"?"":" "+key}">${img(key,L(ru,kk).replace('<br>',' '),'eager')}</div><div class="wrap heroText">
 <div class="eyebrow">${ic('pin')}${L("Алматы и Алматинская область","Алматы және Алматы облысы")}</div>
 <h1>${L(ru,kk)}</h1><p>${L(blurb,blurbK)}</p>
 <div class="ctas">${btn(id===0?'calc':'detail:'+id,request(),'btn','calc')}${btn('go:works',L('Смотреть работы','Жұмыстарды көру'),'btn ghost')}</div>
 </div>
 <div class="wrap slidebar"><div class="bars">${banners.map((s,i)=>btn('slide:'+i,'','','',`aria-current="${i===slide}" aria-label="${L(s[1],s[2]).replace('<br>',' ')}"`)).join('')}</div>
 <div class="slideControls"><span class="barname">${isConcept(key)?vlabel():L('Объект AINEK','AINEK нысаны')}</span>${iBtn('prev','prev',L('Предыдущий слайд','Алдыңғы слайд'))}${iBtn('next','next',L('Следующий слайд','Келесі слайд'))}</div></div>`;
}
function workGrid(){
 const list=works.map((w,i)=>[w,i]).filter(([w])=>filter==='all'||w[0]===filter);
 return `<div class="grid3">${list.slice(0,more?undefined:6).map(([[cat,id,key,ru,kk,d,dK],i])=>`<article class="work"><button class="pic" data-work="${key}" data-action="case:${i}" aria-label="${L(ru,kk)}">${workPhoto(key,L(ru,kk))}<span class="round">${ic('zoom')}</span></button><h3>${L(ru,kk)}</h3><p>${L(d,dK)}</p>${btn('like:'+i,similar(),'link','wa')}</article>`).join('')}</div>
 ${list.length>6?`<div class="casefoot">${btn('more',more?L('Свернуть','Жию'):L('Показать все работы','Барлық жұмысты көру'),'btn linebtn')}</div>`:''}`;
}
function jump(id){
 if(view)shut();
 const target=$(id),head=document.querySelector('.head').offsetHeight;
 const y=id==='top'?0:pane.scrollTop+target.getBoundingClientRect().top/(device.getBoundingClientRect().width/device.offsetWidth)-pane.getBoundingClientRect().top/(device.getBoundingClientRect().width/device.offsetWidth)-head;
 pane.scrollTo({top:y,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
}
function panel(kind,title,body,size=''){
 if(!view)previousFocus=document.activeElement;
 view=kind;pane.inert=true;$('dock').inert=true;$('overlay').hidden=false;
 modal.className=size;
 modal.innerHTML=`<div class="mhead"><h2 id="dialogTitle">${title}</h2>${iBtn('close','close',L('Закрыть','Жабу'),'round soft')}</div><div class="mbody">${body}</div>`;
 modal.scrollTop=0;modal.querySelector('.mhead button').focus({preventScroll:true});
}
function shut(){view='';$('overlay').hidden=true;pane.inert=false;$('dock').inert=false;modal.innerHTML='';previousFocus?.focus?.({preventScroll:true})}
function notify(s){clearTimeout(toastTimer);$('toast').textContent=s;$('toast').hidden=false;toastTimer=setTimeout(()=>$('toast').hidden=true,2400)}
function all(){
 const cabinet=document.querySelector('.allServices a[href^="glass-cabinet-doors"]');
 const cabinetTile=cabinet?'<a href="'+cabinet.getAttribute('href')+'">'+photo('showroom/glass-fronts.webp','')+textEscape(cabinet.textContent)+'</a>':'';
 const extraTiles=Array.from(document.querySelectorAll('.ad-links a')).filter(a=>!destinations.some(slug=>a.getAttribute('href').split('.')[0].replace(/-ru$/,'')===slug)).map(a=>'<a href="'+a.getAttribute('href')+'">'+textEscape(a.textContent)+'</a>').join('');
 panel('all',allServices(),`<div class="tilelist">${products.map((p,i)=>btn('detail:'+i,img(p.cover,'')+label(p.name))).join('')}${cabinetTile}</div><div class="ad-related">${extraTiles}</div>`,'tall')
}
function menu(){
 panel('menu',L('Меню','Мәзір'),`<div class="menuList">${Object.entries(headings()).map(([k,v])=>btn('go:'+k,v+ic('next'))).join('')}${btn('all',allServices()+ic('grid'))}${btn('calc',request()+ic('calc'))}</div><div class="ctas">${tel()}${showWa('general')}</div>`)
}
function call(){
 panel('call',L('Связаться с нами','Бізбен байланысу'),`<div class="contacts"><div><strong>AINEK DESIGN</strong><p class="muted mt">${L('Алматы и Алматинская область','Алматы және Алматы облысы')}</p></div>
 <a class="direct" href="tel:+77007202031">${ic('call')}+7 700 720 20 31</a><a class="direct" href="tel:+77077202031">${ic('call')}+7 707 720 20 31</a>
 <p>${L('Алматы, ул. Чайковского, 9. Договоритесь о встрече заранее.','Алматы, Чайковский көшесі, 9. Кездесу уақытын алдын ала келісіңіз.')}</p>${showWa('general',L('Написать в WhatsApp','WhatsApp арқылы жазу'))}${document.querySelector('#contact .ad-callback')?.outerHTML||''}</div>`)
}
// Share the existing quote form's options with the catalogue and calculator.
const glassKeys=['clear','frost','blinds'];
const quoteProducts={0:'office',1:'interior',2:'entrance',3:'glass',4:'pvc',6:'folding',9:'windows',10:'dismantle',11:'aluminium'};
function formVariant(i){
 const field=document.querySelector('.catalog-form input[name="variant-'+quoteProducts[i]+'"]:checked');
 return field ? Number(field.value) : (i===0 ? glassKeys.indexOf(config.glass) : 0);
}
function syncChoice(i,choice){
 const product=quoteProducts[i],select=document.querySelector('.catalog-form select[name="product"]');
 if(!product || !select)return;
 // Closed and open are views of the same sliding system.
 const option=i===1?0:choice;
 const field=document.querySelector('.catalog-form input[name="variant-'+product+'"][value="'+option+'"]');
 if(select.value!==product || (field && !field.checked)){
  select.value=product;
  if(field)field.checked=true;
  select.dispatchEvent(new Event('change',{bubbles:true}));
 }
 const link=modal.querySelector('.service-page');
 if(link && field)link.href=service(i)+'?product='+product+'&variant='+option;
}
function detail(i){
 active=i;const p=products[i];
 const last=window.AinekSelection?.get('detail.'+destinations[i]);
 selectedVariant=(i===0 || i===2)?formVariant(i):
   (Number.isInteger(last) && p.variants[last]?last:0);
 panel('detail',label(p.name),`<div class="mgrid"><div><div id="previewPic" class="photo"></div><div class="line small muted" id="previewCap"></div></div><div>
 <p>${label(p.desc)}</p><a class="link mt service-page" href="${service(i)}">${L("Страница услуги","Қызмет беті")} →</a><div class="option"><strong>${L('Вариант','Нұсқа')}</strong><div class="tabs">${p.variants.map(([r,k],j)=>btn('variant:'+j,L(r,k))).join('')}</div></div>
 ${i===0?`<div class="total">${price()}</div><p class="small muted mt">${L('Стартовая цена. Комплектацию, двери, доставку и монтаж уточним по проекту.','Бастапқы баға. Жинақтаманы, есіктерді, жеткізу мен орнатуды жоба бойынша нақтылаймыз.')}</p>`:`<p class="mt small muted">${L('Стоимость рассчитаем по размерам или фото.','Бағаны өлшемдер немесе фото бойынша есептейміз.')}</p>`}
 <div class="ctas">${btn(i===0?'calc':'measure',i===0?L('Составить эскиз','Эскиз жасау'):L('Ввести размеры','Өлшемді енгізу'),'btn','calc')}${showWa('variantWa',L('Есть план или фото','Жоспар немесе фото бар'))}</div></div></div>`,'wide');
 updateVariant()
}
function updateVariant(){
 const p=products[active],v=p.variants[selectedVariant],key=v[2];
 $('previewPic').innerHTML=img(key,label(v),'eager')+concept(key);
 $('previewCap').textContent=label(v)+' · '+label(p.name);
 modal.querySelectorAll('.tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===selectedVariant)));
 if(active===0)config.glass=glassKeys[selectedVariant];
 if(active!==0 && active!==2)window.AinekSelection?.set('detail.'+destinations[active],selectedVariant);
 const link=modal.querySelector('.service-page');
 if(link)link.href=service(active,selectedVariant);
 syncChoice(active,selectedVariant);
}
function showCase(i){
 project=i;const w=works[project];
 panel('work',L(w[3],w[4]),`<div class="lightbox" id="gallery">${workPhoto(w[2],L(w[3],w[4]),'eager')}${iBtn('casePrev','prev',L('Предыдущее фото','Алдыңғы фото'),'round prev')}${iBtn('caseNext','next',L('Следующее фото','Келесі фото'),'round next')}</div>
 <div class="lightfoot"><div><p>${L(w[5],w[6])}</p><p class="small muted mt">${L('Фото объекта AINEK DESIGN','AINEK DESIGN нысанының фотосы')}</p></div>${showWa('like:'+i,similar())}</div>`,'tall')
}
function moveCase(dir){let j=project;do{j=(j+works.length+dir)%works.length}while(filter!=='all'&&works[j][0]!==filter);showCase(j)}
const variants={
 glass:[['clear','Прозрачное','Мөлдір'],['frost','Матовая полоса','Күңгірт жолақ'],['blinds','С жалюзи','Жалюзимен']],
 frame:[['black','Чёрный','Қара'],['silver','Серебристый','Күміс түсті']],
 door:[['none','Без двери','Есіксіз'],['left','Слева','Сол жақта'],['right','Справа','Оң жақта']]
};
const sketch=window.AinekSelection?.get('sketch');
const validSize=(w,h)=>Number.isInteger(w)&&w>=600&&w<=20000&&Number.isInteger(h)&&h>=1000&&h<=6000;
if(sketch){
 for(const key of ['frame','door']){
  if(variants[key].some(([v])=>v===sketch[key]))config[key]=sketch[key];
 }
 if(validSize(sketch.width,sketch.height))Object.assign(config,{width:sketch.width,height:sketch.height});
}
const choice=k=>label(variants[k].find(v=>v[0]===config[k]).slice(1));
const choose=(k,name)=>`<div class="option"><strong>${name}</strong><div class="tabs" role="group" aria-label="${name}">${variants[k].map(([v,r,l])=>btn('cfg:'+k+':'+v,L(r,l),'','',`aria-pressed="${config[k]===v}"`)).join('')}</div></div>`;
const dims=(sample=true)=>`<div class="dimensions"><label class="field">${L('Ширина, мм','Ені, мм')}<input id="width" value="${sample?config.width:''}" placeholder="4000" inputmode="numeric" autocomplete="off" maxlength="6"></label><label class="field">${L('Высота, мм','Биіктігі, мм')}<input id="height" value="${sample?config.height:''}" placeholder="2800" inputmode="numeric" autocomplete="off" maxlength="6"></label></div>`;
function calc(){
 active=0;
 config.glass=glassKeys[formVariant(0)]||'clear';
 syncChoice(0,glassKeys.indexOf(config.glass));
 panel('calc',L('Расчёт офисной перегородки','Кеңсе қалқасын есептеу'),`<div class="mgrid"><div>
 <div id="drawing" class="draw"></div><div id="numbers" class="facts" aria-live="polite"></div>
 <p class="small muted">${L('Условный эскиз. Ориентир по площади проёма от 45 000 ₸/м². Дверь, отделку, доставку и монтаж уточняем отдельно после замера.','Шартты эскиз. Ойық ауданы бойынша бағасы 45 000 ₸/м² бастап. Есік, әрлеу, жеткізу мен орнату құны өлшеуден кейін бөлек нақтыланады.')}</p></div>
 <div>${dims()}<p id="error" class="error" hidden></p>${choose('glass',L('Стекло','Әйнек'))}${choose('frame',L('Цвет профиля','Профиль түсі'))}${choose('door',L('Положение двери','Есіктің орны'))}
 <div class="ctas">${btn('calcWa',L('Подготовить заявку','Өтінім дайындау'),'btn full','wa')}${btn('noSize',L('Есть фото или план без размеров','Өлшемсіз фото немесе жоспар бар'),'link small full')}</div></div></div>`,'wide');draw()
}
const val=id=>{let s=$(id).value.trim().replace(/\s/g,'');return /^\d+$/.test(s)?Number(s):0};
function draw(){
 let width=val('width'),height=val('height');
 const valid=validSize(width,height);
 const err=$('error');err.hidden=valid;
 err.textContent=valid?'':L('Для эскиза укажите ширину от 600 до 20 000 мм и высоту от 1 000 до 6 000 мм.','Эскиз үшін енін 600–20 000 мм, биіктігін 1 000–6 000 мм аралығында енгізіңіз.');
 modal.querySelector('[data-action="calcWa"]').disabled=!valid;
 $('drawing').hidden=!valid;
 if(!valid){$('numbers').innerHTML='';return}
 Object.assign(config,{width,height});const area=width*height/1e6;
 window.AinekSelection?.set('sketch',{width,height,frame:config.frame,door:config.door});
 $('drawing').innerHTML=drawPartition({...config,lang});
 $('numbers').innerHTML=`<div><span>${L('Площадь проёма','Ойық ауданы')}</span><b>${area.toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:4})} м²</b></div><div><span>${L('Базовый ориентир','Бастапқы баға')}</span><b>${L('от ','')}${num(Math.round(45000*area))} ₸${L('',' бастап')}</b></div>`
}
function measure(){
 panel('measure',label(products[active].name),`<p class="muted">${L('Укажите примерный размер проёма.','Ойықтың шамамен алынған өлшемін енгізіңіз.')}</p>
 <div class="mt">${dims(false)}</div><p class="error" hidden id="error"></p><div class="ctas">${btn('dimWa',L('Подготовить заявку','Өтінім дайындау'),'btn','wa')}${btn('variantWa',L('Есть план или фото','Жоспар немесе фото бар'),'link')}</div>`)
}
function prepare(kind,i){
 const hello=L('Здравствуйте!','Сәлеметсіз бе!'),msg=[hello],obj=label(products[active].name);
 const dimensions=(w,h)=>L('Размер проёма ','Ойық өлшемі ')+num(w)+' × '+num(h)+' мм.';
 const variantsText=()=>L('Стекло — ','Әйнек — ')+choice('glass').toLowerCase()+'.\n'+L('Профиль — ','Профиль — ')+choice('frame').toLowerCase()+'.\n'+L('Дверь — ','Есік — ')+choice('door').toLowerCase()+'.';
 const plan=L('Могу прислать план или фото объекта.','Нысанның жоспарын немесе фотосын жібере аламын.');
 const v=products[active].variants[selectedVariant]||products[active].variants[0];
 if(kind==='like'){
  let w=works[i];msg.push(L('Хочу заказать похожую конструкцию.','Осындай конструкцияға тапсырыс бергім келеді.'),L(w[3],w[4]),sourceURL(w[2]),L('Подскажите, что нужно для расчёта?','Есептеу үшін қандай мәліметтер қажет?'))
 }else if(kind==='biz'){
  const types=[['Офисы и переговорные','Кеңселер мен келіссөз бөлмелері'],['Магазины и кафе','Дүкендер мен кафелер'],['Строительные компании','Құрылыс компаниялары']];
  msg.push(label(types[i]),L('Хочу обсудить проект и получить коммерческое предложение.','Жобаны талқылап, коммерциялық ұсыныс алғым келеді.'),plan)
 }else if(kind==='general'){
  msg.push(L('Хочу узнать стоимость изготовления и монтажа. Какие данные вам отправить?','Дайындау және орнату құнын білгім келеді. Қандай мәліметтер жіберейін?'))
 }else{
  msg.push(L('Прошу рассчитать стоимость.','Бағасын есептеп беріңізші.'),obj);
  if(kind==='calcWa'||kind==='noSize'){
   if(kind==='calcWa')msg.push(dimensions(config.width,config.height));
   msg.push(variantsText());if(kind==='noSize')msg.push(plan);
  }else if(kind==='variantWa'||kind==='dimWa'){
   msg.push(L('Выбранный вариант — ','Таңдалған нұсқа — ')+label(v)+'.',sourceURL(v[2]));
   if(kind==='dimWa'){
    const w=val('width'),h=val('height');if(!w||!h){$('error').textContent=L('Введите оба размера целыми числами больше нуля.','Екі өлшемді де нөлден үлкен бүтін сандармен енгізіңіз.');$('error').hidden=false;return}
    msg.push(dimensions(w,h))
   }else msg.push(plan)
  }else msg.push(sourceURL(products[active].cover))
 }
 panel('message',L('Заявка в WhatsApp','WhatsApp өтінімі'),`<p class="muted">${L('Проверьте и дополните текст. Фото или план можно прикрепить в чате.','Мәтінді тексеріп, толықтырыңыз. Фото немесе жоспарды чатта тіркей аласыз.')}</p><label class="field mt">AINEK DESIGN · +7 700 720 20 31<textarea id="message" rows="7" maxlength="1800">${textEscape(msg.filter(Boolean).join('\n'))}</textarea></label>
 <div class="ctas"><a class="btn wa" rel="noopener noreferrer" target="_blank" id="waLink">${ic('wa')}${L('Открыть WhatsApp','WhatsApp ашу')}</a>${btn('copy',L('Скопировать','Көшіру'),'btn linebtn','copy')}</div>
 <p class="small muted mt">${L('Это черновик. Отправку вы подтверждаете в WhatsApp.','Бұл — жоба. Хабарламаны WhatsApp ішінде өзіңіз жібересіз.')}</p>
 ${kind==='calcWa'?btn('calc',L('Вернуться к эскизу','Эскизге оралу'),'link mt'):''}`);syncWa()
}
function syncWa(){$('waLink').href='https://wa.me/77007202031?text='+encodeURIComponent($('message').value)}
async function copy(){
 let done=false,m=$('message');try{await navigator.clipboard.writeText(m.value);done=true}catch{m.focus();m.select();try{done=document.execCommand('copy')}catch{}}
 notify(done?L('Текст скопирован','Мәтін көшірілді'):L('Выделено для копирования','Көшіру үшін белгіленді'))
}
function rotate(index){
 slide=(index+banners.length)%banners.length;$('top').innerHTML=heroMarkup()
}
document.addEventListener('click',ev=>{
 if(ev.target===$('overlay')){shut();return}
 const b=ev.target.closest('[data-action]');if(!b||b.disabled)return;
 const [action,k,x]=b.dataset.action.split(':'),i=Number(k);
 switch(action){
 case 'go':jump(k);break;
 case 'slide':rotate(i);break;
 case 'prev':case 'next':rotate(slide+(action==='next'?1:-1));break;
 case 'all':all();break;
 case 'menu':menu();break;
 case 'call':call();break;
 case 'detail':detail(i);break;
 case 'variant':selectedVariant=i;updateVariant();break;
 case 'case':showCase(i);break;
 case 'casePrev':case 'caseNext':moveCase(action==='caseNext'?1:-1);break;
 case 'calc':calc();break;
 case 'measure':measure();break;
 case 'cfg':config[k]=x;if(k==='glass')syncChoice(0,glassKeys.indexOf(x));modal.querySelectorAll('[data-action^="cfg:'+k+':"]').forEach(e=>e.setAttribute('aria-pressed',String(e===b)));draw();break;
 case 'filter':filter=k;more=false;document.querySelectorAll('.chips button').forEach(e=>e.setAttribute('aria-pressed',String(e===b)));$('projects').innerHTML=workGrid();break;
 case 'more':more=!more;$('projects').innerHTML=workGrid();if(!more)jump('works');break;
 case 'quick':active=i;prepare(action,i);break;
 case 'general':case 'like':case 'biz':case 'noSize':case 'calcWa':case 'variantWa':case 'dimWa':prepare(action,i);break;
 case 'copy':copy();break;
 case 'close':shut();break
 }
});
document.addEventListener('input',e=>{
 if(view==='calc') draw();
 else if(view==='message')syncWa();
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(view)shut();return}
 if(view==='work'&&e.key.startsWith('Arrow')&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();moveCase(e.key==='ArrowRight'?1:-1)}
 if(view&&e.key==='Tab'){
  const els=[...modal.querySelectorAll('button:not(:disabled),a[href],input,textarea')].filter(b=>b.offsetWidth);
  if(!els.length)return;
  if(e.shiftKey&&document.activeElement===els[0]){e.preventDefault();els.at(-1).focus()}
  if(!e.shiftKey&&document.activeElement===els.at(-1)){e.preventDefault();els[0].focus()}
 }
});
let touch;
device.addEventListener('touchstart',e=>{const n=e.target.closest('#top,#gallery');touch=n?[n.id,e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
device.addEventListener('touchend',e=>{if(!touch)return;const [key,x,y]=touch;touch=null;const dx=x-e.changedTouches[0].clientX,dy=y-e.changedTouches[0].clientY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4){const d=Math.sign(dx);key==='top'?rotate(slide+d):moveCase(d)}},{passive:true});

})();
