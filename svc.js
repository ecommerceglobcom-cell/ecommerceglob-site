/* Service links, focus view and search for pricing.html */
(function(){
var WA='994516996563';
function lang(){return document.documentElement.dataset.l||'az'}
function T(o){return o[lang()]||o.az}
function slug(t){return t.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,42).replace(/-+$/,'')}
function cards(doc){
  var out=[],seen={};
  doc.querySelectorAll('.pblock').forEach(function(b){
    b.querySelectorAll('.pk').forEach(function(c){
      var h=c.querySelector('h3');if(!h)return;
      var en=(h.querySelector('.en')||h).textContent.trim();if(!en)return;
      var id=(b.id?b.id+'-':'')+slug(en),n=2;while(seen[id])id=id.replace(/-\d+$/,'')+'-'+(n++);seen[id]=1;
      out.push({el:c,block:b,id:id,h3:h});
    });
  });
  return out;
}
function url(id){return location.origin+location.pathname.replace(/[^\/]*$/,'')+'pricing.html?s='+id}
function titleText(h){var e=h.querySelector('.'+lang())||h;return e.textContent.trim()}
window.EG_svcCards=cards;window.EG_svcUrl=url;window.EG_svcTitle=titleText;

function share(id,h,btn){
  var u=url(id),t=titleText(h);
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){navigator.share({title:t,url:u}).catch(function(){});return}
  var done=function(){var o=btn.innerHTML;btn.classList.add('ok');btn.innerHTML='✓ '+T({en:'Link copied',az:'Link kopyalandı',tr:'Link kopyalandı',ru:'Ссылка скопирована'});setTimeout(function(){btn.classList.remove('ok');btn.innerHTML=o},1800)};
  if(navigator.clipboard)navigator.clipboard.writeText(u).then(done,function(){prompt('',u)});else prompt('',u);
}
window.EG_svcShare=share;

if(!document.querySelector('.pblock'))return;
var list=cards(document);
var LBL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg><span class="en">Share this service</span><span class="az">Bu xidmətin linki</span><span class="tr">Bu hizmetin linki</span><span class="ru">Ссылка на услугу</span>';
list.forEach(function(x){
  x.el.id='s-'+x.id;
  var b=document.createElement('button');b.type='button';b.className='svclink';b.innerHTML=LBL;
  b.addEventListener('click',function(){share(x.id,x.h3,b)});
  var pg=(window.EG_SVCMAP||{})[x.id];
  if(pg){var a=document.createElement('a');a.className='svcmore';a.href=pg+'.html';a.innerHTML='<span class="en">Learn more →</span><span class="az">Ətraflı →</span><span class="tr">Detaylı bilgi →</span><span class="ru">Подробнее →</span>';x.el.appendChild(a)}
  x.el.appendChild(b);
});

/* ---------- search + jump chips ---------- */
var band=document.querySelector('.pricing-band');
if(band){
  var bar=document.createElement('section');bar.className='svcbar';
  var chips=[['llc',{en:'US LLC',az:'ABŞ LLC',tr:'ABD LLC',ru:'LLC в США'}],['pricing',{en:'Taxes & extras',az:'Vergi və əlavələr',tr:'Vergi ve ekler',ru:'Налоги и доп.'}],['trademark',{en:'Trademark',az:'Əmtəə nişanı',tr:'Marka tescili',ru:'Товарный знак'}],['ecom',{en:'E-commerce',az:'E-ticarət',tr:'E-ticaret',ru:'E-commerce'}],['bundles',{en:'Packages',az:'Paketlər',tr:'Paketler',ru:'Пакеты'}],['uae',{en:'UAE',az:'BƏƏ',tr:'BAE',ru:'ОАЭ'}]].filter(function(c){return document.getElementById(c[0])});
  function sp(o){return '<span class="en">'+o.en+'</span><span class="az">'+o.az+'</span><span class="tr">'+o.tr+'</span><span class="ru">'+o.ru+'</span>'}
  bar.innerHTML='<div class="wrap"><label class="svcsearch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" id="svcq" autocomplete="off"><button type="button" id="svcx" hidden aria-label="×">×</button></label><div class="svcchips">'+chips.map(function(c){return '<a href="#'+c[0]+'">'+sp(c[1])+'</a>'}).join('')+'</div><p class="svcnone" id="svcnone" hidden>'+sp({en:'Nothing found. Write to us on WhatsApp – we will help.',az:'Heç nə tapılmadı. WhatsApp-da yazın – kömək edərik.',tr:'Bir şey bulunamadı. WhatsApp’tan yazın – yardımcı olalım.',ru:'Ничего не найдено. Напишите нам в WhatsApp – поможем.'})+'</p></div>';
  band.parentNode.insertBefore(bar,band);
  var hd=document.querySelector('header');function top(){bar.style.top=(hd&&getComputedStyle(hd).position==='sticky'?hd.getBoundingClientRect().height:0)+'px'}top();addEventListener('resize',top);
  var q=document.getElementById('svcq'),x=document.getElementById('svcx'),none=document.getElementById('svcnone');
  function ph(){q.placeholder=T({en:'Search a service: Amazon, ITIN, Shopify…',az:'Xidmət axtarın: Amazon, ITIN, Shopify…',tr:'Hizmet arayın: Amazon, ITIN, Shopify…',ru:'Поиск услуги: Amazon, ITIN, Shopify…'})}
  ph();document.addEventListener('langchange',ph);
  var norm=function(s){return s.toLowerCase().replace(/ı/g,'i').replace(/ə/g,'e').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ğ/g,'g').replace(/ş/g,'s').replace(/ç/g,'c').replace(/ё/g,'е')};
  list.forEach(function(c){c.txt=norm(c.el.textContent)});
  function run(){
    var v=norm(q.value.trim());x.hidden=!v;var any=false;
    list.forEach(function(c){var ok=!v||v.split(/\s+/).every(function(w){return c.txt.indexOf(w)>-1});c.el.classList.toggle('svchide',!ok);if(ok)any=true});
    document.querySelectorAll('.pblock').forEach(function(b){var vis=b.querySelector('.pk:not(.svchide)');b.classList.toggle('svchide',!!v&&!vis)});
    document.body.classList.toggle('svcsearching',!!v);none.hidden=!v||any;
  }
  q.addEventListener('input',run);x.addEventListener('click',function(){q.value='';run();q.focus()});
}

/* ---------- focus view: pricing.html?s=<id> ---------- */
var sid=new URLSearchParams(location.search).get('s');
if(!sid)return;
var hit=list.filter(function(c){return c.id===sid})[0];
if(!hit){var h2=list.filter(function(c){return sid.indexOf(c.id)===0||c.id.indexOf(sid)===0})[0];hit=h2}
if(!hit)return;
var sec=document.createElement('section');sec.className='svcfocus';
var clone=hit.el.cloneNode(true);clone.removeAttribute('id');clone.classList.remove('svchide');clone.classList.add('in');clone.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')});
var old=clone.querySelector('.svclink');if(old)old.remove();
function waText(){return T({en:'Hello! I am interested in the service: ',az:'Salam! Bu xidmətlə maraqlanıram: ',tr:'Merhaba! Bu hizmetle ilgileniyorum: ',ru:'Здравствуйте! Меня интересует услуга: '})+titleText(hit.h3)+'\n'+url(hit.id)}
function sp2(o){return '<span class="en">'+o.en+'</span><span class="az">'+o.az+'</span><span class="tr">'+o.tr+'</span><span class="ru">'+o.ru+'</span>'}
var grp=hit.block.querySelector('.head h2');
sec.innerHTML='<div class="wrap"><a class="svcback" href="pricing.html">← '+sp2({en:'All prices',az:'Bütün qiymətlər',tr:'Tüm fiyatlar',ru:'Все цены'})+'</a>'+(grp?'<p class="svcgrp">'+grp.innerHTML+'</p>':'')+'<div class="svcone pks one"></div><div class="svcact"><a class="btn btn-sun" id="svcwa" target="_blank" rel="noopener">'+sp2({en:'Order on WhatsApp',az:'WhatsApp-da sifariş et',tr:'WhatsApp’tan sipariş ver',ru:'Заказать в WhatsApp'})+'</a><button type="button" class="btn btn-line" id="svcsh">'+sp2({en:'Copy link',az:'Linki kopyala',tr:'Linki kopyala',ru:'Скопировать ссылку'})+'</button></div></div>';
sec.querySelector('.svcone').appendChild(clone);
var hdr=document.querySelector('header');hdr.parentNode.insertBefore(sec,hdr.nextSibling);
document.body.classList.add('svcfocused');
function setWa(){document.getElementById('svcwa').href='https://wa.me/'+WA+'?text='+encodeURIComponent(waText())}
setWa();document.addEventListener('langchange',setWa);
var sb=document.getElementById('svcsh');sb.addEventListener('click',function(){share(hit.id,hit.h3,sb)});
var t0=document.title;function setT(){document.title=titleText(hit.h3)+' – ecommerceglob'}setT();document.addEventListener('langchange',setT);
window.scrollTo(0,0);
})();
