/* ny-top */window.__ny=(function(){var n=Date.now();return n>=Date.UTC(2026,11,20,20,0,0)&&n<Date.UTC(2027,0,8,20,0,0)})();/* /ny-top */
{
const root=document.documentElement,btn=document.getElementById('lang');
const T={en:document.title,az:document.title};
const LANGS=[['az','Azərbaycan'],['en','English'],['tr','Türkçe'],['ru','Русский']];
function setL(l){if(!LANGS.some(x=>x[0]===l))l='az';try{sessionStorage.setItem('eg-lang',l)}catch(e){}root.dataset.l=l;root.lang=l;document.title=T[l]||T.en;btn.innerHTML=l.toUpperCase()+'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  document.querySelectorAll('.lmenu button').forEach(b=>b.setAttribute('aria-current',b.dataset.l===l?'true':'false'));document.dispatchEvent(new Event('langchange'));}
const lm=document.createElement('div');lm.className='lmenu';lm.hidden=true;lm.setAttribute('role','menu');
lm.innerHTML=LANGS.map(([c,n])=>`<button type="button" role="menuitemradio" data-l="${c}"><b>${c.toUpperCase()}</b>${n}</button>`).join('');
btn.parentNode.insertBefore(lm,btn.nextSibling);btn.setAttribute('aria-haspopup','true');btn.setAttribute('aria-expanded','false');
const closeM=()=>{lm.hidden=true;btn.setAttribute('aria-expanded','false')};
btn.addEventListener('click',e=>{e.stopPropagation();const o=lm.hidden;if(o){const nr=btn.parentNode.getBoundingClientRect(),br=btn.getBoundingClientRect();lm.style.right=Math.max(0,nr.right-br.right)+'px'}lm.hidden=!o;btn.setAttribute('aria-expanded',String(o));if(o)(lm.querySelector('[aria-current=true]')||lm.firstChild).focus()});
lm.addEventListener('click',e=>{const b=e.target.closest('button');if(b){setL(b.dataset.l);closeM();btn.focus()}});
document.addEventListener('click',e=>{if(!lm.contains(e.target))closeM()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!lm.hidden){closeM();btn.focus()}});
let saved='az';try{saved=sessionStorage.getItem('eg-lang')||'az'}catch(e){}
const hl=location.hash.slice(1);setL(['az','en','tr','ru'].includes(hl)?hl:saved);
const y=document.getElementById('y');if(y)y.textContent=new Date().getFullYear();
/* ORDER FORM LINK – paste the Google Form link here */
const FORM_URL='https://docs.google.com/forms/d/e/1FAIpQLSdfM0jIq9QR6JJRX6Kr_DFywZE2k28QciVuMrLVHh5jp6kSUQ/viewform';
/* WHATSAPP NUMBER – digits only, e.g. 994501234567 */
const WHATSAPP='994516996563';
const wa=document.getElementById('wa');if(wa&&WHATSAPP)wa.href='https://wa.me/'+WHATSAPP;
if(FORM_URL){const fb=document.getElementById('formbtn');if(fb)fb.href=FORM_URL;}
/* SOCIAL LINKS – paste full links */
const SOCIAL={instagram:'https://www.instagram.com/ecommerceglob/',tiktok:'https://www.tiktok.com/@ecommerceglob',facebook:'https://www.facebook.com/p/Ecommerceglob-61578297837964/'};
for(const a of document.querySelectorAll('[data-soc]')){const u=SOCIAL[a.dataset.soc];if(u){a.href=u;a.target='_blank';a.rel='noopener'}else a.hidden=true}
const X={
"US tax return":["ABD vergi beyannamesi","Налоговая декларация США"],
"Form 5472 + 1120 for a company with no activity":["Faaliyeti olmayan şirket için Form 5472 + 1120","Form 5472 + 1120 для компании без деятельности"],
"from $150":["$150'den","от $150"],"yearly":["yıllık","ежегодно"],
"EIN (separately)":["EIN (ayrıca)","EIN (отдельно)"],
"US tax number for an existing company, no SSN needed":["Mevcut şirket için ABD vergi numarası, SSN gerekmez","Налоговый номер США для существующей компании, SSN не нужен"],
"$139":["$139","$139"],"$250":["$250","$250"],"$120":["$120","$120"],"$140":["$140","$140"],"$1,000":["$1,000","$1,000"],
"ITIN application":["ITIN başvurusu","Заявка на ITIN"],
"Through a certified acceptance agent – passport stays with you":["Sertifikalı kabul acentesi aracılığıyla – pasaport sizde kalır","Через сертифицированного агента – паспорт остаётся у вас"],
"Registered agent":["Kayıtlı acente","Зарегистрированный агент"],
"Receives your company's official mail":["Şirketinizin resmi yazışmalarını alır","Получает официальную почту вашей компании"],
"per year":["yıllık","в год"],
"US business address":["ABD iş adresi","Бизнес-адрес в США"],
"Business address with mail forwarding":["Posta yönlendirmeli iş adresi","Бизнес-адрес с пересылкой почты"],
"Company dissolution":["Şirket kapatma","Ликвидация компании"],
"Closing the company properly with the state":["Şirketin eyalette usulüne uygun kapatılması","Правильное закрытие компании в штате"],
"from $199":["$199'dan","от $199"],"from $249":["$249'dan","от $249"],
"Ownership transfer":["Sahiplik devri","Смена владельца"],
"Transferring the company to a new owner":["Şirketin yeni sahibe devri","Передача компании новому владельцу"],
"US trademark registration":["ABD marka tescili","Регистрация товарного знака в США"],
"Search, class selection and USPTO filing":["Arama, sınıf seçimi ve USPTO başvurusu","Поиск, выбор класса и подача в USPTO"],
"Formation + yearly filings":["Kuruluş + yıllık beyannameler","Регистрация + ежегодная отчётность"],
"You do both":["İkisini de siz yaparsınız","Всё делаете сами"],
"Formation only":["Sadece kuruluş","Только регистрация"],
"Both, by one team":["İkisi de, tek ekip","И то и другое, одна команда"],
"Choosing a state":["Eyalet seçimi","Выбор штата"],
"No advice":["Danışmanlık yok","Без консультации"],
"Whatever they sell":["Ne satıyorlarsa","Что продают, то и предлагают"],
"Based on your business":["İşinize göre","Под ваш бизнес"],
"EIN without SSN":["SSN olmadan EIN","EIN без SSN"],
"Fax and wait":["Faks ve bekleme","Факс и ожидание"],
"Often extra fee":["Çoğu zaman ek ücret","Часто за доплату"],
"Prepared and tracked":["Hazırlanır ve takip edilir","Готовим и отслеживаем"],
"ITIN, passport kept":["ITIN, pasaport sizde","ITIN, паспорт у вас"],
"Not available":["Yok","Нет"],
"Via certified agent":["Sertifikalı acenteyle","Через сертифицированного агента"],
"Form 5472 in a zero-income year":["Gelirsiz yılda Form 5472","Form 5472 в год без дохода"],
"Often missed":["Çoğu zaman unutulur","Часто пропускают"],
"Left to you":["Size kalır","На вас"],
"Always filed":["Her zaman verilir","Всегда подаём"],
"Deadline tracking":["Son tarih takibi","Контроль сроков"],
"Your calendar":["Kendi takviminiz","Ваш календарь"],
"Occasional email":["Ara sıra e-posta","Редкие письма"],
"Tracked with reminders":["Hatırlatmalarla takip","С напоминаниями"],
"Catching up on past years":["Geçmiş yılların düzeltilmesi","Приведение в порядок прошлых лет"],
"Including penalty responses":["Ceza yanıtları dahil","Включая ответы на штрафы"],
"Your documents in one place":["Belgeleriniz tek yerde","Ваши документы в одном месте"],
"Scattered in email":["E-postalara dağılmış","Разбросаны по почте"],
"Payment page, then email":["Ödeme sayfası, sonra e-posta","Страница оплаты, потом почта"],
"Private Google Drive folder":["Özel Google Drive klasörü","Личная папка Google Drive"],
"Do it yourself":["Kendiniz","Самостоятельно"],
"Cheap formation sites":["Ucuz kuruluş siteleri","Дешёвые сайты регистрации"],
"Form 5472 + pro forma 1120 – by April 15, every year, even with no income":["Form 5472 + pro forma 1120 – her yıl 15 Nisan'a kadar, gelir olmasa bile","Form 5472 + pro forma 1120 – ежегодно до 15 апреля, даже без дохода"],
"LLC income reported on the owner's personal return (Form 1040)":["LLC geliri sahibin kişisel beyannamesinde (Form 1040) gösterilir","Доход LLC отражается в личной декларации владельца (Form 1040)"],
"Form 1065 with a K-1 for each owner – by March 15":["Her sahip için K-1 ile Form 1065 – 15 Mart'a kadar","Form 1065 с K-1 для каждого владельца – до 15 марта"],
"Foreign partner withholding filings may apply":["Yabancı ortaklar için stopaj beyannameleri gerekebilir","Может понадобиться отчётность по удержанию налога для иностранных партнёров"],
"Form 1120 corporate return – by April 15":["Form 1120 kurumlar vergisi beyannamesi – 15 Nisan'a kadar","Корпоративная декларация Form 1120 – до 15 апреля"],
"Form 5472 for transactions with foreign owners":["Yabancı sahiplerle işlemler için Form 5472","Form 5472 по операциям с иностранными владельцами"],
"Form 1040-NR if owners have US-source income":["Sahiplerin ABD kaynaklı geliri varsa Form 1040-NR","Form 1040-NR, если у владельцев есть доход из США"],
"State annual report or franchise tax":["Eyalet yıllık raporu veya franchise vergisi","Годовой отчёт штата или franchise tax"],
"State sales tax registration and returns where you have inventory or staff":["Stok veya çalışan olan eyalette satış vergisi kaydı ve beyannameleri","Регистрация и декларации по налогу с продаж в штате, где есть склад или сотрудники"],
"Form 1099-NEC by January 31 if you paid US contractors":["ABD'li yüklenicilere ödeme yaptıysanız 31 Ocak'a kadar Form 1099-NEC","Form 1099-NEC до 31 января, если вы платили подрядчикам в США"]
};
const L=(en,az)=>{const x=X[en]||[en,en];return `<span class="en">${en}</span><span class="az">${az}</span><span class="tr">${x[0]}</span><span class="ru">${x[1]}</span>`};

/* PRICES – change here: [name EN, name AZ, details EN, details AZ, price EN, price AZ, note EN, note AZ] */
const PRICES=[
 ['US tax return','ABŞ vergi bəyannaməsi','Form 5472 + 1120 for a company with no activity','Fəaliyyəti olmayan şirkət üçün Form 5472 + 1120','from $150','$150-dan','yearly','illik'],
 ['EIN (separately)','EIN (ayrıca)','US tax number for an existing company, no SSN needed','Mövcud şirkət üçün ABŞ vergi nömrəsi, SSN tələb olunmur','$139','$139','',''],
 ['ITIN application','ITIN müraciəti','Through a certified acceptance agent – passport stays with you','Sertifikatlı agent vasitəsilə – pasport sizdə qalır','$250','$250','',''],
 ['Registered agent','Rəsmi nümayəndə','Receives your company\'s official mail','Şirkətin rəsmi məktublarını qəbul edir','$120','$120','per year','illik'],
 ['US business address','ABŞ biznes ünvanı','Business address with mail forwarding','Poçt yönləndirməli biznes ünvanı','$140','$140','per year','illik'],
 ['Company dissolution','Şirkətin bağlanması','Closing the company properly with the state','Şirkətin ştatda qaydasında bağlanması','from $199','$199-dan','',''],
 ['Ownership transfer','Sahiblik dəyişikliyi','Transferring the company to a new owner','Şirkətin yeni sahibə keçirilməsi','from $249','$249-dan','',''],
 ['US trademark registration','ABŞ əmtəə nişanı qeydiyyatı','Search, class selection and USPTO filing','Axtarış, sinif seçimi və USPTO-ya müraciət','$1,000','$1,000','',''],
];
const pl=document.getElementById('plist');if(pl)pl.innerHTML=PRICES.map(p=>`<div class="price"><div><h3>${L(p[0],p[1])}</h3><p>${L(p[2],p[3])}</p></div><strong>${L(p[4],p[5])}${p[6]?'<small>'+L(p[6],p[7])+'</small>':''}</strong></div>`).join('');

/* COMPARISON */
const C=[
 ['Formation + yearly filings','Qeydiyyat + illik hesabatlar','You do both','Hər ikisini özünüz','Formation only','Yalnız qeydiyyat','Both, by one team','Hər ikisi, bir komanda'],
 ['Choosing a state','Ştat seçimi','No advice','Məsləhət yoxdur','Whatever they sell','Satdıqları ştat','Based on your business','Biznesinizə görə'],
 ['EIN without SSN','SSN olmadan EIN','Fax and wait','Faks və gözləmə','Often extra fee','Çox vaxt əlavə ödəniş','Prepared and tracked','Hazırlanır və izlənir'],
 ['ITIN, passport kept','ITIN, pasport sizdə','Not available','Yoxdur','Not available','Yoxdur','Via certified agent','Sertifikatlı agentlə'],
 ['Form 5472 in a zero-income year','Gəlirsiz ildə Form 5472','Often missed','Çox vaxt unudulur','Left to you','Sizin öhdənizdə','Always filed','Həmişə təqdim edilir'],
 ['Deadline tracking','Son tarixlərin izlənməsi','Your calendar','Öz təqviminiz','Occasional email','Arabir e-poçt','Tracked with reminders','Xatırlatma ilə izlənir'],
 ['Catching up on past years','Keçmiş illərin qaydaya salınması','Not available','Yoxdur','Not available','Yoxdur','Including penalty responses','Cərimə cavabları daxil'],
 ['Your documents in one place','Sənədləriniz bir yerdə','Scattered in email','E-poçtda dağınıq','Payment page, then email','Ödəniş səhifəsi, sonra e-poçt','Private Google Drive folder','Şəxsi Google Drive qovluğu'],
];
const ct=document.getElementById('ctable');if(ct)ct.innerHTML=`<thead><tr><th></th><th>${L('Do it yourself','Özünüz')}</th><th>${L('Cheap formation sites','Ucuz qeydiyyat saytları')}</th><th class="us">ecommerceglob</th></tr></thead><tbody>`+C.map(r=>`<tr><td>${L(r[0],r[1])}</td><td class="no">${L(r[2],r[3])}</td><td class="no">${L(r[4],r[5])}</td><td class="us">${L(r[6],r[7])}</td></tr>`).join('')+'</tbody>';

/* CHECKER */
const form=document.getElementById('q'),out=document.getElementById('out');
if(form)form.addEventListener('change',()=>{
  const o=form.o.value,f=form.f.value,s=form.s.value;
  if(!o||!f||!s)return;
  const it=[];
  if(o==='1'&&f==='y')it.push(L('Form 5472 + pro forma 1120 – by April 15, every year, even with no income','Form 5472 + pro forma 1120 – hər il 15 aprelədək, gəlir olmasa belə'));
  if(o==='1'&&f==='n')it.push(L('LLC income reported on the owner\'s personal return (Form 1040)','LLC gəliri sahibin şəxsi bəyannaməsində (Form 1040) göstərilir'));
  if(o==='2')it.push(L('Form 1065 with a K-1 for each owner – by March 15','Hər sahib üçün K-1 ilə Form 1065 – 15 martadək'));
  if(o==='2'&&f==='y')it.push(L('Foreign partner withholding filings may apply','Xarici ortaqlar üçün tutulma (withholding) hesabatları tələb oluna bilər'));
  if(o==='c')it.push(L('Form 1120 corporate return – by April 15','Form 1120 korporativ bəyannamə – 15 aprelədək'));
  if(o==='c'&&f==='y')it.push(L('Form 5472 for transactions with foreign owners','Xarici sahiblərlə əməliyyatlar üçün Form 5472'));
  if(f==='y')it.push(L('Form 1040-NR if owners have US-source income','Sahiblərin ABŞ mənbəli gəliri varsa Form 1040-NR'));
  it.push(L('State annual report or franchise tax','Ştat illik hesabatı və ya franchise vergisi'));
  if(s==='y')it.push(L('State sales tax registration and returns where you have inventory or staff','Anbar və ya işçi olan ştatda satış vergisi qeydiyyatı və hesabatları'));
  it.push(L('Form 1099-NEC by January 31 if you paid US contractors','ABŞ podratçılarına ödəniş etmisinizsə, 31 yanvaradək Form 1099-NEC'));
  out.innerHTML='<ul>'+it.map(i=>'<li>'+i+'</li>').join('')+'</ul>';
});

const mb=document.getElementById('menu'),mn=document.getElementById('mnav');
if(mb&&mn)mb.addEventListener('click',()=>{const o=mn.classList.toggle('open');mb.setAttribute('aria-expanded',o);document.body.classList.toggle('menu-open',o)});
if(mb&&mn){const cl=()=>{mn.classList.remove('open');mb.setAttribute('aria-expanded',false);document.body.classList.remove('menu-open')};document.addEventListener('click',e=>{if(mn.classList.contains('open')&&!mn.contains(e.target)&&!mb.contains(e.target))cl()});document.addEventListener('keydown',e=>{if(e.key==='Escape')cl()})}
}
/* v3 – header shadow, scroll reveal, count-up */
{
const hd=document.querySelector('header');
const onS=()=>hd&&hd.classList.toggle('scrolled',scrollY>8);onS();addEventListener('scroll',onS,{passive:true});
const sel='.head,.card,.price,.pk,.cbox,.steps li,.stats .wrap>div,.fprev,.apply ol li,.dl,.qbox,.tbl,.big,.fc,.faq details,.tc,.rev';
const els=[...document.querySelectorAll(sel)].filter(e=>!e.closest('.hero'));
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const t=en.target;t.classList.add('in');io.unobserve(t);setTimeout(()=>{t.classList.remove('rv','in');t.style.transitionDelay=''},1300)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
  const seen=new Map();
  els.forEach(e=>{const p=e.parentElement;const i=seen.get(p)||0;seen.set(p,i+1);e.classList.add('rv');e.style.transitionDelay=Math.min(i,5)*80+'ms';io.observe(e)});
  /* count-up for "100+" */
  document.querySelectorAll('.stats strong').forEach(s=>{const m=s.textContent.trim().match(/^(\d+)\+$/);if(!m)return;const n=+m[1];s.textContent='0+';
    const o=new IntersectionObserver(([en])=>{if(!en.isIntersecting)return;o.disconnect();const t0=performance.now();
      const step=t=>{const k=Math.min(1,(t-t0)/1400);s.textContent=Math.round(n*(1-Math.pow(1-k,3)))+'+';if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)});o.observe(s)});
}
}

/* v4 – floating WhatsApp, calculator, journey */
{
const WA='994516996563';
const lang=()=>document.documentElement.dataset.l||'az';
/* floating button */
if(!document.querySelector('.wa-fab')){
  const a=document.createElement('a');a.className='wa-fab';a.href='https://wa.me/'+WA;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','WhatsApp');
  a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg><span class="en">Chat with us</span><span class="az">Bizə yazın</span><span class="tr">Bize yazın</span><span class="ru">Написать нам</span>';
  document.body.appendChild(a);
}
/* calculator */
const f=document.getElementById('calcf');
if(f){
  const fmt=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
  const LLC={std:{NM:450,WY:550,FL:600},amz:{NM:500,WY:600,FL:650}};if(window.__ny){for(const k in LLC)for(const s in LLC[k])LLC[k][s]=Math.round(LLC[k][s]*0.9)}
  const YR={std:{NM:270,WY:408,FL:483.75},amz:{NM:410,WY:548,FL:623.75}};
  const UAE=[[4860,7310,9790,13660],[5610,8440,11300,15760],[6350,9560,12800,17870],[7100,10690,14310,19980],[7840,11820,15820,22080]];
  const YL=[['1 year','1 il','1 yıl','1 год'],['2 years','2 il','2 yıl','2 года'],['3 years','3 il','3 yıl','3 года'],['5 years','5 il','5 yıl','5 лет']];
  const t=(en,a,tr,ru)=>({en:en,az:a,tr:tr||en,ru:ru||en})[lang()];
  const tot=document.getElementById('ctot'),bd=document.getElementById('cbd'),nx=document.getElementById('cnext'),wa=document.getElementById('cwa'),addr=document.getElementById('addr-opt');
  function calc(){
    const type=f.t.value;
    f.querySelectorAll('[data-for]').forEach(d=>d.hidden=d.dataset.for!==type);
    let rows=[],total=0,next='',msg='';
    if(type==='us'){
      const p=f.p.value,s=f.s.value,x=[...f.querySelectorAll('input[name=x]:checked')].map(i=>i.value);
      const amz=p==='amz';addr.classList.toggle('dis',amz);if(amz)addr.querySelector('input').checked=false;
      const pn=amz?t('Amazon seller package','Amazon satıcısı paketi','Amazon satıcı paketi','Пакет «Продавец Amazon»'):t('Standard package','Standart paket','Standart paket','Пакет «Стандарт»');
      rows.push([pn+' · '+s,LLC[p][s]]);total+=LLC[p][s];
      if(x.includes('addr')&&!amz){rows.push([t('Own US address (1 year)','Öz ABŞ ünvanı (1 il)','Şirkete ait ABD adresi (1 yıl)','Собственный адрес в США (1 год)'),140]);total+=140}
      if(x.includes('itin')){const IT=window.__ny?225:250;rows.push(['ITIN',IT]);total+=IT}
      if(x.includes('tm')){rows.push([t('US trademark (1 class)','ABŞ əmtəə nişanı (1 sinif)','ABD marka tescili (1 sınıf)','Товарный знак США (1 класс)'),1000]);total+=1000}
      const yr=YR[p][s]+(x.includes('addr')&&!amz?140:0);
      next=t('From year 2: about '+fmt(yr)+' per year (annual report, agent, tax return for a company with no activity).','2-ci ildən: ildə təxminən '+fmt(yr)+' (illik hesabat, nümayəndə, fəaliyyətsiz şirkət üçün vergi bəyannaməsi).','2. yıldan itibaren: yılda yaklaşık '+fmt(yr)+' (yıllık rapor, acente, faaliyetsiz şirket için vergi beyannamesi).','Со 2-го года: около '+fmt(yr)+' в год (годовой отчёт, агент, декларация для компании без деятельности).');
      msg=t('Hello! I calculated on the website: ','Salam! Saytda hesabladım: ','Merhaba! Sitede hesapladım: ','Здравствуйте! Я посчитал на сайте: ')+rows.map(r=>r[0]).join(' + ')+' = '+fmt(total);
    }else{
      const v=+f.v.value,y=+f.y.value,p=UAE[v][y];
      rows.push([t('IFZA license','IFZA lisenziyası','IFZA lisansı','Лицензия IFZA')+' · '+t(YL[y][0],YL[y][1],YL[y][2],YL[y][3]),null]);
      rows.push([v?t(v+' visa(s)',v+' viza',v+' vize',v+(v===1?' виза':' визы')):t('No visa','Vizasız','Vizesiz','Без визы'),null]);
      total=p;next=t('One payment for the whole term – no extra license fee for 2, 3 or 5 years.','Bütün müddət üçün bir ödəniş – 2, 3 və ya 5 il üçün əlavə lisenziya ödənişi yoxdur.','Tüm dönem için tek ödeme – 2, 3 veya 5 yıl için ek lisans ücreti yok.','Один платёж за весь срок – без доплат за лицензию на 2, 3 или 5 лет.');
      msg=t('Hello! I calculated on the website: Dubai company, ','Salam! Saytda hesabladım: Dubay şirkəti, ','Merhaba! Sitede hesapladım: Dubai şirketi, ','Здравствуйте! Я посчитал на сайте: компания в Дубае, ')+rows.map(r=>r[0]).join(', ')+' = '+fmt(total);
    }
    tot.textContent=fmt(total);
    bd.innerHTML=rows.map(r=>'<li><span>'+r[0]+'</span>'+(r[1]!=null?'<b>'+fmt(r[1])+'</b>':'')+'</li>').join('');
    nx.textContent=next;wa.href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
    tot.animate&&tot.animate([{transform:'scale(.96)',opacity:.6},{transform:'none',opacity:1}],{duration:260,easing:'ease-out'});
  }
  f.addEventListener('change',calc);calc();
  document.addEventListener('langchange',calc);
}
/* journey progress */
const tl=document.getElementById('tl');
if(tl){
  const items=[...tl.children];
  const run=()=>{tl.style.setProperty('--p','100%');items.forEach(li=>li.classList.add('on'))};
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const step=()=>{const r=tl.getBoundingClientRect(),vh=innerHeight;const p=Math.max(0,Math.min(1,(vh*.8-r.top)/(r.height+vh*.25)));tl.style.setProperty('--p',(p*100)+'%');items.forEach((li,i)=>li.classList.toggle('on',p>=(i+.3)/items.length))};addEventListener('scroll',step,{passive:true});addEventListener('resize',step);step();
  }else run();
}
}

/* v5 – glossary search & filter */
{
const box=document.getElementById('gterms');
if(box){
  const q=document.getElementById('gq'),chips=[...document.querySelectorAll('.gchip')],cnt=document.getElementById('gcount'),empty=document.getElementById('gempty');
  const items=[...box.children];let cat='all';
  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ə/g,'e').replace(/ı/g,'i');
  const idx=items.map(el=>norm(el.textContent));
  const lg=()=>document.documentElement.dataset.l||'az';
  function apply(){
    const v=norm(q.value.trim());let n=0;
    items.forEach((el,i)=>{const ok=(cat==='all'||el.dataset.c===cat)&&(!v||idx[i].includes(v));el.hidden=!ok;if(ok)n++});
    cnt.textContent=({az:n+' termin',en:n+(n===1?' term':' terms'),tr:n+' terim',ru:n+' терм.'})[lg()];empty.hidden=n>0;
  }
  q.addEventListener('input',apply);
  chips.forEach(c=>c.addEventListener('click',()=>{cat=c.dataset.c;chips.forEach(x=>x.classList.toggle('on',x===c));apply()}));
  document.addEventListener('langchange',apply);
  apply();
  const hit=()=>{const id=decodeURIComponent(location.hash.slice(1));const el=id&&document.getElementById(id);if(el&&el.classList.contains('gterm')){items.forEach(x=>x.classList.remove('hit'));el.classList.add('hit');setTimeout(()=>el.scrollIntoView({block:'center'}),60)}};
  hit();addEventListener('hashchange',hit);
}
}

(function(){document.querySelectorAll('.hero,.ptitle').forEach(function(s){var g=document.createElement('div');g.className='glow';s.insertBefore(g,s.firstChild);s.addEventListener('pointermove',function(e){var r=s.getBoundingClientRect();g.style.setProperty('--mx',(e.clientX-r.left)+'px');g.style.setProperty('--my',(e.clientY-r.top)+'px');});});})();

/* v7 */
(function(){
var lang=function(){return document.documentElement.dataset.l||'az'};
/* quiz */
var qb=document.querySelector('.qbox');
if(qb&&qb.dataset.flow){var FLOW=JSON.parse(qb.dataset.flow),st={},path=[],pos=0;var dots=qb.querySelectorAll('.qdots i'),back=qb.querySelector('.qback');
function stepEl(k){return qb.querySelector('.qstep[data-step="'+k+'"]')}
function show(k,n){qb.querySelectorAll('.qstep').forEach(function(s){s.hidden=s.dataset.step!==k});var tot=1+(path.length||2);dots.forEach(function(d,i){d.style.display=i<tot?'':'none';d.classList.toggle('on',i<n)});}
function result(k){qb.querySelectorAll('.qstep').forEach(function(s){s.hidden=true});dots.forEach(function(d){d.classList.add('on')});qb.querySelectorAll('.qres').forEach(function(r){var on=r.dataset.r===k;r.hidden=!on;if(on){var h=r.querySelector('h3 .'+lang());var msg={az:'Salam! Saytdakı testə görə bu xidmətlə maraqlanıram: ',en:'Hello! Based on the website test I am interested in: ',tr:'Merhaba! Sitedeki teste göre şu hizmetle ilgileniyorum: ',ru:'Здравствуйте! По тесту на сайте меня интересует: '}[lang()]+(h?h.textContent:'');r.querySelector('.qwa').href='https://wa.me/994516996563?text='+encodeURIComponent(msg);}});back.hidden=false;}
qb.addEventListener('click',function(e){var b=e.target.closest('.qopt');
 if(b){st[b.dataset.q]=b.dataset.v;
  if(b.dataset.q==='goal'){path=FLOW[st.goal]||[];pos=0;show(path[0],2);return}
  pos++;if(pos<path.length){show(path[pos],pos+2);return}
  result([st.goal].concat(path.map(function(k){return st[k]})).join('-'));}
 if(e.target.closest('.qback')){st={};path=[];pos=0;qb.querySelectorAll('.qres').forEach(function(r){r.hidden=true});back.hidden=true;show('goal',1)}});}
/* mobile bottom bar */
var bar=document.createElement('div');bar.className='mbar';
bar.innerHTML='<a href="app.html" class="mb-tl"><svg viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4M9 7h6M9 11h6"/></svg><span class="en">Tools</span><span class="az">Alətlər</span><span class="tr">Araçlar</span><span class="ru">Инструменты</span></a><a href="services.html" class="mb-pr"><span class="en">Prices</span><span class="az">Qiymətlər</span><span class="tr">Fiyatlar</span><span class="ru">Цены</span></a><a href="https://wa.me/994516996563" target="_blank" rel="noopener" class="mb-wa"><svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg><span class="en">Write on WhatsApp</span><span class="az">WhatsApp-da yazın</span><span class="tr">WhatsApp\'tan yazın</span><span class="ru">Написать в WhatsApp</span></a>';
document.body.appendChild(bar);document.body.classList.add('has-mbar');
/* pricing view toggle */
var vt=document.querySelector('.vtog');
if(vt){var blk=vt.closest('.pblock'),cards=blk.querySelector('.pks'),tbl=blk.querySelector('.ctable');
vt.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;vt.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});var tb=b.dataset.v==='table';tbl.hidden=!tb;cards.hidden=tb;});}
/* blog: progress + toc */
var prose=document.querySelector('.post .prose');
if(prose){var pb=document.createElement('div');pb.className='rprog';document.body.appendChild(pb);
var upd=function(){var r=prose.getBoundingClientRect();var p=Math.max(0,Math.min(1,(innerHeight*.3-r.top)/(r.height-innerHeight*.5)));pb.style.transform='scaleX('+p+')'};addEventListener('scroll',upd,{passive:true});upd();
var hs=prose.querySelectorAll('h2'),aside=document.querySelector('.post .related');
if(hs.length>1&&aside){var box=document.createElement('nav');box.className='toc';box.innerHTML='<h3><span class="en">In this article</span><span class="az">Bu məqalədə</span><span class="tr">Bu yazıda</span><span class="ru">В этой статье</span></h3>';var ol=document.createElement('ol');
hs.forEach(function(h,i){h.id=h.id||('s'+(i+1));var li=document.createElement('li');var a=document.createElement('a');a.href='#'+h.id;a.innerHTML=h.innerHTML;li.appendChild(a);ol.appendChild(li)});box.appendChild(ol);aside.insertBefore(box,aside.firstChild);
var links=ol.querySelectorAll('a');addEventListener('scroll',function(){var cur=0;hs.forEach(function(h,i){if(h.getBoundingClientRect().top<140)cur=i});links.forEach(function(a,i){a.classList.toggle('on',i===cur)})},{passive:true});}}
})();
/* /v7 */


/* ny2 */
(function(){
if(!window.__ny)return;
/* santa hat on logo */
var lg=document.querySelector('header .bar > a');
if(lg&&!lg.querySelector('.ny-hat')){lg.classList.add('ny-logo');var h=document.createElement('span');h.className='ny-hat';h.innerHTML='<svg viewBox="0 0 64 48"><path d="M8 38 C14 14,34 4,52 10 C46 16,44 24,46 30 Z" fill="#dc2626"/><path d="M52 10 C56 14,58 18,56 24" fill="none" stroke="#b91c1c" stroke-width="3"/><circle cx="56" cy="26" r="5.5" fill="#fff"/><rect x="4" y="34" width="46" height="10" rx="5" fill="#fff"/></svg>';lg.appendChild(h)}
/* hero baubles + snowdrift */
var hero=document.querySelector('.hero');
if(hero&&!hero.querySelector('.ny-baubles')){
 var cols=[['#ef4444','#fca5a5'],['#facc15','#fef08a'],['#22c55e','#86efac'],['#f8fafc','#ffffff']];
 var spots=[[46,70],[53,110],[90,60],[96,100]];var html='';
 spots.forEach(function(s,i){var c=cols[i%4];html+='<span class="ny-b" style="left:'+s[0]+'%;--l:'+s[1]+'px;animation-delay:'+(i*.7)+'s"><i></i><svg viewBox="0 0 40 46"><rect x="15" y="0" width="10" height="7" rx="2" fill="#d4a017"/><circle cx="20" cy="26" r="18" fill="'+c[0]+'"/><path d="M6 22 Q20 30 34 22" stroke="'+c[1]+'" stroke-width="3" fill="none" opacity=".8"/><circle cx="13" cy="19" r="4" fill="#fff" opacity=".55"/></svg></span>'});
 var bx=document.createElement('div');bx.className='ny-baubles';bx.setAttribute('aria-hidden','true');bx.innerHTML=html;hero.appendChild(bx);
 var sd=document.createElement('div');sd.className='ny-drift';sd.setAttribute('aria-hidden','true');sd.innerHTML='<svg viewBox="0 0 1440 40" preserveAspectRatio="none"><path d="M0 40 V22 C80 8 140 26 220 18 S380 4 470 16 S640 30 740 14 S900 2 1010 16 S1180 30 1280 12 S1400 10 1440 20 V40 Z" fill="#fff"/></svg>';hero.appendChild(sd);}
})();
/* /ny2 */


/* ny */
(function(){
if(!window.__ny)return;
document.documentElement.classList.add('ny');
var L=function(en,az,tr,ru){return '<span class="en">'+en+'</span><span class="az">'+az+'</span><span class="tr">'+tr+'</span><span class="ru">'+ru+'</span>'};
/* banner */
var b=document.createElement('a');b.className='ny-bar';b.href='services.html';
b.innerHTML='<span class="ny-ic">🎄</span>'+L('New Year sale: <b>10% off</b> most services – until 8 January','Yeni il endirimi: əksər xidmətlərə <b>10%</b> – 8 yanvara qədər','Yılbaşı indirimi: çoğu hizmette <b>%10</b> – 8 Ocak\'a kadar','Новогодняя скидка: <b>10%</b> на большинство услуг – до 8 января')+'<span class="ny-go">'+L('See prices →','Qiymətlərə baxın →','Fiyatları görün →','Смотреть цены →')+'</span>';
document.body.insertBefore(b,document.body.firstChild);
/* strike prices */
var MAP={'450':'405','500':'450','550':'495','600':'540','650':'585','139':'125','250':'225','150':'135','299':'269','249':'224','199':'179','149':'134','349':'314','699':'629','69':'62','179':'161','129':'116','219':'197'};
var SEL='.cprice,.pk .pr strong,.ctable td,.qprice,.price strong,.efrom,.promo b,.ctry .cbox h3 small';
document.querySelectorAll(SEL).forEach(function(el){
 if(el.closest('#bundles,#uae,#trademark')||el.dataset.ny)return;el.dataset.ny='1';
 var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),nodes=[],n;while(n=w.nextNode())nodes.push(n);
 nodes.forEach(function(t){var v=t.nodeValue;if(!/\$\d/.test(v))return;var hit=false;
  var h=v.replace(/\$(\d[\d,]*)(?![\d,.])/g,function(m,num){var k=num.replace(/,/g,'');if(MAP[k]){hit=true;return '<s class="was">$'+num+'</s> <b class="now">$'+MAP[k]+'</b>'}return m});
  if(hit){var sp=document.createElement('span');sp.innerHTML=h;t.parentNode.replaceChild(sp,t)}});
});
/* pricing note */
var pb=document.querySelector('.pblock');
if(pb&&document.getElementById('llc')){var nt=document.createElement('div');nt.className='ny-note';nt.innerHTML='🎄 '+L('<b>New Year sale – 10%</b> for orders placed 21 December – 8 January. Not included: yearly renewals (registered agent, address, annual report), Dubai company, trademark, China sourcing and ready packages. Not combined with the multi-service discount.','<b>Yeni il endirimi – 10%</b> 21 dekabr – 8 yanvar arasında verilən sifarişlərə. Daxil deyil: illik yeniləmələr (rəsmi nümayəndə, ünvan, illik hesabat), Dubay şirkəti, əmtəə nişanı, Çin tədarükü və hazır paketlər. Çox xidmət endirimi ilə birlikdə tətbiq olunmur.','<b>Yılbaşı indirimi – %10</b> 21 Aralık – 8 Ocak arası verilen siparişlerde. Dahil değil: yıllık yenilemeler (kayıtlı acente, adres, yıllık rapor), Dubai şirketi, marka tescili, Çin tedariki ve hazır paketler. Çoklu hizmet indirimiyle birleştirilmez.','<b>Новогодняя скидка – 10%</b> на заказы с 21 декабря по 8 января. Не распространяется: ежегодные продления (агент, адрес, годовой отчёт), компания в Дубае, товарный знак, закупки в Китае и готовые пакеты. Не суммируется со скидкой за несколько услуг.');pb.parentNode.insertBefore(nt,pb)}
/* garland */
var hd=document.querySelector('header');if(hd&&!hd.querySelector('.ny-lights')){var g=document.createElement('div');g.className='ny-lights';var s='';for(var i=0;i<44;i++)s+='<i></i>';g.innerHTML=s;hd.appendChild(g)}
/* snow */
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var c=document.createElement('canvas');c.className='ny-snow';c.setAttribute('aria-hidden','true');document.body.appendChild(c);
var x=c.getContext('2d'),W,H,F=[],N=innerWidth<700?28:60;
function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();addEventListener('resize',rs);
for(var j=0;j<N;j++)F.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*2.6,s:.3+Math.random()*.9,d:Math.random()*6.28});
var last=0;(function loop(t){requestAnimationFrame(loop);if(t-last<33||document.hidden)return;last=t;x.clearRect(0,0,W,H);x.fillStyle='rgba(190,228,236,.9)';
 for(var k=0;k<F.length;k++){var f=F[k];f.y+=f.s;f.d+=.01;f.x+=Math.sin(f.d)*.4;if(f.y>H+5){f.y=-5;f.x=Math.random()*W}x.beginPath();x.arc(f.x,f.y,f.r,0,6.28);x.fill()}})(0);
})();
/* /ny */
/* azn: approximate manat next to USD prices (AZ only) */
(function(){
var RATE=1.70;window.EG_RATE=RATE;
function fmt(n){return '≈ '+Math.round(n*RATE).toLocaleString('en-US').replace(/,/g,' ')+' ₼'}
function usdOf(el){
  var src=el.querySelector(':scope > .az')||el;
  if(src.querySelectorAll('b.now').length>1)return null;
  var t='';var w=document.createTreeWalker(src,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.parentNode.closest('s,del,.azn')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});var n;while(n=w.nextNode())t+=n.nodeValue;
  var m=t.match(/\$(\d[\d,]*(?:\.\d+)?)/g);if(!m||m.length>1)return null;return parseFloat(m[m.length-1].slice(1).replace(/,/g,''))}
function run(root){
  (root||document).querySelectorAll('.pk .pr strong,.qprice,.price strong,.cprice,.efrom').forEach(function(el){
    if(el.querySelector('.azn')||el.closest('.svcbar'))return;var v=usdOf(el);if(!v)return;
    var s=document.createElement('span');s.className='az azn';s.textContent=fmt(v);el.appendChild(s)});
  var ct=document.getElementById('ctot');
  if(ct&&!document.getElementById('ctot-azn')){var s2=document.createElement('span');s2.id='ctot-azn';s2.className='az azn';ct.parentNode.insertBefore(s2,ct.nextSibling);
    var up=function(){var m=ct.textContent.match(/\$(\d[\d,]*)/g);s2.textContent=m?fmt(parseFloat(m[m.length-1].slice(1).replace(/,/g,''))):''};up();new MutationObserver(up).observe(ct,{childList:true,characterData:true,subtree:true})}
  var pb=document.querySelector('.pblock');
  if(pb&&!document.getElementById('azn-note')){var p=document.createElement('p');p.id='azn-note';p.className='az azn-note';p.textContent='Qiymətlər dollarla müəyyən edilir. Manatla da ödəyə bilərsiniz – ₼ məbləğləri təxminidir (1 $ = '+RATE.toFixed(2)+' ₼).';pb.parentNode.insertBefore(p,pb)}
}
window.EG_azn=run;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){run()});else run();
})();
