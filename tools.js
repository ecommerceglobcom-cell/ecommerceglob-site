/* ecommerceglob – pocket handbook tools */
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
if(!$('pf'))return;
var WA='https://wa.me/994516996563';
function L(en,az,tr,ru){return '<span class="en">'+en+'</span><span class="az">'+az+'</span><span class="tr">'+tr+'</span><span class="ru">'+ru+'</span>'}
function lg(){return document.documentElement.dataset.l||'az'}
function pick(o){return o[lg()]||o.az}
function n(id){var v=parseFloat(($(id)||{}).value);return isFinite(v)?v:0}
function m(x){var s=Math.abs(x).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});return (x<0?'−$':'$')+s}
function pc(x){return isFinite(x)?(Math.round(x*10)/10)+'%':'—'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var store={get:function(k,d){try{var v=localStorage.getItem('eg-'+k);return v?JSON.parse(v):d}catch(e){return d}},set:function(k,v){try{localStorage.setItem('eg-'+k,JSON.stringify(v))}catch(e){}}};
function row(label,val,cls){return '<div class="rr'+(cls?' '+cls:'')+'"><span>'+label+'</span><b>'+val+'</b></div>'}
function cta(text,href,ext){return '<a class="rcta" href="'+href+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+text+' →</a>'}

/* ---------- tabs ---------- */
var panes=document.querySelectorAll('.apane'),tabs=document.querySelectorAll('.atabs button');
function show(p){panes.forEach(function(x){x.hidden=x.dataset.p!==p});tabs.forEach(function(b){b.setAttribute('aria-selected',b.dataset.t===p?'true':'false')});store.set('tab',p)}
tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t);history.replaceState(null,'','#'+b.dataset.t)})});
function fromHash(){var h=location.hash.slice(1);if(h==='chk'){show('guide');return}if(['today','book','work','msg','calc','rem','guide'].indexOf(h)>-1){show(h);return}
  if(h.indexOf('t-')===0){show('calc');var el=$(h);if(el)setTimeout(function(){el.scrollIntoView({behavior:'smooth',block:'start'})},50);return}
  show(store.get('tab','today'))}
window.addEventListener('hashchange',fromHash);fromHash();

/* ---------- profit ---------- */
var P={
 amazon:{pct:15,fix:0,note:L('Plus the Professional plan $39.99/month (or $0.99 per item). Enter the FBA fee or your own shipping in “Your shipping”. 8% applies under $15 in some categories.','Üstəgəl Professional plan aylıq $39.99 (və ya hər məhsula $0.99). FBA haqqını və ya öz çatdırılmanızı “Sizin çatdırılma” xanasına yazın. Bəzi kateqoriyalarda $15-a qədər 8% tətbiq olunur.','Artı Professional plan aylık 39,99 $ (ya da ürün başına 0,99 $). FBA ücretini ya da kendi kargonuzu “Sizin kargo” alanına yazın. Bazı kategorilerde 15 $ altı %8 uygulanır.','Плюс тариф Professional $39.99/мес. (или $0.99 за товар). Сбор FBA или свою доставку укажите в поле «Ваша доставка». В некоторых категориях до $15 – 8%.'),
   cta:[L('Start on Amazon: seller account + training','Amazon-a başlayın: satıcı hesabı + təlim','Amazon\'a başlayın: satıcı hesabı + eğitim','Старт на Amazon: аккаунт продавца + обучение'),'pricing.html#ecom']},
 etsy:{pct:9.5,fix:0.45,note:L('6.5% transaction + 3% + $0.25 payment processing + $0.20 listing (US). Offsite Ads can add 12–15% on some sales.','6.5% satış + 3% + $0.25 ödəniş + $0.20 elan (ABŞ). Offsite Ads bəzi satışlara 12–15% əlavə edə bilər.','%6,5 işlem + %3 + 0,25 $ ödeme + 0,20 $ ilan (ABD). Offsite Ads bazı satışlara %12–15 ekleyebilir.','6.5% транзакция + 3% + $0.25 платёж + $0.20 за объявление (США). Offsite Ads может добавить 12–15% к части продаж.'),
   cta:[L('Sell on Etsy with a US company and payment account','Etsy-də ABŞ şirkəti və ödəniş hesabı ilə satın','Etsy\'de ABD şirketi ve ödeme hesabıyla satın','Продавайте на Etsy с компанией в США и платёжным счётом'),'pricing.html#llc']},
 ebay:{pct:13.6,fix:0.40,note:L('Most categories: 13.6% of the total + $0.40 per order ($0.30 if the order is $10 or less). +1.65% for international buyers.','Əksər kateqoriyalar: ümumi məbləğin 13.6%-i + sifarişə $0.40 (sifariş $10 və az olarsa $0.30). Xarici alıcılar üçün +1.65%.','Çoğu kategori: toplamın %13,6\'sı + sipariş başına 0,40 $ (10 $ ve altı siparişte 0,30 $). Yurt dışı alıcılar için +%1,65.','Большинство категорий: 13.6% от суммы + $0.40 за заказ ($0.30 при заказе до $10). +1.65% для иностранных покупателей.'),
   cta:[L('Sell on eBay with a US company and Payoneer','eBay-də ABŞ şirkəti və Payoneer ilə satın','eBay\'de ABD şirketi ve Payoneer ile satın','Продавайте на eBay с компанией в США и Payoneer'),'pricing.html#llc']},
 shopify:{pct:2.9,fix:0.30,note:L('Shopify Payments on Basic. Plus the plan: $39/month (monthly) or $29/month (yearly). Using another payment provider adds 2%.','Basic planında Shopify Payments. Üstəgəl plan: aylıq $39 (aylıq ödəniş) və ya $29 (illik). Başqa ödəniş sistemi istifadə etsəniz +2%.','Basic planda Shopify Payments. Artı plan: aylık 39 $ (aylık) ya da 29 $ (yıllık). Başka ödeme sağlayıcısı kullanırsanız +%2.','Shopify Payments на Basic. Плюс тариф: $39/мес. (помесячно) или $29/мес. (за год). Другой платёжный провайдер – +2%.'),
   cta:[L('We set up your Shopify store and payments','Shopify mağazanızı və ödənişləri biz qururuq','Shopify mağazanızı ve ödemeleri biz kuruyoruz','Мы настроим ваш магазин Shopify и платежи'),'pricing.html#ecom']},
 tiktok:{pct:6,fix:0,note:L('Referral fee 6% in most US categories, charged on price + buyer shipping. Some sellers report 8% since August 2026 – check your Seller Center. Creator commission is extra.','ABŞ-ın əksər kateqoriyalarında 6% komissiya, qiymət + alıcının çatdırılmasından tutulur. Bəzi satıcılar 2026-cı ilin avqustundan 8% bildirir – Seller Center-də yoxlayın. Bloqer komissiyası ayrıcadır.','ABD\'nin çoğu kategorisinde %6 komisyon, fiyat + alıcı kargosu üzerinden. Bazı satıcılar Ağustos 2026\'dan beri %8 bildiriyor – Seller Center\'ı kontrol edin. İçerik üretici komisyonu ayrıdır.','Комиссия 6% в большинстве категорий США, с цены + доставки покупателя. Некоторые продавцы сообщают о 8% с августа 2026 – проверьте Seller Center. Комиссия блогерам – отдельно.'),
   cta:[L('Sell on TikTok Shop with a US company','TikTok Shop-da ABŞ şirkəti ilə satın','TikTok Shop\'ta ABD şirketiyle satın','Продавайте в TikTok Shop с компанией в США'),'pricing.html#llc']},
 walmart:{pct:15,fix:0,note:L('15% in most categories (6–20% by category), no monthly fee. Walmart requires approval and a US company.','Əksər kateqoriyalarda 15% (kateqoriyaya görə 6–20%), aylıq ödəniş yoxdur. Walmart təsdiq və ABŞ şirkəti tələb edir.','Çoğu kategoride %15 (kategoriye göre %6–20), aylık ücret yok. Walmart onay ve ABD şirketi ister.','15% в большинстве категорий (6–20%), без абонплаты. Walmart требует одобрения и компании в США.'),
   cta:[L('Walmart needs a US company – we open it','Walmart üçün ABŞ şirkəti lazımdır – biz açırıq','Walmart için ABD şirketi gerekir – biz açıyoruz','Для Walmart нужна компания в США – мы откроем'),'pricing.html#llc']}
};
var cur=store.get('plat','amazon');
function setPlat(p,keep){cur=P[p]?p:'amazon';store.set('plat',cur);document.querySelectorAll('#pf button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.p===cur?'true':'false')});
  if(!keep){$('p_pct').value=P[cur].pct;$('p_fix').value=P[cur].fix.toFixed(2)}$('p_note').innerHTML=P[cur].note;calcProfit()}
document.querySelectorAll('#pf button').forEach(function(b){b.addEventListener('click',function(){setPlat(b.dataset.p)})});
function calcProfit(){
  var pr=n('p_price'),si=n('p_shipin'),c=n('p_cost'),sh=n('p_ship'),ad=n('p_ads'),ot=n('p_oth'),pct=n('p_pct')/100,fx=n('p_fix'),tg=n('p_target')/100;
  var rev=pr+si,fee=rev*pct+fx,costs=c+sh+ad+ot,profit=rev-fee-costs,margin=rev>0?profit/rev*100:NaN,roi=(c+sh+ot)>0?profit/(c+sh+ot)*100:NaN;
  var be=(costs+fx-si*(1-pct))/(1-pct),tp=(1-pct-tg)>0?(costs+fx)/(1-pct-tg)-si:NaN;
  var cls=profit<0?'bad':(margin<15?'mid':'good');
  var h='<div class="hbig '+cls+'"><small>'+L('Profit per sale','Bir satışdan mənfəət','Satış başına kâr','Прибыль с продажи')+'</small><strong>'+m(profit)+'</strong><em>'+L('margin','marja','marj','маржа')+' '+pc(margin)+' · ROI '+pc(roi)+'</em></div>';
  h+=row(L('Buyer pays','Alıcı ödəyir','Alıcı öder','Платит покупатель'),m(rev));
  h+=row(L('Platform fees','Platforma komissiyası','Platform komisyonu','Комиссия площадки'),'−'+m(fee).replace('−',''));
  h+=row(L('Your costs','Sizin xərcləriniz','Masraflarınız','Ваши расходы'),'−'+m(costs).replace('−',''));
  h+=row(L('Break-even price','Zərərsiz qiymət','Başa baş fiyat','Цена безубыточности'),m(Math.max(be,0)),'hl');
  h+=row(L('Price for','Qiymət, marja','Fiyat, marj','Цена для маржи')+' '+n('p_target')+'%',isFinite(tp)?m(tp):'—','hl');
  if(profit<0)h+='<p class="rwarn">'+L('You lose money on each sale. Raise the price, cut costs or choose another product.','Hər satışdan zərər edirsiniz. Qiyməti qaldırın, xərcləri azaldın və ya başqa məhsul seçin.','Her satıştan zarar ediyorsunuz. Fiyatı artırın, maliyeti düşürün ya da başka ürün seçin.','Вы теряете деньги на каждой продаже. Поднимите цену, снизьте расходы или выберите другой товар.')+'</p>';
  else if(margin<15)h+='<p class="rwarn mid">'+L('Margin under 15% leaves little room for returns and price changes.','15%-dən aşağı marja qaytarmalar və qiymət dəyişiklikləri üçün az yer saxlayır.','%15\'in altındaki marj iadeler ve fiyat değişiklikleri için az yer bırakır.','Маржа ниже 15% оставляет мало запаса на возвраты и изменения цен.')+'</p>';
  h+=cta(P[cur].cta[0],P[cur].cta[1]);
  $('p_res').innerHTML=h}
['p_price','p_shipin','p_cost','p_ship','p_ads','p_oth','p_pct','p_fix','p_target'].forEach(function(id){$(id).addEventListener('input',calcProfit)});
setPlat(cur);

/* ---------- ads ---------- */
function calcAds(){var pr=n('a_price'),c=n('a_cost'),sp=n('a_spend'),o=n('a_orders');var gp=pr-c;
  var h='';if(gp<=0){h='<p class="rwarn">'+L('No profit before ads – ads cannot pay off at this price.','Reklamdan əvvəl mənfəət yoxdur – bu qiymətlə reklam özünü ödəməz.','Reklamdan önce kâr yok – bu fiyatla reklam kendini ödemez.','Нет прибыли до рекламы – при такой цене реклама не окупится.')+'</p>';$('a_res').innerHTML=h;return}
  h+='<div class="hbig good"><small>'+L('Max you can pay for one sale','Bir satışa ödəyə biləcəyiniz maksimum','Bir satış için ödeyebileceğiniz azami','Максимум за одну продажу')+'</small><strong>'+m(gp)+'</strong><em>'+L('break-even ROAS','zərərsiz ROAS','başa baş ROAS','безубыточный ROAS')+' '+(pr/gp).toFixed(2)+'</em></div>';
  if(sp>0&&o>0){var cpa=sp/o,roas=o*pr/sp,net=o*gp-sp;h+=row(L('Your cost per sale (CPA)','Sizin bir satış qiymətiniz (CPA)','Satış başına maliyetiniz (CPA)','Ваша цена продажи (CPA)'),m(cpa));h+=row(L('Your ROAS','Sizin ROAS','ROAS\'ınız','Ваш ROAS'),roas.toFixed(2));h+=row(L('Net result from ads','Reklamdan xalis nəticə','Reklamdan net sonuç','Чистый результат рекламы'),m(net),net<0?'neg':'hl');
    h+='<p class="rwarn '+(net<0?'':'ok')+'">'+(net<0?L('Ads are losing money. Improve the product page or creatives, or lower the bid.','Reklam zərər edir. Məhsul səhifəsini və ya reklam materiallarını yaxşılaşdırın, ya da təklifi azaldın.','Reklam zarar ediyor. Ürün sayfasını ya da kreatifleri iyileştirin veya teklifi düşürün.','Реклама убыточна. Улучшите страницу товара или креативы, либо снизьте ставку.'):L('Ads are profitable – you can scale carefully.','Reklam gəlirlidir – ehtiyatla artıra bilərsiniz.','Reklam kârlı – dikkatlice büyütebilirsiniz.','Реклама прибыльна – можно аккуратно масштабировать.'))+'</p>'}
  h+=cta(L('Ads set up by our partner 360AdWorks (Google Premier Partner)','Reklamı tərəfdaşımız 360AdWorks (Google Premier Partner) qurur','Reklamı iş ortağımız 360AdWorks (Google Premier Partner) kurar','Рекламу настроит наш партнёр 360AdWorks (Google Premier Partner)'),WA+'?text='+encodeURIComponent('Salam! Reklam xidməti (Google, YouTube, sosial media) ilə maraqlanıram.'),true);
  $('a_res').innerHTML=h}
['a_price','a_cost','a_spend','a_orders'].forEach(function(id){$(id).addEventListener('input',calcAds)});calcAds();

/* ---------- shipping ---------- */
function calcShip(){var l=n('s_l'),w=n('s_w'),h0=n('s_h'),kg=n('s_kg'),q=Math.max(1,Math.round(n('s_n'))),dv=parseFloat($('s_div').value)||5000;
  var vol=l*w*h0/dv,cbm=l*w*h0/1e6,chg=Math.max(vol,kg);var h='<div class="hbig"><small>'+L('Chargeable weight (all boxes)','Hesablanan çəki (bütün qutular)','Ücretlendirilen ağırlık (tüm koliler)','Оплачиваемый вес (все коробки)')+'</small><strong>'+(chg*q).toFixed(1)+' kg</strong><em>'+(vol>kg?L('volumetric weight is bigger','həcm çəkisi böyükdür','hacimsel ağırlık daha büyük','объёмный вес больше'):L('real weight is bigger','real çəki böyükdür','gerçek ağırlık daha büyük','реальный вес больше'))+'</em></div>';
  h+=row(L('Volumetric weight per box','Bir qutunun həcm çəkisi','Koli başına hacimsel ağırlık','Объёмный вес коробки'),vol.toFixed(2)+' kg');h+=row(L('Real weight, all boxes','Real çəki, bütün qutular','Gerçek ağırlık, tüm koliler','Реальный вес, все коробки'),(kg*q).toFixed(1)+' kg');h+=row('CBM ('+L('sea freight','dəniz yükü','deniz yükü','морем')+')',(cbm*q).toFixed(3)+' m³','hl');
  if(cbm*q<1)h+='<p class="fnote">'+L('Under 1 m³ sea freight is usually billed as 1 CBM minimum.','1 m³-dən az dəniz yükü adətən minimum 1 CBM kimi hesablanır.','1 m³ altı deniz yükü genelde minimum 1 CBM olarak ücretlendirilir.','Морской груз меньше 1 м³ обычно считается как минимум 1 CBM.')+'</p>';
  h+=cta(L('Product sourcing and shipping from China – ask us','Çindən məhsul tədarükü və çatdırılma – bizdən soruşun','Çin\'den ürün tedariki ve kargo – bize sorun','Закупка и доставка из Китая – спросите нас'),'pricing.html#ecom');$('s_res').innerHTML=h}
['s_l','s_w','s_h','s_kg','s_n','s_div'].forEach(function(id){$(id).addEventListener('input',calcShip)});calcShip();

/* ---------- landed cost ---------- */
function calcLand(){var u=n('l_unit'),q=Math.max(1,n('l_qty')),sh=n('l_ship'),d=n('l_duty')/100,o=n('l_oth');var goods=u*q,duty=goods*d,tot=goods+sh+duty+o,per=tot/q;
  var h='<div class="hbig"><small>'+L('Real cost per unit','Bir ədədin real dəyəri','Birim başına gerçek maliyet','Реальная стоимость единицы')+'</small><strong>'+m(per)+'</strong><em>'+L('purchase price was','alış qiyməti idi','alış fiyatı','цена закупки')+' '+m(u)+' (+'+pc(u>0?(per/u-1)*100:0)+')</em></div>';
  h+=row(L('Goods','Mal','Mal','Товар'),m(goods));h+=row(L('Shipping','Çatdırılma','Kargo','Доставка'),m(sh));h+=row(L('Customs duty (on goods value)','Gömrük rüsumu (mal dəyərindən)','Gümrük vergisi (mal değeri üzerinden)','Пошлина (от стоимости товара)'),m(duty));h+=row(L('Other','Digər','Diğer','Прочее'),m(o));h+=row(L('Total','Cəmi','Toplam','Итого'),m(tot),'hl');
  h+='<p class="fnote">'+L('Use this number as “Product cost” in the profit calculator.','Bu rəqəmi mənfəət kalkulyatorunda “Məhsulun alış qiyməti” kimi istifadə edin.','Bu rakamı kâr hesaplayıcıda “Ürün maliyeti” olarak kullanın.','Используйте это число как «Себестоимость» в калькуляторе прибыли.')+' <button type="button" class="lnk" id="l_use">'+L('Use it','İstifadə et','Kullan','Использовать')+'</button></p>';
  h+=cta(L('Sourcing from China with quality check – ask us','Keyfiyyət yoxlaması ilə Çindən tədarük – bizdən soruşun','Kalite kontrollü Çin tedariki – bize sorun','Закупка в Китае с проверкой качества – спросите нас'),'pricing.html#ecom');$('l_res').innerHTML=h;
  $('l_use').onclick=function(){$('p_cost').value=per.toFixed(2);calcProfit();$('t-profit').scrollIntoView({behavior:'smooth'})}}
['l_unit','l_qty','l_ship','l_duty','l_oth'].forEach(function(id){$(id).addEventListener('input',calcLand)});calcLand();

/* ---------- stock ---------- */
var MON={az:['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'],tr:['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'],ru:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],en:['January','February','March','April','May','June','July','August','September','October','November','December']};
function fmtDate(d){var l=lg();var mm=(MON[l]||MON.az)[d.getMonth()];return l==='en'?d.getDate()+' '+mm+' '+d.getFullYear():d.getDate()+' '+mm+' '+d.getFullYear()}
function calcStock(){var dl=n('k_daily'),ld=n('k_lead'),sf=n('k_safe'),now=n('k_now');var h='';if(dl<=0){$('k_res').innerHTML='';return}
  var rop=Math.ceil(dl*(ld+sf)),days=Math.floor(now/dl),orderIn=Math.floor((now-rop)/dl),od=new Date();od.setDate(od.getDate()+Math.max(orderIn,0));
  var cls=orderIn<=0?'bad':(orderIn<7?'mid':'good');
  h+='<div class="hbig '+cls+'"><small>'+L('Order again','Yenidən sifariş verin','Yeniden sipariş verin','Дозаказать')+'</small><strong>'+(orderIn<=0?L('Now','İndi','Şimdi','Сейчас'):fmtDate(od))+'</strong><em>'+(orderIn>0?L('in','','','через')+' '+orderIn+' '+L('days','gün sonra','gün sonra','дн.'):L('stock is below the reorder point','stok yenidən sifariş həddindən aşağıdır','stok yeniden sipariş seviyesinin altında','запас ниже точки дозаказа'))+'</em></div>';
  h+=row(L('Reorder point','Yenidən sifariş həddi','Yeniden sipariş seviyesi','Точка дозаказа'),rop+' '+L('units','ədəd','adet','шт.'));h+=row(L('Stock lasts','Stok çatacaq','Stok yetecek','Запаса хватит'),days+' '+L('days','gün','gün','дн.'));h+=row(L('Suggested order (60 days of sales)','Tövsiyə olunan sifariş (60 günlük satış)','Önerilen sipariş (60 günlük satış)','Рекомендуемый заказ (продажи на 60 дней)'),Math.ceil(dl*60)+' '+L('units','ədəd','adet','шт.'),'hl');
  if(orderIn>0)h+='<button type="button" class="lnk" id="k_rem">'+L('Remind me on that day','O gün mənə xatırlat','O gün bana hatırlat','Напомнить в этот день')+'</button>';
  h+=cta(L('Learn to manage stock on Amazon – training','Amazon-da stok idarəsini öyrənin – təlim','Amazon\'da stok yönetimini öğrenin – eğitim','Научитесь управлять запасами на Amazon – обучение'),'pricing.html#ecom');$('k_res').innerHTML=h;
  var kb=$('k_rem');if(kb)kb.onclick=function(){show('rem');$('m_t').value=pick({az:'Stoku yenidən sifariş et',en:'Reorder stock',tr:'Stoku yeniden sipariş et',ru:'Дозаказать товар'});$('m_d').value=iso(od);$('m_r').value='';$('m_t').focus();window.scrollTo({top:$('m_t').getBoundingClientRect().top+scrollY-120,behavior:'smooth'})}}
['k_daily','k_lead','k_safe','k_now'].forEach(function(id){$(id).addEventListener('input',calcStock)});calcStock();

/* ---------- dates / ics ---------- */
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function ymd(d){return iso(d).replace(/-/g,'')}
function today(){var t=new Date();t.setHours(0,0,0,0);return t}
function nextYearly(mon,day,minYear){var t=today(),y=Math.max(t.getFullYear(),minYear);var d=new Date(y,mon,day);if(d<t)d=new Date(y+1,mon,day);return d}
function icsEsc(s){return String(s).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n')}
function icsFile(events,name){var out=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ecommerceglob//handbook//EN','CALSCALE:GREGORIAN'];var stamp=new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  events.forEach(function(e,i){out.push('BEGIN:VEVENT','UID:'+Date.now()+'-'+i+'@ecommerceglob.com','DTSTAMP:'+stamp);
    if(e.time){out.push('DTSTART:'+ymd(e.date)+'T'+e.time.replace(':','')+'00','DURATION:PT30M')}else{var e2=new Date(e.date);e2.setDate(e2.getDate()+1);out.push('DTSTART;VALUE=DATE:'+ymd(e.date),'DTEND;VALUE=DATE:'+ymd(e2))}
    if(e.rrule)out.push('RRULE:FREQ='+e.rrule);out.push('SUMMARY:'+icsEsc(e.title));if(e.desc)out.push('DESCRIPTION:'+icsEsc(e.desc));
    (e.alarms||['-P30D','-P7D']).forEach(function(a){out.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsEsc(e.title),'TRIGGER:'+a,'END:VALARM')});out.push('END:VEVENT')});
  out.push('END:VCALENDAR');var blob=new Blob([out.join('\r\n')],{type:'text/calendar;charset=utf-8'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name+'.ics';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
function gcal(e){var s,en;if(e.time){s=ymd(e.date)+'T'+e.time.replace(':','')+'00';var d2=new Date(e.date.getFullYear(),e.date.getMonth(),e.date.getDate(),+e.time.slice(0,2),+e.time.slice(3,5)+30);en=ymd(d2)+'T'+String(d2.getHours()).padStart(2,'0')+String(d2.getMinutes()).padStart(2,'0')+'00'}else{var e2=new Date(e.date);e2.setDate(e2.getDate()+1);s=ymd(e.date);en=ymd(e2)}
  var u='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(e.title)+'&dates='+s+'/'+en;if(e.desc)u+='&details='+encodeURIComponent(e.desc);if(e.rrule)u+='&recur='+encodeURIComponent('RRULE:FREQ='+e.rrule);
  try{u+='&ctz='+encodeURIComponent(Intl.DateTimeFormat().resolvedOptions().timeZone)}catch(x){}return u}
function daysLeft(d){return Math.round((d-today())/864e5)}
function leftTxt(d){var k=daysLeft(d);return k===0?L('today','bu gün','bugün','сегодня'):L(k+' days left',k+' gün qalıb',k+' gün kaldı','осталось '+k+' дн.')}

/* ---------- company deadlines ---------- */
var T={
 f5472:{az:'Form 5472 + 1120 (ABŞ vergi bəyannaməsi)',en:'Form 5472 + 1120 (US tax filing)',tr:'Form 5472 + 1120 (ABD vergi beyannamesi)',ru:'Form 5472 + 1120 (налоговая отчётность США)'},
 f1065:{az:'Form 1065 (ABŞ vergi bəyannaməsi, 2+ üzv)',en:'Form 1065 (US tax return, 2+ members)',tr:'Form 1065 (ABD vergi beyannamesi, 2+ üye)',ru:'Form 1065 (налоговая декларация США, 2+ участника)'},
 wy:{az:'Wyoming illik hesabatı (min. $60)',en:'Wyoming annual report (min. $60)',tr:'Wyoming yıllık raporu (min. 60 $)',ru:'Годовой отчёт Wyoming (мин. $60)'},
 fl:{az:'Florida illik hesabatı ($138.75)',en:'Florida annual report ($138.75)',tr:'Florida yıllık raporu (138,75 $)',ru:'Годовой отчёт Florida ($138.75)'},
 de:{az:'Delaware illik vergisi ($300)',en:'Delaware annual tax ($300)',tr:'Delaware yıllık vergisi (300 $)',ru:'Ежегодный налог Delaware ($300)'},
 tx:{az:'Texas franchise tax hesabatı',en:'Texas franchise tax report',tr:'Texas franchise tax raporu',ru:'Отчёт Texas franchise tax'},
 ra:{az:'Registered agent yenilənməsi',en:'Registered agent renewal',tr:'Kayıtlı acente yenilemesi',ru:'Продление registered agent'},
 uaelic:{az:'Dubay lisenziyasının yenilənməsi',en:'Dubai licence renewal',tr:'Dubai lisans yenilemesi',ru:'Продление лицензии в Дубае'},
 uaect:{az:'BƏƏ korporativ vergi bəyannaməsi',en:'UAE corporate tax return',tr:'BAE kurumlar vergisi beyannamesi',ru:'Декларация по корпоративному налогу ОАЭ'}
};
function deadlines(){var st=$('r_st').value,dv=$('r_date').value,mem=$('r_mem').value;$('r_memw').hidden=st==='UAE';var out=[],notes=[];
  if(!dv){$('r_list').innerHTML='<p class="fnote">'+L('Enter the formation date.','Qeydiyyat tarixini daxil edin.','Kuruluş tarihini girin.','Укажите дату регистрации.')+'</p>';$('r_act').hidden=true;return[]}
  var f=new Date(dv+'T00:00:00'),fy=f.getFullYear(),fm=f.getMonth(),fd=f.getDate();
  if(st==='UAE'){out.push({k:'uaelic',date:nextYearly(fm,fd,fy+1),rr:'YEARLY'});out.push({k:'uaect',date:nextYearly(8,30,fy+1),rr:'YEARLY',note:L('If your financial year is the calendar year: 9 months after year end.','Maliyyə iliniz təqvim ilidirsə: il bitəndən 9 ay sonra.','Mali yılınız takvim yılıysa: yıl sonundan 9 ay sonra.','Если финансовый год = календарный: через 9 месяцев после конца года.')})}
  else{out.push(mem==='1'?{k:'f5472',date:nextYearly(3,15,fy+1),rr:'YEARLY',note:L('Foreign-owned single-member LLC. Penalty for missing it starts at $25,000.','Xarici sahibli tək üzvlü LLC. Gecikmə cəriməsi $25,000-dan başlayır.','Yabancı sahipli tek üyeli LLC. Kaçırma cezası 25.000 $\'dan başlar.','LLC с одним иностранным владельцем. Штраф за пропуск – от $25 000.')}:{k:'f1065',date:nextYearly(2,15,fy+1),rr:'YEARLY'});
    if(st==='WY')out.push({k:'wy',date:nextYearly(fm,1,fy+1),rr:'YEARLY'});
    if(st==='FL')out.push({k:'fl',date:nextYearly(4,1,fy+1),rr:'YEARLY'});
    if(st==='DE')out.push({k:'de',date:nextYearly(5,1,fy+1),rr:'YEARLY'});
    if(st==='TX')out.push({k:'tx',date:nextYearly(4,15,fy+1),rr:'YEARLY'});
    out.push({k:'ra',date:nextYearly(fm,fd,fy+1),rr:'YEARLY'});
    if(st==='NM')notes.push(L('New Mexico has no yearly state report for LLCs.','New Mexico-da LLC üçün illik ştat hesabatı yoxdur.','New Mexico\'da LLC için yıllık eyalet raporu yok.','В New Mexico нет ежегодного отчёта штата для LLC.'));
    if(st==='OT')notes.push(L('Check your state’s annual report date – write to us and we will tell you.','Ştatınızın illik hesabat tarixini yoxlayın – bizə yazın, deyək.','Eyaletinizin yıllık rapor tarihini kontrol edin – bize yazın, söyleyelim.','Уточните дату годового отчёта вашего штата – напишите нам, подскажем.'))}
  out.sort(function(a,b){return a.date-b.date});
  var h=out.map(function(e){var k=daysLeft(e.date);var c=k<30?'bad':(k<90?'mid':'');var t=T[e.k];
    return '<div class="dr '+c+'"><div><b>'+L(t.en,t.az,t.tr,t.ru)+'</b><small>'+fmtDate(e.date)+' · '+leftTxt(e.date)+'</small>'+(e.note?'<small class="nt">'+e.note+'</small>':'')+'</div><a class="gc" target="_blank" rel="noopener" data-i="'+out.indexOf(e)+'">Google</a></div>'}).join('')+notes.map(function(x){return '<p class="fnote">'+x+'</p>'}).join('');
  $('r_list').innerHTML=h;$('r_act').hidden=false;
  $('r_list').querySelectorAll('.gc').forEach(function(a){var e=out[+a.dataset.i];a.href=gcal({title:pick(T[e.k]),date:e.date,rrule:e.rr,desc:'ecommerceglob.com'})});
  store.set('co',{st:st,d:dv,m:mem});return out}
var co=store.get('co',null);if(co){$('r_st').value=co.st;$('r_date').value=co.d;$('r_mem').value=co.m}
['r_st','r_date','r_mem'].forEach(function(id){$(id).addEventListener('input',deadlines);$(id).addEventListener('change',deadlines)});deadlines();
$('r_ics').addEventListener('click',function(){var out=deadlines();icsFile(out.map(function(e){return{title:pick(T[e.k]),date:e.date,rrule:e.rr,desc:pick({az:'ecommerceglob – bizə həvalə edin: wa.me/994516996563',en:'ecommerceglob – let us file it: wa.me/994516996563',tr:'ecommerceglob – bize bırakın: wa.me/994516996563',ru:'ecommerceglob – поручите нам: wa.me/994516996563'})}}),'ecommerceglob-deadlines')});

/* ---------- my reminders ---------- */
var Q=[
 {t:{az:'Amazon abunə ödənişi ($39.99)',en:'Amazon subscription ($39.99)',tr:'Amazon abonelik ödemesi (39,99 $)',ru:'Подписка Amazon ($39.99)'},r:'MONTHLY',lab:L('Amazon fee','Amazon abunəsi','Amazon aboneliği','Подписка Amazon')},
 {t:{az:'Stoku yoxla',en:'Check stock',tr:'Stoku kontrol et',ru:'Проверить остатки'},r:'WEEKLY',lab:L('Stock','Stok','Stok','Остатки')},
 {t:{az:'Reklam nəticələrinə bax',en:'Review ad results',tr:'Reklam sonuçlarına bak',ru:'Проверить рекламу'},r:'WEEKLY',lab:L('Ads','Reklam','Reklam','Реклама')},
 {t:{az:'Müştəriyə zəng et / yaz',en:'Call / message the customer',tr:'Müşteriyi ara / yaz',ru:'Позвонить / написать клиенту'},r:'',lab:L('Customer','Müştəri','Müşteri','Клиент')},
 {t:{az:'Təchizatçıya ödəniş',en:'Pay the supplier',tr:'Tedarikçiye ödeme',ru:'Оплатить поставщику'},r:'',lab:L('Supplier','Təchizatçı','Tedarikçi','Поставщик')},
 {t:{az:'Shopify abunə ödənişi',en:'Shopify subscription',tr:'Shopify abonelik ödemesi',ru:'Подписка Shopify'},r:'MONTHLY',lab:L('Shopify fee','Shopify abunəsi','Shopify aboneliği','Подписка Shopify')}
];
$('q_btns').innerHTML=Q.map(function(q,i){return '<button type="button" data-q="'+i+'">+ '+q.lab+'</button>'}).join('');
$('q_btns').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var q=Q[+b.dataset.q];$('m_t').value=pick(q.t);$('m_r').value=q.r;if(!$('m_d').value)$('m_d').value=iso(new Date());$('m_t').focus()});
var R=store.get('rem',[]);
var RL={WEEKLY:L('every week','hər həftə','her hafta','каждую неделю'),MONTHLY:L('every month','hər ay','her ay','каждый месяц'),YEARLY:L('every year','hər il','her yıl','каждый год')};
function drawR(){drawHist();if(!R.length){$('m_list').innerHTML='<p class="fnote">'+L('No reminders yet.','Hələ xatırlatma yoxdur.','Henüz hatırlatma yok.','Пока нет напоминаний.')+'</p>';return}
  R.sort(function(a,b){return (a.d+a.h).localeCompare(b.d+b.h)});
  $('m_list').innerHTML=R.map(function(r,i){var d=new Date(r.d+'T00:00:00');var k=daysLeft(d);var c=k<0&&!r.r?'past':(k<=1?'bad':(k<7?'mid':''));
    return '<div class="dr '+c+'"><div><b>'+esc(r.t)+'</b><small>'+fmtDate(d)+' · '+r.h+(r.r?' · '+RL[r.r]:'')+'</small></div><span class="ra"><button type="button" class="gc ok" data-done="'+i+'" title="Done">✓</button><select class="snz" data-snz="'+i+'"><option value="">⏰</option><option value="1">+1 '+pick({az:'gün',en:'day',tr:'gün',ru:'день'})+'</option><option value="3">+3 '+pick({az:'gün',en:'days',tr:'gün',ru:'дня'})+'</option><option value="7">+1 '+pick({az:'həftə',en:'week',tr:'hafta',ru:'неделя'})+'</option></select><a class="gc" target="_blank" rel="noopener" data-i="'+i+'">Google</a><button type="button" class="gc" data-ics="'+i+'">.ics</button><button type="button" class="del" data-del="'+i+'" aria-label="Delete">×</button></span></div>'}).join('');
  $('m_list').querySelectorAll('a.gc').forEach(function(a){var r=R[+a.dataset.i];a.href=gcal({title:r.t,date:new Date(r.d+'T00:00:00'),time:r.h,rrule:r.r})})}
$('m_list').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.done!=null){var r=R[+b.dataset.done];var H=store.get('remh',[]);H.unshift({t:r.t,d:r.d,at:iso(new Date())});store.set('remh',H.slice(0,50));
    if(r.r){var d=new Date(r.d+'T00:00:00');do{if(r.r==='WEEKLY')d.setDate(d.getDate()+7);else if(r.r==='MONTHLY')d.setMonth(d.getMonth()+1);else d.setFullYear(d.getFullYear()+1)}while(d<today());r.d=iso(d)}else R.splice(+b.dataset.done,1);
    store.set('rem',R);drawR();return}
  if(b.dataset.del!=null){R.splice(+b.dataset.del,1);store.set('rem',R);drawR()}
  if(b.dataset.ics!=null){var r=R[+b.dataset.ics];icsFile([{title:r.t,date:new Date(r.d+'T00:00:00'),time:r.h,rrule:r.r,alarms:['-PT15M','PT0M']}],'reminder')}});
$('m_add').addEventListener('click',function(){var t=$('m_t').value.trim(),d=$('m_d').value;if(!t||!d){($('m_t').value.trim()?$('m_d'):$('m_t')).focus();return}
  R.push({t:t,d:d,h:$('m_h').value||'10:00',r:$('m_r').value});store.set('rem',R);$('m_t').value='';drawR()});
$('m_list').addEventListener('change',function(e){var s=e.target.closest('.snz');if(!s||!s.value)return;var r=R[+s.dataset.snz];var d=new Date(Math.max(new Date(r.d+'T00:00:00'),today()));d.setDate(d.getDate()+(+s.value));r.d=iso(d);store.set('rem',R);drawR();if(typeof drawToday==='function')try{drawToday()}catch(x){}});
function drawHist(){var H=store.get('remh',[]);$('m_hc').textContent=H.length||'';$('m_hist').innerHTML=H.length?H.map(function(h){return '<div class="dr past"><div><b>✓ '+esc(h.t)+'</b><small>'+fmtDate(new Date(h.at+'T00:00:00'))+'</small></div></div>'}).join(''):''}
if(!$('m_d').value)$('m_d').value=iso(new Date());
drawR();

/* ---------- checklists ---------- */
var C=store.get('chk',{});
function cnt(){document.querySelectorAll('details.ck').forEach(function(d){var all=d.querySelectorAll('input'),on=d.querySelectorAll('input:checked');d.querySelector('.cnt').textContent=on.length+'/'+all.length;d.classList.toggle('done',on.length===all.length)})}
document.querySelectorAll('details.ck input').forEach(function(i){i.checked=!!C[i.dataset.c];i.addEventListener('change',function(){if(i.checked)C[i.dataset.c]=1;else delete C[i.dataset.c];store.set('chk',C);cnt()})});cnt();

function opts(){document.querySelectorAll('option[data-t]').forEach(function(o){try{o.textContent=JSON.parse(o.dataset.t)[lg()]}catch(e){}})}opts();
document.addEventListener('langchange',function(){opts();calcStock();deadlines();drawR()});


/* ---------- ledger ---------- */
var B=store.get('book',[]),btype='s',bm=new Date();bm.setDate(1);
var PL={other:{az:'Digər',en:'Other',tr:'Diğer',ru:'Другое'}};
var CAT={goods:{az:'Məhsul alışı',en:'Goods purchase',tr:'Ürün alımı',ru:'Закупка товара'},ship:{az:'Çatdırılma',en:'Shipping',tr:'Kargo',ru:'Доставка'},ads:{az:'Reklam',en:'Ads',tr:'Reklam',ru:'Реклама'},fees:{az:'Platforma haqqı',en:'Platform fees',tr:'Platform ücreti',ru:'Комиссии площадки'},soft:{az:'Abunə, proqram',en:'Subscriptions, software',tr:'Abonelik, yazılım',ru:'Подписки, сервисы'},comp:{az:'Şirkət, hesabatlar',en:'Company, filings',tr:'Şirket, bildirimler',ru:'Компания, отчётность'},other:{az:'Digər',en:'Other',tr:'Diğer',ru:'Другое'}};
var MS={az:['Yanvar','Fevral','Mart','Aprel','May','İyun','İyul','Avqust','Sentyabr','Oktyabr','Noyabr','Dekabr'],tr:MON.tr,ru:['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'],en:MON.en};
function ym(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}
function monthTot(key){var s=0,e=0;B.forEach(function(x){if(x.d.slice(0,7)===key){if(x.t==='s')s+=x.a;else e+=x.a}});return{s:s,e:e,p:s-e}}
function setType(t){btype=t;document.querySelectorAll('#b_type button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===t?'true':'false')});$('b_platw').hidden=t!=='s';$('b_qw').hidden=t!=='s';$('b_catw').hidden=t==='s'}
document.querySelectorAll('#b_type button').forEach(function(b){b.addEventListener('click',function(){setType(b.dataset.t)})});
$('b_d').value=iso(new Date());
$('b_add').addEventListener('click',function(){var a=parseFloat($('b_a').value);if(!(a>0)){$('b_a').focus();return}
  var e={id:Date.now(),t:btype,d:$('b_d').value||iso(new Date()),a:Math.round(a*100)/100,n:$('b_n').value.trim()};
  if(btype==='s'){e.p=$('b_plat').value;e.q=Math.max(1,parseInt($('b_q').value)||1)}else e.c=$('b_cat').value;
  B.push(e);store.set('book',B);$('b_a').value='';$('b_n').value='';$('b_q').value=1;$('b_ok').hidden=false;setTimeout(function(){$('b_ok').hidden=true},1500);
  var dd=new Date(e.d+'T00:00:00');bm=new Date(dd.getFullYear(),dd.getMonth(),1);drawBook();drawToday()});
$('b_prev').onclick=function(){bm=new Date(bm.getFullYear(),bm.getMonth()-1,1);drawBook()};
$('b_next').onclick=function(){bm=new Date(bm.getFullYear(),bm.getMonth()+1,1);drawBook()};
function bar(label,val,max,cls){return '<div class="hb"><span>'+label+'</span><i><b class="'+(cls||'')+'" style="width:'+(max>0?Math.max(2,val/max*100):0)+'%"></b></i><em>'+m(val)+'</em></div>'}
function drawBook(){var key=ym(bm),l=lg();$('b_mon').textContent=(MS[l]||MS.az)[bm.getMonth()]+' '+bm.getFullYear();
  var t=monthTot(key),pc2=t.s>0?t.p/t.s*100:NaN;
  $('b_sum').innerHTML='<div><small>'+L('Sales','Satış','Satış','Продажи')+'</small><b>'+m(t.s)+'</b></div><div><small>'+L('Expenses','Xərc','Gider','Расходы')+'</small><b>'+m(t.e)+'</b></div><div class="'+(t.p<0?'neg':'pos')+'"><small>'+L('Profit','Mənfəət','Kâr','Прибыль')+'</small><b>'+m(t.p)+'</b>'+(isFinite(pc2)?'<em>'+pc(pc2)+'</em>':'')+'</div>';
  // 6 month chart
  var ms=[],mx=1;for(var i=5;i>=0;i--){var d=new Date(bm.getFullYear(),bm.getMonth()-i,1),k=ym(d),v=monthTot(k);ms.push({d:d,v:v});mx=Math.max(mx,v.s,v.e)}
  $('b_chart').innerHTML=ms.map(function(x){return '<div class="bc'+(ym(x.d)===key?' cur':'')+'"><div class="bars"><i class="s" style="height:'+(x.v.s/mx*100)+'%"></i><i class="e" style="height:'+(x.v.e/mx*100)+'%"></i></div><b class="'+(x.v.p<0?'neg':'')+'">'+(x.v.p?m(x.v.p).replace('.00',''):'–')+'</b><small>'+(MS[l]||MS.az)[x.d.getMonth()].slice(0,3)+'</small></div>'}).join('')+'<p class="lgd"><i class="s"></i>'+L('sales','satış','satış','продажи')+' <i class="e"></i>'+L('expenses','xərc','gider','расходы')+'</p>';
  var rows=B.filter(function(x){return x.d.slice(0,7)===key});
  var pr={};rows.forEach(function(x){if(x.t==='s'){var k=x.n||pick(PL.other);pr[k]=pr[k]||{a:0,q:0};pr[k].a+=x.a;pr[k].q+=(x.q||1)}});
  var pa=Object.keys(pr).sort(function(a,b){return pr[b].a-pr[a].a}).slice(0,5),pm=pa.length?pr[pa[0]].a:0;
  $('b_top').innerHTML=pa.length?pa.map(function(k){return bar(esc(k)+' <small>×'+pr[k].q+'</small>',pr[k].a,pm,'s')}).join(''):'<p class="fnote">'+L('No sales this month.','Bu ay satış yoxdur.','Bu ay satış yok.','В этом месяце продаж нет.')+'</p>';
  var cs={};rows.forEach(function(x){if(x.t==='e'){cs[x.c]=(cs[x.c]||0)+x.a}});var ca=Object.keys(cs).sort(function(a,b){return cs[b]-cs[a]}),cm=ca.length?cs[ca[0]]:0;
  $('b_cats').innerHTML=ca.length?ca.map(function(k){var o=CAT[k]||CAT.other;return bar(L(o.en,o.az,o.tr,o.ru),cs[k],cm,'e')}).join(''):'<p class="fnote">'+L('No expenses this month.','Bu ay xərc yoxdur.','Bu ay gider yok.','В этом месяце расходов нет.')+'</p>';
  rows.sort(function(a,b){return b.d.localeCompare(a.d)||b.id-a.id});
  $('b_list').innerHTML=rows.length?rows.map(function(x){var o=x.t==='s'?null:(CAT[x.c]||CAT.other);var sub=x.t==='s'?(x.p==='other'?pick(PL.other):x.p)+(x.q>1?' · ×'+x.q:''):L(o.en,o.az,o.tr,o.ru);
    return '<div class="dr br '+(x.t==='s'?'sale':'exp')+'"><div><b>'+(x.t==='s'?'+':'−')+m(x.a).replace('−','')+'</b><small>'+fmtDate(new Date(x.d+'T00:00:00'))+' · '+sub+(x.n?' · '+esc(x.n):'')+'</small></div><button type="button" class="del" data-bdel="'+x.id+'" aria-label="Delete">×</button></div>'}).join(''):'<p class="fnote">'+L('No entries this month yet.','Bu ay hələ qeyd yoxdur.','Bu ay henüz kayıt yok.','В этом месяце записей ещё нет.')+'</p>';
  var names={};B.forEach(function(x){if(x.t==='s'&&x.n)names[x.n]=1});$('b_prods').innerHTML=Object.keys(names).slice(0,50).map(function(n){return '<option value="'+esc(n)+'">'}).join('')}
$('b_list').addEventListener('click',function(e){var b=e.target.closest('[data-bdel]');if(!b)return;B=B.filter(function(x){return String(x.id)!==b.dataset.bdel});store.set('book',B);drawBook();drawToday()});
function dl(name,text,type){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
$('b_csv').onclick=function(){var rows=[['Date','Type','Amount USD','Platform / Category','Quantity','Product / Note']];B.slice().sort(function(a,b){return a.d.localeCompare(b.d)}).forEach(function(x){rows.push([x.d,x.t==='s'?'Sale':'Expense',x.a.toFixed(2),x.t==='s'?x.p:(CAT[x.c]||CAT.other).en,x.q||'',x.n||''])});
  dl('ecommerceglob-ledger.csv','\ufeff'+rows.map(function(r){return r.map(function(c){c=String(c);return /[",;\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c}).join(',')}).join('\r\n'),'text/csv;charset=utf-8')};
$('b_bak').onclick=function(){var o={};['book','rem','remh','chk','co','goal','plat','ord','prod','cont','tpl','docs','subs','wsub','adlog','adbe','hm','imp','ideas','plan'].forEach(function(k){o[k]=store.get(k,null)});dl('ecommerceglob-backup-'+iso(new Date())+'.json',JSON.stringify({app:'ecommerceglob',v:1,data:o}),'application/json')};
$('b_res').onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var j=JSON.parse(r.result);if(j.app!=='ecommerceglob')throw 0;Object.keys(j.data).forEach(function(k){if(j.data[k]!=null)store.set(k,j.data[k])});location.reload()}catch(e){alert('?')}};r.readAsText(f)};
setType('s');drawBook();

/* ---------- today ---------- */
var TIPS=[
 L('Price with all fees included – use the profit calculator before you list a product.','Bütün komissiyaları nəzərə alıb qiymət qoyun – məhsulu satışa çıxarmazdan əvvəl mənfəət kalkulyatorundan istifadə edin.','Tüm komisyonları hesaba katarak fiyat belirleyin – ürünü listelemeden önce kâr hesaplayıcıyı kullanın.','Ставьте цену с учётом всех комиссий – перед публикацией товара воспользуйтесь калькулятором прибыли.'),
 L('Answer customer messages within 24 hours – it affects your account health.','Müştəri mesajlarına 24 saat ərzində cavab verin – bu, hesabınızın vəziyyətinə təsir edir.','Müşteri mesajlarına 24 saat içinde cevap verin – hesap sağlığınızı etkiler.','Отвечайте клиентам в течение 24 часов – это влияет на состояние аккаунта.'),
 L('Keep company money and personal money in separate accounts.','Şirkət pulunu və şəxsi pulu ayrı hesablarda saxlayın.','Şirket parasını ve kişisel parayı ayrı hesaplarda tutun.','Держите деньги компании и личные деньги на разных счетах.'),
 L('Test a new product with a small quantity before a big order.','Yeni məhsulu böyük sifarişdən əvvəl az sayda sınayın.','Yeni ürünü büyük siparişten önce az adetle test edin.','Проверяйте новый товар небольшой партией перед крупным заказом.'),
 L('The main photo decides the click. On Amazon use a clean white background.','Klik əsas şəkilə görə olur. Amazon-da təmiz ağ fon istifadə edin.','Tıklamayı ana fotoğraf belirler. Amazon\'da temiz beyaz arka plan kullanın.','Клик решает главное фото. На Amazon используйте чистый белый фон.'),
 L('Check ads every week: stop keywords that spend money without sales.','Reklamı hər həftə yoxlayın: pul xərcləyib satış gətirməyən açar sözləri dayandırın.','Reklamları her hafta kontrol edin: para harcayıp satış getirmeyen anahtar kelimeleri durdurun.','Проверяйте рекламу каждую неделю: отключайте ключи, которые тратят деньги без продаж.'),
 L('Write down every expense today – at tax time you will thank yourself.','Hər xərci bu gün yazın – vergi vaxtı özünüzə təşəkkür edəcəksiniz.','Her gideri bugün yazın – vergi zamanı kendinize teşekkür edeceksiniz.','Записывайте каждый расход сегодня – в налоговый период скажете себе спасибо.'),
 L('Order a sample before you sell – see the quality with your own eyes.','Satmazdan əvvəl nümunə sifariş edin – keyfiyyəti öz gözünüzlə görün.','Satmadan önce numune sipariş edin – kaliteyi kendi gözünüzle görün.','Закажите образец до продаж – оцените качество своими глазами.'),
 L('October–December is peak season: stock up early, storage fees rise in Q4.','Oktyabr–dekabr pik mövsümdür: stoku tez hazırlayın, 4-cü rübdə saxlanma haqları artır.','Ekim–Aralık sezonun zirvesi: stoku erken hazırlayın, 4. çeyrekte depolama ücretleri artar.','Октябрь–декабрь – пик сезона: запасайтесь заранее, в 4 квартале растут сборы за хранение.'),
 L('Ask for reviews only through official tools (on Amazon: “Request a Review”).','Rəyi yalnız rəsmi alətlərlə istəyin (Amazon-da: “Request a Review”).','Yorumu yalnızca resmi araçlarla isteyin (Amazon\'da: “Request a Review”).','Просите отзывы только официальными инструментами (на Amazon – «Request a Review»).'),
 L('Watch competitor prices, but don’t race to the bottom – compete on value.','Rəqib qiymətlərini izləyin, amma qiyməti sona qədər salmayın – dəyərlə rəqabət edin.','Rakip fiyatlarını izleyin ama dibe yarışmayın – değerle rekabet edin.','Следите за ценами конкурентов, но не устраивайте гонку на понижение – конкурируйте ценностью.'),
 L('Foreign-owned US LLC: Form 5472 is due April 15. Missing it can cost $25,000.','Xarici sahibli ABŞ LLC: Form 5472 15 aprelə qədər verilməlidir. Gecikmə $25,000-a başa gələ bilər.','Yabancı sahipli ABD LLC: Form 5472 son tarihi 15 Nisan. Kaçırmak 25.000 $\'a mal olabilir.','LLC с иностранным владельцем: Form 5472 – до 15 апреля. Пропуск может стоить $25 000.'),
 L('Don’t depend on one product or one platform – grow a second channel.','Bir məhsuldan və ya bir platformadan asılı qalmayın – ikinci kanal qurun.','Tek ürüne ya da tek platforma bağlı kalmayın – ikinci bir kanal kurun.','Не зависьте от одного товара или одной площадки – развивайте второй канал.'),
 L('Keep 2–3 months of costs as a reserve – payouts can be held or delayed.','2–3 aylıq xərci ehtiyatda saxlayın – ödənişlər saxlanıla və ya gecikə bilər.','2–3 aylık gideri yedekte tutun – ödemeler bekletilebilir ya da gecikebilir.','Держите резерв на 2–3 месяца расходов – выплаты могут задержать.')
];
var GOAL=store.get('goal',null);if(GOAL)$('goal').value=GOAL;
$('goal').addEventListener('input',function(){GOAL=parseFloat(this.value)||null;store.set('goal',GOAL);drawToday()});
document.querySelectorAll('[data-add]').forEach(function(b){b.addEventListener('click',function(){show('book');history.replaceState(null,'','#book');setType(b.dataset.add);$('b_d').value=iso(new Date());setTimeout(function(){$('b_a').focus()},80)})});
function streak(){var days={};B.forEach(function(x){days[x.d]=1});var d=today(),c=0;if(!days[iso(d)])d.setDate(d.getDate()-1);while(days[iso(d)]){c++;d.setDate(d.getDate()-1)}return c}
function drawToday(){var h=new Date().getHours(),l=lg();
  $('hi').innerHTML=h<12?L('Good morning!','Sabahınız xeyir!','Günaydın!','Доброе утро!'):h<18?L('Good afternoon!','Günortanız xeyir!','İyi günler!','Добрый день!'):L('Good evening!','Axşamınız xeyir!','İyi akşamlar!','Добрый вечер!');
  $('hidate').textContent=fmtDate(new Date());
  var t=monthTot(ym(new Date()));
  $('tm_sum').innerHTML='<div class="tms"><div><small>'+L('Sales','Satış','Satış','Продажи')+'</small><b>'+m(t.s)+'</b></div><div><small>'+L('Expenses','Xərc','Gider','Расходы')+'</small><b>'+m(t.e)+'</b></div></div><div class="tmp '+(t.p<0?'neg':'')+'"><small>'+L('Profit','Mənfəət','Kâr','Прибыль')+'</small><strong>'+m(t.p)+'</strong></div>';
  if(GOAL>0){var r=Math.max(0,t.p/GOAL*100);$('tm_goal').innerHTML='<div class="gbar"><i style="width:'+Math.min(100,r)+'%"></i></div><p class="gtx"><b>'+Math.round(r)+'%</b> · '+m(t.p)+' / '+m(GOAL)+(r>=100?' 🎉':'')+'</p>'}else $('tm_goal').innerHTML='<p class="fnote">'+L('Set a goal and watch the bar fill up.','Hədəf qoyun və xəttin dolmasını izləyin.','Hedef koyun ve çubuğun dolmasını izleyin.','Поставьте цель и следите, как заполняется шкала.')+'</p>';
  var s=streak();$('tm_streak').innerHTML='<div class="stk"><strong>'+s+'</strong><span>'+L('days in a row with entries','gün ardıcıl qeyd','gün üst üste kayıt','дней подряд с записями')+'</span></div><p class="fnote">'+(s===0?L('Add today’s sale or expense to start.','Başlamaq üçün bu günün satışını və ya xərcini yazın.','Başlamak için bugünün satışını ya da giderini yazın.','Запишите сегодняшнюю продажу или расход, чтобы начать.'):L('Keep it going tomorrow!','Sabah da davam edin!','Yarın da devam edin!','Продолжайте завтра!'))+'</p>';
  var doy=Math.floor((today()-new Date(today().getFullYear(),0,0))/864e5);$('tm_tip').innerHTML=TIPS[doy%TIPS.length];
  var up=[];var co2=store.get('co',null);if(co2){try{deadlines().forEach(function(e){if(daysLeft(e.date)<=60)up.push({t:L(T[e.k].en,T[e.k].az,T[e.k].tr,T[e.k].ru),d:e.date})})}catch(x){}}
  R.forEach(function(r){var d=new Date(r.d+'T00:00:00'),k=daysLeft(d);if(k>=0&&k<=14)up.push({t:esc(r.t),d:d})});
  up.sort(function(a,b){return a.d-b.d});
  $('tm_up').innerHTML=up.length?up.slice(0,4).map(function(u){var k=daysLeft(u.d);return '<div class="upr'+(k<=3?' soon':'')+'"><b>'+u.t+'</b><small>'+fmtDate(u.d)+' · '+leftTxt(u.d)+'</small></div>'}).join(''):'<p class="fnote">'+L('Nothing in the next days. Add your company dates in “Remind”.','Yaxın günlərdə heç nə yoxdur. Şirkət tarixlərini “Xatırlat” bölməsinə əlavə edin.','Önümüzdeki günlerde bir şey yok. Şirket tarihlerinizi “Hatırlat” bölümüne ekleyin.','В ближайшие дни ничего нет. Добавьте даты компании во вкладке «Напомнить».')+'</p>'}

/* ---------- exchange rates ---------- */
var FX=store.get('fx',null);
function drawFx(){if(!FX||!FX.r){$('fx_list').innerHTML='<p class="fnote">'+L('Rates could not be loaded. Check your internet.','Məzənnə yüklənmədi. İnterneti yoxlayın.','Kurlar yüklenemedi. İnterneti kontrol edin.','Не удалось загрузить курсы. Проверьте интернет.')+'</p>';return}
  $('fx_list').innerHTML=['AZN','TRY','EUR','RUB','GBP','CNY'].map(function(c){return '<div><small>1 USD</small><b>'+(FX.r[c]>=100?FX.r[c].toFixed(1):FX.r[c].toFixed(c==='AZN'?3:2))+'</b><em>'+c+'</em></div>'}).join('');
  var a=parseFloat($('fx_amt').value)||0,f=$('fx_from').value,to=$('fx_to').value,v=a/FX.r[f]*FX.r[to];
  $('fx_res').innerHTML=a+' '+f+' = <b>'+v.toLocaleString('en-US',{maximumFractionDigits:2})+' '+to+'</b>';
  $('fx_src').innerHTML=L('Source: ExchangeRate-API, updated','Mənbə: ExchangeRate-API, yenilənib','Kaynak: ExchangeRate-API, güncellendi','Источник: ExchangeRate-API, обновлено')+' '+fmtDate(new Date(FX.t))}
function loadFx(){if(FX&&Date.now()-FX.at<6*36e5){drawFx();return}
  fetch('https://open.er-api.com/v6/latest/USD').then(function(r){return r.json()}).then(function(j){if(j.result!=='success')throw 0;FX={r:j.rates,t:j.time_last_update_unix*1000,at:Date.now()};FX.r.USD=1;store.set('fx',FX);drawFx()}).catch(function(){drawFx()})}
['fx_amt','fx_from','fx_to'].forEach(function(id){$(id).addEventListener('input',drawFx)});loadFx();
drawToday();
$('m_add').addEventListener('click',drawToday);$('m_list').addEventListener('click',function(){setTimeout(drawToday,0)});
document.addEventListener('langchange',function(){drawBook();drawToday();drawFx()});

/* ================= WORK: orders / products / contacts ================= */
function seg(id,attr,cb){document.querySelectorAll('#'+id+' button').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('#'+id+' button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});cb(b.dataset[attr])})})}
seg('w_seg','w',function(w){document.querySelectorAll('.wsub').forEach(function(x){x.hidden=x.dataset.w!==w});store.set('wsub',w)});
(function(){var w=store.get('wsub','o');var b=document.querySelector('#w_seg button[data-w="'+w+'"]');if(b)b.click()})();
function optLabel(sel,v){var o=document.querySelector('#'+sel+' option[value="'+v+'"]');if(!o)return v;try{var j=JSON.parse(o.dataset.t);return L(j.en,j.az,j.tr,j.ru)}catch(e){return o.textContent}}
function platName(v){return v==='other'?pick(PL.other):v}
function val(id){return ($(id).value||'').trim()}
function num(id){var v=parseFloat($(id).value);return isFinite(v)?v:0}

/* --- orders --- */
var OR=store.get('ord',[]),ofilt='open';
$('o_d').value=iso(new Date());
var OSTK=['new','ord','shp','dlv','ret'];
$('o_add').addEventListener('click',function(){if(!val('o_p')&&!val('o_c')){$('o_p').focus();return}
  OR.push({id:Date.now(),d:val('o_d')||iso(new Date()),c:val('o_c'),p:val('o_p'),pl:$('o_pl').value,a:num('o_a'),cost:num('o_cost'),sup:val('o_sup'),tr:val('o_tr'),st:$('o_st').value});
  store.set('ord',OR);['o_c','o_p','o_a','o_cost','o_sup','o_tr'].forEach(function(i){$(i).value=''});$('o_st').value='new';drawOrders()});
seg('o_f','f',function(f){ofilt=f;drawOrders()});
function stSel(o){return '<select class="ost" data-oid="'+o.id+'">'+OSTK.map(function(k){var op=document.querySelector('#o_st option[value="'+k+'"]');var j=JSON.parse(op.dataset.t);return '<option value="'+k+'"'+(o.st===k?' selected':'')+'>'+j[lg()]+'</option>'}).join('')+'</select>'}
function drawOrders(){var open=OR.filter(function(o){return o.st!=='dlv'&&o.st!=='ret'}).length;$('w_cnt').textContent=open?open:'';
  var rows=OR.filter(function(o){return ofilt==='all'||(ofilt==='open'?(o.st!=='dlv'&&o.st!=='ret'):o.st==='ret')}).sort(function(a,b){return b.d.localeCompare(a.d)||b.id-a.id});
  $('o_list').innerHTML=rows.length?rows.map(function(o){var age=-daysLeft(new Date(o.d+'T00:00:00'));var late=(o.st==='new'&&age>=2)||(o.st==='ord'&&age>=5);
    return '<div class="dr ord st-'+o.st+(late?' bad':'')+'"><div><b>'+esc(o.p||'—')+(o.a?' · '+m(o.a):'')+'</b><small>'+fmtDate(new Date(o.d+'T00:00:00'))+' · '+platName(o.pl)+(o.c?' · '+esc(o.c):'')+(o.sup?' · №'+esc(o.sup):'')+'</small>'+
    (o.tr?'<small><a href="https://t.17track.net/en#nums='+encodeURIComponent(o.tr)+'" target="_blank" rel="noopener">📦 '+esc(o.tr)+'</a></small>':'')+(late?'<small class="nt">'+L('Waiting too long – check this order','Çox gözləyir – bu sifarişi yoxlayın','Çok bekliyor – bu siparişi kontrol edin','Слишком долго ждёт – проверьте заказ')+'</small>':'')+'</div>'+
    '<span class="ra">'+stSel(o)+(o.st==='dlv'&&!o.bk&&o.a?'<button type="button" class="gc" data-obk="'+o.id+'">→ '+L('Ledger','Dəftər','Defter','Учёт')+'</button>':'')+'<button type="button" class="del" data-odel="'+o.id+'" aria-label="Delete">×</button></span></div>'}).join(''):'<p class="fnote">'+L('No orders here.','Burada sifariş yoxdur.','Burada sipariş yok.','Здесь нет заказов.')+'</p>'}
$('o_list').addEventListener('change',function(e){var s=e.target.closest('.ost');if(!s)return;OR.forEach(function(o){if(String(o.id)===s.dataset.oid)o.st=s.value});store.set('ord',OR);drawOrders()});
$('o_list').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.odel){OR=OR.filter(function(o){return String(o.id)!==b.dataset.odel});store.set('ord',OR);drawOrders()}
  if(b.dataset.obk){OR.forEach(function(o){if(String(o.id)===b.dataset.obk&&!o.bk){B.push({id:Date.now(),t:'s',d:o.d,a:o.a,n:o.p,p:o.pl,q:1});if(o.cost>0)B.push({id:Date.now()+1,t:'e',d:o.d,a:o.cost,c:'goods',n:o.p});o.bk=1}});store.set('ord',OR);store.set('book',B);drawOrders();drawBook();drawToday()}});
drawOrders();

/* --- product research --- */
var PR=store.get('prod',[]);
function pprofit(x){var f=x.price*(x.fee||0)/100;var p=x.price-f-x.cost-x.ship;return{p:p,mg:x.price>0?p/x.price*100:NaN}}
$('r_add').addEventListener('click',function(){if(!val('r_n')){$('r_n').focus();return}
  PR.push({id:Date.now(),n:val('r_n'),pl:$('r_pl').value,price:num('r_price'),cost:num('r_cost'),ship:num('r_ship'),fee:$('r_fee').value===''?15:num('r_fee'),sales:num('r_sales'),link:val('r_link'),note:val('r_note'),dec:'?'});
  store.set('prod',PR);['r_n','r_price','r_cost','r_ship','r_fee','r_sales','r_link','r_note'].forEach(function(i){$(i).value=''});drawProds()});
var DEC={'?':L('Thinking','Düşünürəm','Düşünüyorum','Думаю'),'y':L('Sell it','Satıram','Satıyorum','Продаю'),'n':L('Skip','Keçirəm','Geçiyorum','Пропускаю')};
function drawProds(){var rows=PR.slice().sort(function(a,b){return pprofit(b).p-pprofit(a).p});
  $('r_list').innerHTML=rows.length?rows.map(function(x){var r=pprofit(x);var c=r.p<0?'bad':(r.mg<15?'mid':'');
    return '<div class="dr prd '+c+' dec-'+(x.dec==='?'?'q':x.dec)+'"><div><b>'+esc(x.n)+' · <span class="'+(r.p<0?'negt':'post')+'">'+m(r.p)+'</span> <small class="inl">('+pc(r.mg)+')</small></b><small>'+platName(x.pl)+' · '+L('price','qiymət','fiyat','цена')+' '+m(x.price)+' · '+L('cost','alış','maliyet','закупка')+' '+m(x.cost)+' · '+L('ship','çatdırılma','kargo','доставка')+' '+m(x.ship)+' · '+(x.fee||0)+'%'+(x.sales?' · '+L('competitor','rəqib','rakip','конкурент')+' '+x.sales+'/'+L('mo','ay','ay','мес'):'')+'</small>'+(x.note?'<small class="nt">'+esc(x.note)+'</small>':'')+(x.link?'<small><a href="'+esc(x.link)+'" target="_blank" rel="noopener">'+L('Open link','Linki aç','Linki aç','Открыть ссылку')+' ↗</a></small>':'')+'</div>'+
    '<span class="ra"><select class="pdec" data-pid="'+x.id+'">'+['?','y','n'].map(function(k){return '<option value="'+k+'"'+(x.dec===k?' selected':'')+'>'+(k==='?'?'🤔':k==='y'?'✅':'❌')+'</option>'}).join('')+'</select><button type="button" class="gc" data-pcalc="'+x.id+'">'+L('Calc','Hesabla','Hesapla','Расчёт')+'</button><button type="button" class="del" data-pdel="'+x.id+'" aria-label="Delete">×</button></span></div>'}).join(''):'<p class="fnote">'+L('No products saved yet.','Hələ məhsul yoxdur.','Henüz ürün yok.','Товаров пока нет.')+'</p>'}
$('r_list').addEventListener('change',function(e){var s=e.target.closest('.pdec');if(!s)return;PR.forEach(function(x){if(String(x.id)===s.dataset.pid)x.dec=s.value});store.set('prod',PR);drawProds()});
$('r_list').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.pdel){PR=PR.filter(function(x){return String(x.id)!==b.dataset.pdel});store.set('prod',PR);drawProds()}
  if(b.dataset.pcalc){var x=PR.filter(function(y){return String(y.id)===b.dataset.pcalc})[0];if(!x)return;var map={Amazon:'amazon',Etsy:'etsy',eBay:'ebay',Shopify:'shopify','TikTok Shop':'tiktok',Walmart:'walmart'};setPlat(map[x.pl]||'amazon');$('p_price').value=x.price;$('p_cost').value=x.cost;$('p_ship').value=x.ship;$('p_pct').value=x.fee;calcProfit();show('calc');history.replaceState(null,'','#calc');setTimeout(function(){$('t-profit').scrollIntoView({behavior:'smooth'})},60)}});
drawProds();

/* --- contacts --- */
var CT=store.get('cont',[]),ctype='s';
function setCType(t){ctype=t;document.querySelectorAll('#c_type button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===t?'true':'false')});document.querySelectorAll('.supf').forEach(function(x){x.hidden=t!=='s'})}
document.querySelectorAll('#c_type button').forEach(function(b){b.addEventListener('click',function(){setCType(b.dataset.t)})});setCType('s');
$('c_add').addEventListener('click',function(){if(!val('c_n')){$('c_n').focus();return}
  var c={id:Date.now(),t:ctype,n:val('c_n'),ph:val('c_ph'),em:val('c_em'),co:val('c_co'),note:val('c_note')};if(ctype==='s'){c.moq=num('c_moq');c.up=num('c_up');c.lt=num('c_lt');c.rt=+$('c_rt').value}
  CT.push(c);store.set('cont',CT);['c_n','c_ph','c_em','c_co','c_note','c_moq','c_up','c_lt'].forEach(function(i){$(i).value=''});drawCont()});
$('c_q').addEventListener('input',drawCont);
function drawCont(){var q=val('c_q').toLowerCase();var rows=CT.filter(function(c){return !q||JSON.stringify(c).toLowerCase().indexOf(q)>-1}).sort(function(a,b){return a.t.localeCompare(b.t)||a.n.localeCompare(b.n)});
  $('c_list').innerHTML=rows.length?rows.map(function(c){var wa=c.ph?c.ph.replace(/[^\d]/g,''):'';
    return '<div class="dr ct-'+c.t+'"><div><b>'+(c.t==='s'?'🏭 ':'👤 ')+esc(c.n)+(c.rt?' <small class="inl stars">'+'★'.repeat(c.rt)+'</small>':'')+'</b><small>'+(c.t==='s'?L('Supplier','Təchizatçı','Tedarikçi','Поставщик'):L('Customer','Müştəri','Müşteri','Клиент'))+(c.co?' · '+esc(c.co):'')+(c.moq?' · MOQ '+c.moq:'')+(c.up?' · '+m(c.up):'')+(c.lt?' · '+c.lt+' '+L('days','gün','gün','дн.'):'')+'</small>'+(c.note?'<small class="nt">'+esc(c.note)+'</small>':'')+'</div>'+
    '<span class="ra">'+(wa?'<a class="gc" href="https://wa.me/'+wa+'" target="_blank" rel="noopener">WhatsApp</a>':'')+(c.em?'<a class="gc" href="mailto:'+esc(c.em)+'">E-mail</a>':'')+'<button type="button" class="del" data-cdel="'+c.id+'" aria-label="Delete">×</button></span></div>'}).join(''):'<p class="fnote">'+L('No contacts yet.','Hələ kontakt yoxdur.','Henüz kişi yok.','Контактов пока нет.')+'</p>'}
$('c_list').addEventListener('click',function(e){var b=e.target.closest('[data-cdel]');if(!b)return;CT=CT.filter(function(c){return String(c.id)!==b.dataset.cdel});store.set('cont',CT);drawCont()});
drawCont();

/* ================= MESSAGE TEMPLATES ================= */
var TP=[
 {c:'cust',k:'thanks',t:L('Thank you for your order','Sifariş üçün təşəkkür','Sipariş için teşekkür','Спасибо за заказ'),w:L('Send right after a sale.','Satışdan dərhal sonra göndərin.','Satıştan hemen sonra gönderin.','Отправьте сразу после продажи.'),
  en:'Hi {cust},\n\nThank you for your order #{ord}! We are preparing your {prod} and will send you the tracking number as soon as it ships.\n\nIf you have any questions, just reply to this message.\n\nBest regards,\n{me}\n{shop}',
  es:'Hola, {cust}:\n\n¡Gracias por tu pedido n.º {ord}! Estamos preparando tu {prod} y te enviaremos el número de seguimiento en cuanto salga.\n\nSi tienes alguna pregunta, responde a este mensaje.\n\nSaludos cordiales,\n{me}\n{shop}'},
 {c:'cust',k:'ship',t:L('Order shipped + tracking','Sifariş göndərildi + izləmə','Sipariş gönderildi + takip','Заказ отправлен + трек'),w:L('Put the tracking number in the “Tracking / date” field.','İzləmə nömrəsini “İzləmə / tarix” xanasına yazın.','Takip numarasını “Takip / tarih” alanına yazın.','Укажите трек-номер в поле «Трек / дата».'),
  en:'Hi {cust},\n\nGood news – your order #{ord} has shipped! Tracking number: {trk}\n\nIt may take 24–48 hours for tracking to update. Thank you for shopping with us!\n\n{me}\n{shop}',
  es:'Hola, {cust}:\n\n¡Buenas noticias! Tu pedido n.º {ord} ya fue enviado. Número de seguimiento: {trk}\n\nEl seguimiento puede tardar entre 24 y 48 horas en actualizarse. ¡Gracias por tu compra!\n\n{me}\n{shop}'},
 {c:'cust',k:'delay',t:L('Shipping delay','Çatdırılma gecikir','Kargo gecikmesi','Задержка доставки'),w:L('Write before the customer asks – it prevents bad reviews. Put the new date in “Tracking / date”.','Müştəri soruşmamış yazın – pis rəyin qarşısını alır. Yeni tarixi “İzləmə / tarix” xanasına yazın.','Müşteri sormadan yazın – kötü yorumu önler. Yeni tarihi “Takip / tarih” alanına yazın.','Напишите до того, как клиент спросит, – это спасает от плохих отзывов. Новую дату укажите в «Трек / дата».'),
  en:'Hi {cust},\n\nWe\'re sorry – your order #{ord} is taking longer than expected. The new estimated delivery date is {trk}.\n\nWe are following it closely and will keep you updated. Thank you for your patience.\n\n{me}\n{shop}',
  es:'Hola, {cust}:\n\nLo sentimos: tu pedido n.º {ord} está tardando más de lo previsto. La nueva fecha estimada de entrega es {trk}.\n\nLo estamos siguiendo de cerca y te mantendremos al tanto. Gracias por tu paciencia.\n\n{me}\n{shop}'},
 {c:'cust',k:'oos',t:L('Out of stock','Məhsul bitib','Stokta yok','Нет в наличии'),w:L('Offer a choice – customers accept it better than a cancellation.','Seçim təklif edin – müştəri bunu ləğvdən daha yaxşı qəbul edir.','Seçenek sunun – müşteriler bunu iptalden daha iyi karşılar.','Предложите выбор – клиенты воспринимают это лучше, чем отмену.'),
  en:'Hi {cust},\n\nUnfortunately, {prod} from your order #{ord} is out of stock. We can send you a similar item or give you a full refund – which would you prefer?\n\nWe apologize for the inconvenience.\n\n{me}\n{shop}',
  es:'Hola, {cust}:\n\nLamentablemente, {prod} de tu pedido n.º {ord} está agotado. Podemos enviarte un artículo similar o hacerte un reembolso completo. ¿Qué prefieres?\n\nDisculpa las molestias.\n\n{me}\n{shop}'},
 {c:'cust',k:'dmg',t:L('Item arrived damaged','Məhsul zədəli çatıb','Ürün hasarlı geldi','Товар пришёл повреждённым'),w:L('Always ask for a photo – you need it for the supplier or the carrier claim.','Həmişə şəkil istəyin – təchizatçıya və ya daşıyıcıya şikayət üçün lazımdır.','Her zaman fotoğraf isteyin – tedarikçi veya kargo talebi için gerekir.','Всегда просите фото – оно нужно для претензии поставщику или перевозчику.'),
  en:'Hi {cust},\n\nWe\'re very sorry your {prod} arrived damaged. Could you please send us a photo of the item and the package? As soon as we receive it, we will send a replacement or a full refund – whichever you prefer.\n\n{me}\n{shop}',
  es:'Hola, {cust}:\n\nSentimos mucho que tu {prod} haya llegado dañado. ¿Podrías enviarnos una foto del producto y del paquete? En cuanto la recibamos, te enviaremos un reemplazo o un reembolso completo, lo que prefieras.\n\n{me}\n{shop}'},
 {c:'cust',k:'ret',t:L('Return request','Qaytarma sorğusu','İade talebi','Запрос на возврат'),w:L('Check your platform’s return rules first.','Əvvəlcə platformanın qaytarma qaydalarını yoxlayın.','Önce platformunuzun iade kurallarını kontrol edin.','Сначала проверьте правила возврата площадки.'),
  en:'Hi {cust},\n\nNo problem – we can accept the return for order #{ord}. Please send the item back unused and in its original packaging. Once we receive it, we will issue your refund within 3–5 business days.\n\n{me}\n{shop}',
  es:'Hola, {cust}:\n\nNo hay problema, aceptamos la devolución del pedido n.º {ord}. Envía el producto sin usar y en su empaque original. Cuando lo recibamos, procesaremos tu reembolso en un plazo de 3 a 5 días hábiles.\n\n{me}\n{shop}'},
 {c:'cust',k:'refund',t:L('Refund issued','Pul geri qaytarıldı','İade yapıldı','Деньги возвращены'),w:L('Tells the customer when to expect the money.','Müştəriyə pulun nə vaxt gələcəyini bildirir.','Müşteriye paranın ne zaman geleceğini bildirir.','Сообщает клиенту, когда ждать деньги.'),
  en:'Hi {cust},\n\nYour refund for order #{ord} has been issued. Depending on your bank, it may take 5–10 business days to appear on your statement.\n\nWe hope to see you again!\n\n{me}\n{shop}',
  es:'Hola, {cust}:\n\nYa emitimos el reembolso de tu pedido n.º {ord}. Según tu banco, puede tardar entre 5 y 10 días hábiles en reflejarse en tu cuenta.\n\n¡Esperamos verte pronto!\n\n{me}\n{shop}'},
 {c:'cust',k:'q',t:L('Answer a product question','Məhsul haqqında suala cavab','Ürün sorusuna cevap','Ответ на вопрос о товаре'),w:L('Replace [Your answer here] with your answer.','[Your answer here] yerinə cavabınızı yazın.','[Your answer here] yerine cevabınızı yazın.','Замените [Your answer here] своим ответом.'),
  en:'Hi {cust},\n\nThank you for your interest in {prod}! [Your answer here]\n\nIf you have any other questions, we\'re happy to help.\n\n{me}\n{shop}',
  es:'Hola, {cust}:\n\n¡Gracias por tu interés en {prod}! [Tu respuesta aquí]\n\nSi tienes otra pregunta, con gusto te ayudamos.\n\n{me}\n{shop}'},
 {c:'cust',k:'rev',t:L('Ask for a review','Rəy istəmək','Yorum istemek','Попросить отзыв'),w:L('For Etsy, eBay and your own store. On Amazon use only the “Request a Review” button. Never offer gifts or discounts for reviews, and don’t ask only for positive ones.','Etsy, eBay və öz mağazanız üçün. Amazon-da yalnız “Request a Review” düyməsindən istifadə edin. Rəy müqabilində hədiyyə və ya endirim təklif etməyin, yalnız müsbət rəy istəməyin.','Etsy, eBay ve kendi mağazanız için. Amazon\'da yalnızca “Request a Review” düğmesini kullanın. Yorum karşılığında hediye veya indirim teklif etmeyin, yalnızca olumlu yorum istemeyin.','Для Etsy, eBay и своего магазина. На Amazon – только кнопка «Request a Review». Не предлагайте подарки или скидки за отзыв и не просите только положительные.'),
  en:'Hi {cust},\n\nWe hope you\'re enjoying your {prod}! If you have a moment, we would really appreciate an honest review – it helps other customers and our small business.\n\nThank you!\n{me}\n{shop}',
  es:'Hola, {cust}:\n\n¡Esperamos que estés disfrutando tu {prod}! Si tienes un momento, te agradeceríamos mucho una reseña honesta: ayuda a otros clientes y a nuestro pequeño negocio.\n\n¡Gracias!\n{me}\n{shop}'},
 {c:'cust',k:'neg',t:L('Reply to a negative review','Mənfi rəyə cavab','Olumsuz yoruma cevap','Ответ на негативный отзыв'),w:L('Public reply: stay calm and polite, move the talk to private messages.','Açıq cavab: sakit və nəzakətli olun, söhbəti şəxsi mesajlara keçirin.','Herkese açık cevap: sakin ve kibar olun, konuşmayı özel mesaja taşıyın.','Публичный ответ: спокойно и вежливо, переведите разговор в личные сообщения.'),
  en:'Hi {cust}, thank you for your feedback, and we\'re sorry {prod} didn\'t meet your expectations. We\'d like to make this right – please contact us through the order messages so we can help.\n– {shop}',
  es:'Hola, {cust}: gracias por tu comentario y lamentamos que {prod} no haya cumplido tus expectativas. Queremos solucionarlo; escríbenos a través de los mensajes del pedido para poder ayudarte.\n– {shop}'},
 {c:'sup',k:'quote',t:L('Ask a supplier for prices','Təchizatçıdan qiymət istəmək','Tedarikçiden fiyat istemek','Запрос цен у поставщика'),w:L('First message to a new supplier (Alibaba, 1688, US wholesalers).','Yeni təchizatçıya ilk mesaj (Alibaba, 1688, ABŞ topdan satıcıları).','Yeni tedarikçiye ilk mesaj (Alibaba, 1688, ABD toptancıları).','Первое сообщение новому поставщику (Alibaba, 1688, оптовики США).'),
  en:'Hello,\n\nI\'m interested in {prod}. Could you please send me:\n– price per unit for 100 / 500 / 1,000 pcs\n– minimum order quantity (MOQ)\n– production time\n– sample price and shipping cost to the USA\n– available certificates\n\nThank you,\n{me}\n{shop}',
  es:'Hola:\n\nEstoy interesado/a en {prod}. ¿Podrían enviarme lo siguiente?\n– precio por unidad para 100 / 500 / 1000 piezas\n– cantidad mínima de pedido (MOQ)\n– tiempo de producción\n– precio de la muestra y costo de envío a EE. UU.\n– certificados disponibles\n\nGracias,\n{me}\n{shop}'},
 {c:'sup',k:'status',t:L('Ask about order status','Sifarişin vəziyyətini soruşmaq','Sipariş durumunu sormak','Узнать статус заказа'),w:L('Put the supplier order number in “Order number”.','Təchizatçı sifariş nömrəsini “Sifariş nömrəsi” xanasına yazın.','Tedarikçi sipariş numarasını “Sipariş numarası” alanına yazın.','Укажите номер заказа у поставщика в поле «Номер заказа».'),
  en:'Hello,\n\nCould you please update me on my order {ord}? I need the production status, the expected ship date and the tracking number once it ships.\n\nThank you,\n{me}',
  es:'Hola:\n\n¿Podrían informarme sobre mi pedido {ord}? Necesito el estado de la producción, la fecha estimada de envío y el número de seguimiento cuando salga.\n\nGracias,\n{me}'},
 {c:'sup',k:'qual',t:L('Quality problem','Keyfiyyət problemi','Kalite sorunu','Проблема с качеством'),w:L('Attach photos and ask for a clear solution.','Şəkilləri əlavə edin və konkret həll istəyin.','Fotoğrafları ekleyin ve net bir çözüm isteyin.','Приложите фото и попросите конкретное решение.'),
  en:'Hello,\n\nWe received order {ord}, but some units of {prod} have quality problems (photos attached). Please let us know how you will solve this – replacement, a discount on the next order or a refund.\n\nBest regards,\n{me}',
  es:'Hola:\n\nRecibimos el pedido {ord}, pero algunas unidades de {prod} tienen problemas de calidad (adjuntamos fotos). Indíquennos cómo lo resolverán: reemplazo, descuento en el próximo pedido o reembolso.\n\nSaludos cordiales,\n{me}'},
 {c:'sup',k:'blind',t:L('Dropshipping: plain packaging','Dropshipping: brendsiz qablaşdırma','Dropshipping: markasız ambalaj','Дропшиппинг: упаковка без бренда'),w:L('Ask this before working with a dropshipping supplier.','Dropshipping təchizatçısı ilə işləməzdən əvvəl soruşun.','Bir dropshipping tedarikçisiyle çalışmadan önce sorun.','Спросите до начала работы с поставщиком.'),
  en:'Hello,\n\nI\'m a dropshipping seller. Can you ship orders directly to my customers in plain packaging, without your invoice or prices inside, and provide a tracking number for every order?\n\nThank you,\n{me}\n{shop}',
  es:'Hola:\n\nSoy vendedor/a de dropshipping. ¿Pueden enviar los pedidos directamente a mis clientes en un empaque neutro, sin su factura ni precios dentro, y proporcionar un número de seguimiento para cada pedido?\n\nGracias,\n{me}\n{shop}'},
 {c:'plat',k:'listing',t:L('Seller Support: listing problem','Seller Support: listinq problemi','Seller Support: listeleme sorunu','Seller Support: проблема с листингом'),w:L('Replace the parts in [brackets]. Spanish is for Amazon Mexico and Spain.','[Mötərizədəki] hissələri dəyişin. İspanca variant Amazon Meksika və İspaniya üçündür.','[Köşeli parantez] içindeki kısımları değiştirin. İspanyolca sürüm Amazon Meksika ve İspanya içindir.','Замените части в [скобках]. Испанский – для Amazon Мексика и Испания.'),
  en:'Hello Seller Support,\n\nMy listing for {prod} (ASIN: [ASIN]) is [suppressed / inactive / showing an error]. I have checked the listing and [describe what you changed]. Could you please review it and tell me what else is needed to make it active?\n\nThank you,\n{me}\n{shop}',
  es:'Hola, equipo de Soporte al Vendedor:\n\nMi publicación de {prod} (ASIN: [ASIN]) está [suprimida / inactiva / con un error]. Revisé la publicación y [describe lo que cambiaste]. ¿Podrían revisarla e indicarme qué más se necesita para activarla?\n\nGracias,\n{me}\n{shop}'},
 {c:'plat',k:'payout',t:L('Payout on hold','Ödəniş saxlanılıb','Ödeme bekletiliyor','Выплата задержана'),w:L('For Amazon, Etsy, TikTok Shop, Payoneer or Stripe.','Amazon, Etsy, TikTok Shop, Payoneer və ya Stripe üçün.','Amazon, Etsy, TikTok Shop, Payoneer veya Stripe için.','Для Amazon, Etsy, TikTok Shop, Payoneer или Stripe.'),
  en:'Hello,\n\nMy payout for [period / amount] is on hold. Could you please tell me the reason and which documents you need from me? I\'m ready to provide them right away.\n\nThank you,\n{me}\n{shop}',
  es:'Hola:\n\nMi pago de [período / monto] está retenido. ¿Podrían indicarme el motivo y qué documentos necesitan? Estoy listo/a para enviarlos de inmediato.\n\nGracias,\n{me}\n{shop}'}
];
var PH={en:{cust:'[Customer name]',ord:'[Order number]',prod:'[Product]',me:'[Your name]',shop:'[Store name]',trk:'[Tracking number / date]'},es:{cust:'[Nombre del cliente]',ord:'[Número de pedido]',prod:'[Producto]',me:'[Tu nombre]',shop:'[Nombre de la tienda]',trk:'[Número de seguimiento / fecha]'}};
var TPL=store.get('tpl',{g:'en',v:{}}),tcat='all';
['cust','ord','prod','me','shop','trk'].forEach(function(k){var el=$('g_'+k);el.value=TPL.v[k]||'';el.addEventListener('input',function(){TPL.v[k]=el.value;store.set('tpl',TPL);drawTpl()})});
seg('g_lang','g',function(g){TPL.g=g;store.set('tpl',TPL);drawTpl()});
(function(){var b=document.querySelector('#g_lang button[data-g="'+TPL.g+'"]');if(b)b.click()})();
seg('g_cat','c',function(c){tcat=c;drawTpl()});
function fill(txt,g){return txt.replace(/\{(\w+)\}/g,function(_,k){var v=(TPL.v[k]||'').trim();return v||PH[g][k]})}
function drawTpl(){var g=TPL.g;
  $('g_list').innerHTML=TP.filter(function(x){return tcat==='all'||x.c===tcat}).map(function(x,i){var txt=fill(x[g],g);var html=esc(txt).replace(/\[[^\]]+\]/g,function(s){return '<mark>'+s+'</mark>'});
    return '<article class="tool tpl"><div class="tph"><div><h3>'+x.t+'</h3><p class="fnote">'+x.w+'</p></div><span class="ttag t-'+x.c+'">'+(x.c==='cust'?L('Customer','Müştəri','Müşteri','Клиент'):x.c==='sup'?L('Supplier','Təchizatçı','Tedarikçi','Поставщик'):L('Platform','Platforma','Platform','Площадка'))+'</span></div><pre class="tbody">'+html+'</pre><div class="ract"><button type="button" class="btn btn-teal tcopy" data-k="'+x.k+'">'+L('Copy','Kopyala','Kopyala','Копировать')+'</button><a class="btn btn-line-k" href="mailto:?body='+encodeURIComponent(txt)+'">'+L('Open in e-mail','E-poçtda aç','E-postada aç','Открыть в почте')+'</a></div></article>'}).join('')}
$('g_list').addEventListener('click',function(e){var b=e.target.closest('.tcopy');if(!b)return;var x=TP.filter(function(y){return y.k===b.dataset.k})[0];var txt=fill(x[TPL.g],TPL.g);
  var done=function(){var o=b.innerHTML;b.innerHTML='✓ '+L('Copied','Kopyalandı','Kopyalandı','Скопировано');setTimeout(function(){b.innerHTML=o},1500)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done,function(){fallbackCopy(txt);done()});else{fallbackCopy(txt);done()}});
function fallbackCopy(t){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove()}
drawTpl();

/* ================= UNIT CONVERTER ================= */
var UN={len:{u:[['mm',.001],['cm',.01],['m',1],['in',.0254],['ft',.3048],['yd',.9144]],d:'in'},wt:{u:[['g',.001],['kg',1],['oz',.028349523125],['lb',.45359237]],d:'lb'},vol:{u:[['ml',.001],['l',1],['fl oz',.0295735295625],['cup',.2365882365],['gal',3.785411784]],d:'gal'}};
var ucat='len';
function drawUnits(){var box=$('u_box');
  if(UN[ucat]){var U=UN[ucat];box.innerHTML='<div class="ucv"><span class="fi"><input type="number" inputmode="decimal" id="u_v" value="1" step="any"></span><span class="fi"><select id="u_f">'+U.u.map(function(x){return '<option'+(x[0]===U.d?' selected':'')+'>'+x[0]+'</option>'}).join('')+'</select></span></div><div class="ugrid" id="u_out"></div>';
    var go=function(){var v=parseFloat($('u_v').value)||0,f=U.u.filter(function(x){return x[0]===$('u_f').value})[0][1],base=v*f;
      $('u_out').innerHTML=U.u.filter(function(x){return x[0]!==$('u_f').value}).map(function(x){var r=base/x[1];return '<div><b>'+(Math.abs(r)>=100?r.toLocaleString('en-US',{maximumFractionDigits:1}):+r.toFixed(3))+'</b><em>'+x[0]+'</em></div>'}).join('')};
    $('u_v').oninput=go;$('u_f').onchange=go;go()}
  else if(ucat==='tmp'){box.innerHTML='<div class="ucv"><label class="f"><span class="hfl">°F</span><span class="fi"><input type="number" inputmode="decimal" id="u_fa" value="75" step="any"></span></label><label class="f"><span class="hfl">°C</span><span class="fi"><input type="number" inputmode="decimal" id="u_ce" step="any"></span></label></div>';
    var a=$('u_fa'),c=$('u_ce');a.oninput=function(){c.value=+((parseFloat(a.value)-32)*5/9).toFixed(1)};c.oninput=function(){a.value=+(parseFloat(c.value)*9/5+32).toFixed(1)};a.oninput()}
  else{var tb=function(h,rows){return '<table class="gt sz"><thead><tr>'+h.map(function(x){return '<th>'+x+'</th>'}).join('')+'</tr></thead><tbody>'+rows.map(function(r){return '<tr>'+r.map(function(x){return '<td>'+x+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table>'};
    box.innerHTML='<div class="szg"><div><h4>'+L('Women’s clothing','Qadın geyimi','Kadın giyim','Женская одежда')+'</h4>'+tb(['US','EU','UK',''],[['0','32','4','XXS'],['2','34','6','XS'],['4','36','8','S'],['6','38','10','S/M'],['8','40','12','M'],['10','42','14','L'],['12','44','16','L/XL'],['14','46','18','XL']])+'</div>'+
    '<div><h4>'+L('Men’s shoes','Kişi ayaqqabısı','Erkek ayakkabı','Мужская обувь')+'</h4>'+tb(['US','EU','UK','cm'],[['7','40','6','25'],['8','41','7','26'],['9','42','8','27'],['10','43','9','28'],['11','44.5','10','29'],['12','46','11','30']])+'</div>'+
    '<div><h4>'+L('Women’s shoes','Qadın ayaqqabısı','Kadın ayakkabı','Женская обувь')+'</h4>'+tb(['US','EU','UK','cm'],[['5','35.5','3','22'],['6','36.5','4','23'],['7','37.5','5','24'],['8','38.5','6','25'],['9','40','7','26'],['10','41','8','27']])+'</div></div><p class="fnote">'+L('Approximate – brands differ. Always add your own size chart to the listing.','Təxminidir – brendlərdə fərqlənir. Listinqə həmişə öz ölçü cədvəlinizi əlavə edin.','Yaklaşıktır – markaya göre değişir. Listelemeye her zaman kendi beden tablonuzu ekleyin.','Приблизительно – у брендов отличается. Всегда добавляйте свою таблицу размеров в листинг.')+'</p>'}}
seg('u_cat','u',function(u){ucat=u;drawUnits()});drawUnits();

/* ================= LISTING CHECKER ================= */
var LS={amazon:{t:200,d:2000,note:L('Amazon: max 200 characters; no ! $ ? _ { } ^ ¬ ¦ (unless part of the brand); no word more than twice. On mobile only the first ~80 characters show – put key words first.','Amazon: maksimum 200 simvol; ! $ ? _ { } ^ ¬ ¦ olmaz (brendin hissəsi deyilsə); heç bir söz 2 dəfədən çox təkrarlanmamalıdır. Mobildə yalnız ilk ~80 simvol görünür – əsas sözləri əvvələ yazın.','Amazon: en fazla 200 karakter; ! $ ? _ { } ^ ¬ ¦ olmaz (marka adının parçası değilse); hiçbir kelime 2 kereden fazla geçmemeli. Mobilde yalnızca ilk ~80 karakter görünür – anahtar kelimeleri başa yazın.','Amazon: максимум 200 символов; без ! $ ? _ { } ^ ¬ ¦ (если это не часть бренда); ни одно слово не более двух раз. На мобильных видно ~80 символов – ключевые слова в начало.')},
 etsy:{t:140,d:0,note:L('Etsy: max 140 characters. Put the clearest words first; use the 13 tags for other keywords.','Etsy: maksimum 140 simvol. Ən aydın sözləri əvvələ yazın; digər açar sözlər üçün 13 teqdən istifadə edin.','Etsy: en fazla 140 karakter. En net kelimeleri başa yazın; diğer anahtar kelimeler için 13 etiketi kullanın.','Etsy: максимум 140 символов. Самые понятные слова – в начало, остальные ключевые – в 13 тегов.')},
 ebay:{t:80,d:0,note:L('eBay: max 80 characters. Brand, model, size, colour.','eBay: maksimum 80 simvol. Brend, model, ölçü, rəng.','eBay: en fazla 80 karakter. Marka, model, beden, renk.','eBay: максимум 80 символов. Бренд, модель, размер, цвет.')},
 shopify:{t:70,d:160,note:L('Google shows about 60–70 characters of the page title and about 160 of the description.','Google səhifə başlığının təxminən 60–70, təsvirin isə təxminən 160 simvolunu göstərir.','Google sayfa başlığının yaklaşık 60–70, açıklamanın yaklaşık 160 karakterini gösterir.','Google показывает около 60–70 символов заголовка и около 160 символов описания.')}};
var lsp='amazon';
var RISK=['best seller','bestseller','#1','number one','free shipping','guarantee','guaranteed','cure','cures','treat','treats','prevent','prevents','fda approved','fda-approved','covid','antibacterial','anti-bacterial','antimicrobial','antiviral','non-toxic','eco-friendly','100% natural','hot sale','hot item','on sale','cheapest','limited time'];
var STOP={'and':1,'for':1,'with':1,'the':1,'a':1,'of':1,'to':1,'in':1,'on':1,'or':1,'&':1,'-':1,'by':1,'x':1};
function checkListing(){var c=LS[lsp],t=$('ls_t').value,d=$('ls_d').value,iss=[],okk=[];
  $('ls_dw').hidden=!c.d;
  var tl=t.length;var bar=function(n,max){var r=Math.min(100,n/max*100);return '<div class="gbar ls'+(n>max?' over':'')+'"><i style="width:'+r+'%"></i></div>'};
  var h='<div class="rr"><span>'+L('Title length','Başlığın uzunluğu','Başlık uzunluğu','Длина заголовка')+'</span><b class="'+(tl>c.t?'negt':'')+'">'+tl+' / '+c.t+'</b></div>'+bar(tl,c.t);
  if(c.d){h+='<div class="rr"><span>'+L('Description length','Təsvirin uzunluğu','Açıklama uzunluğu','Длина описания')+'</span><b class="'+(d.length>c.d?'negt':'')+'">'+d.length+' / '+c.d+'</b></div>'+bar(d.length,c.d)}
  if(tl>c.t)iss.push(L('Title is too long.','Başlıq çox uzundur.','Başlık çok uzun.','Заголовок слишком длинный.'));
  if(lsp==='amazon'){var bad=(t.match(/[!$?_{}^¬¦]/g)||[]);if(bad.length)iss.push(L('Not allowed characters: ','Qadağan simvollar: ','Yasak karakterler: ','Запрещённые символы: ')+'<code>'+esc(Array.from(new Set(bad)).join(' '))+'</code>');
    var w={};t.toLowerCase().split(/[\s,\/|]+/).forEach(function(x){x=x.replace(/[^\w\-'%#]/g,'');if(x&&!STOP[x])w[x]=(w[x]||0)+1});var rep=Object.keys(w).filter(function(k){return w[k]>2});if(rep.length)iss.push(L('Words used more than twice: ','2 dəfədən çox təkrarlanan sözlər: ','2 kereden fazla geçen kelimeler: ','Слова чаще двух раз: ')+'<code>'+esc(rep.join(', '))+'</code>')}
  var caps=(t.match(/\b[A-Z]{4,}\b/g)||[]).filter(function(x){return ['USB','LED','HDMI','XXL','XXXL','RGBW','GFCI'].indexOf(x)<0});if(caps.length)iss.push(L('Avoid words in ALL CAPS: ','BÖYÜK HƏRFLƏ yazılmış sözlərdən qaçın: ','TAMAMI BÜYÜK HARF kelimelerden kaçının: ','Избегайте слов ЗАГЛАВНЫМИ: ')+'<code>'+esc(caps.join(', '))+'</code>');
  var all=(t+' '+d).toLowerCase(),rk=RISK.filter(function(r){return new RegExp('(^|[^a-z])'+r.replace(/[.*+?^${}()|[\]\\#]/g,'\\$&')+'([^a-z]|$)').test(all)});
  if(rk.length)iss.push(L('Risky claims (may be removed or need proof): ','Riskli iddialar (silinə və ya sübut tələb edə bilər): ','Riskli iddialar (kaldırılabilir veya kanıt gerektirebilir): ','Рискованные заявления (могут удалить или потребовать доказательств): ')+'<code>'+esc(rk.join(', '))+'</code>');
  if(t.trim()&&!iss.length)okk.push(L('No problems found.','Problem tapılmadı.','Sorun bulunamadı.','Проблем не найдено.'));
  h+=(t.trim()?iss.map(function(x){return '<p class="rwarn">⚠️ '+x+'</p>'}).join('')+okk.map(function(x){return '<p class="rwarn ok">✓ '+x+'</p>'}).join(''):'')+'<p class="fnote">'+c.note+'</p>';
  $('ls_res').innerHTML=h}
seg('ls_p','p',function(p){lsp=p;checkListing()});$('ls_t').addEventListener('input',checkListing);$('ls_d').addEventListener('input',checkListing);checkListing();

/* ================= US SALES CALENDAR ================= */
function nthDow(y,mon,dow,n){var d=new Date(y,mon,1);var add=(dow-d.getDay()+7)%7;return new Date(y,mon,1+add+(n-1)*7)}
function lastDow(y,mon,dow){var d=new Date(y,mon+1,0);return new Date(y,mon,d.getDate()-((d.getDay()-dow+7)%7))}
function easter(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m2=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m2+114)/31),da=((h+l-7*m2+114)%31)+1;return new Date(y,mo-1,da)}
function scEvents(y){var bf=nthDow(y,10,4,4);bf=new Date(bf.getFullYear(),bf.getMonth(),bf.getDate()+1);return[
 {d:new Date(y,1,14),w:6,t:L('Valentine’s Day','Sevgililər günü','Sevgililer Günü','День святого Валентина'),n:L('Gifts, jewellery, candles, personalised items.','Hədiyyələr, zərgərlik, şamlar, fərdi məhsullar.','Hediyeler, takı, mumlar, kişiye özel ürünler.','Подарки, украшения, свечи, персонализированные товары.')},
 {d:easter(y),w:6,t:L('Easter','Pasxa','Paskalya','Пасха'),n:L('Baskets, decorations, kids’ toys.','Səbətlər, bəzəklər, uşaq oyuncaqları.','Sepetler, süslemeler, çocuk oyuncakları.','Корзины, декор, детские игрушки.')},
 {d:nthDow(y,4,0,2),w:6,t:L('Mother’s Day','Analar günü','Anneler Günü','День матери'),n:L('One of the biggest gift days in the US.','ABŞ-da ən böyük hədiyyə günlərindən biri.','ABD\'deki en büyük hediye günlerinden biri.','Один из главных дней подарков в США.')},
 {d:lastDow(y,4,1),w:4,t:L('Memorial Day sales','Memorial Day endirimləri','Memorial Day indirimleri','Распродажи Memorial Day'),n:L('Start of summer: outdoor, garden, BBQ.','Yayın başlanğıcı: açıq hava, bağ, manqal.','Yaz başlangıcı: açık hava, bahçe, mangal.','Начало лета: отдых, сад, барбекю.')},
 {d:nthDow(y,5,0,3),w:6,t:L('Father’s Day','Atalar günü','Babalar Günü','День отца'),n:L('Tools, gadgets, grilling, sports.','Alətlər, qadcetlər, manqal, idman.','Aletler, teknolojik ürünler, mangal, spor.','Инструменты, гаджеты, гриль, спорт.')},
 {d:new Date(y,6,4),w:4,t:L('Independence Day (July 4)','Müstəqillik günü (4 iyul)','Bağımsızlık Günü (4 Temmuz)','День независимости (4 июля)'),n:L('Flags, party, outdoor products.','Bayraqlar, şənlik, açıq hava məhsulları.','Bayraklar, parti, açık hava ürünleri.','Флаги, вечеринки, товары для отдыха.')},
 {d:new Date(y,6,10),w:6,t:L('Amazon Prime Day (about July)','Amazon Prime Day (təxminən iyul)','Amazon Prime Day (yaklaşık Temmuz)','Amazon Prime Day (примерно июль)'),n:L('Amazon announces the exact dates. Deals must be submitted weeks earlier.','Dəqiq tarixi Amazon elan edir. Endirimlər həftələr əvvəl təqdim olunmalıdır.','Kesin tarihleri Amazon açıklar. Fırsatlar haftalar önce gönderilmelidir.','Точные даты объявляет Amazon. Скидки подают за несколько недель.')},
 {d:new Date(y,7,1),w:6,t:L('Back to school','Məktəbə qayıdış','Okula dönüş','Снова в школу'),n:L('Stationery, bags, electronics, kids’ clothes.','Dəftərxana, çantalar, elektronika, uşaq geyimi.','Kırtasiye, çantalar, elektronik, çocuk giyimi.','Канцелярия, рюкзаки, электроника, детская одежда.')},
 {d:new Date(y,9,31),w:8,t:L('Halloween','Halloween','Cadılar Bayramı','Хэллоуин'),n:L('Costumes and decorations – sales start in September.','Kostyumlar və bəzəklər – satış sentyabrda başlayır.','Kostümler ve süslemeler – satışlar Eylül\'de başlar.','Костюмы и декор – продажи стартуют в сентябре.')},
 {d:bf,w:10,t:L('Black Friday','Black Friday','Black Friday','Чёрная пятница'),n:L('Biggest sales week. Send FBA stock early – Q4 storage fees are higher.','Ən böyük satış həftəsi. FBA stokunu tez göndərin – 4-cü rübdə saxlanma haqları yüksəkdir.','En büyük satış haftası. FBA stokunu erken gönderin – 4. çeyrekte depolama ücretleri daha yüksek.','Главная неделя продаж. Отправьте товар на FBA заранее – в 4 квартале хранение дороже.')},
 {d:new Date(bf.getFullYear(),bf.getMonth(),bf.getDate()+3),w:10,t:L('Cyber Monday','Cyber Monday','Cyber Monday','Киберпонедельник'),n:L('Online deals continue after Black Friday.','Onlayn endirimlər Black Friday-dən sonra davam edir.','Online fırsatlar Black Friday\'den sonra devam eder.','Онлайн-скидки продолжаются после Чёрной пятницы.')},
 {d:new Date(y,11,25),w:10,t:L('Christmas','Milad','Noel','Рождество'),n:L('Check last shipping dates – late deliveries mean bad reviews.','Son göndəriş tarixlərini yoxlayın – gecikən çatdırılma pis rəy deməkdir.','Son kargo tarihlerini kontrol edin – geç teslimat kötü yorum demektir.','Проверьте последние даты отправки – опоздания = плохие отзывы.')}]}
function drawCal(){var t0=today(),y=t0.getFullYear();var ev=scEvents(y).concat(scEvents(y+1)).filter(function(e){return e.d>=t0}).sort(function(a,b){return a.d-b.d}).slice(0,12);
  $('sc_list').innerHTML=ev.map(function(e,i){var p=new Date(e.d);p.setDate(p.getDate()-e.w*7);var pl=daysLeft(p);var cls=pl<=0?'bad':(pl<=21?'mid':'');
    return '<div class="dr '+cls+'"><div><b>'+e.t+'</b><small>'+fmtDate(e.d)+' · '+leftTxt(e.d)+'</small><small>'+L('Start preparing','Hazırlığa başlayın','Hazırlığa başlayın','Начать подготовку')+': <b class="inl">'+(pl<=0?L('now','indi','şimdi','сейчас'):fmtDate(p))+'</b></small><small class="nt">'+e.n+'</small></div><span class="ra"><button type="button" class="gc" data-sc="'+i+'">+ '+L('Remind','Xatırlat','Hatırlat','Напомнить')+'</button></span></div>'}).join('');
  $('sc_list').onclick=function(e){var b=e.target.closest('[data-sc]');if(!b)return;var x=ev[+b.dataset.sc];var p=new Date(x.d);p.setDate(p.getDate()-x.w*7);if(p<t0)p=new Date(t0);
    var tmp=document.createElement('div');tmp.innerHTML=x.t;var nm=(tmp.querySelector('.'+lg())||tmp).textContent;
    R.push({t:pick({az:'Hazırlıq: ',en:'Prepare: ',tr:'Hazırlık: ',ru:'Подготовка: '})+nm,d:iso(p),h:'10:00',r:''});store.set('rem',R);drawR();drawToday();b.textContent='✓';b.disabled=true}}
drawCal();
document.addEventListener('langchange',function(){drawOrders();drawProds();drawCont();drawTpl();drawUnits();checkListing();drawCal()});

/* ================= DOCUMENT EXPIRY ================= */
var DC=store.get('docs',[]);
var DT={pass:{az:'Pasport',en:'Passport',tr:'Pasaport',ru:'Паспорт'},card:{az:'Hesablara bağlı kart',en:'Card linked to accounts',tr:'Hesaplara bağlı kart',ru:'Карта, привязанная к аккаунтам'},dom:{az:'Domen / sayt',en:'Domain / website',tr:'Alan adı / site',ru:'Домен / сайт'},addr:{az:'ABŞ biznes ünvanı',en:'US business address',tr:'ABD iş adresi',ru:'Бизнес-адрес в США'},tm8:{az:'Trademark – Section 8',en:'Trademark – Section 8',tr:'Marka – Section 8',ru:'Товарный знак – Section 8'},tm10:{az:'Trademark – 10 illik yenilənmə',en:'Trademark – 10-year renewal',tr:'Marka – 10 yıllık yenileme',ru:'Товарный знак – продление на 10 лет'},itin:{az:'ITIN',en:'ITIN',tr:'ITIN',ru:'ITIN'},oth:{az:'Sənəd',en:'Document',tr:'Belge',ru:'Документ'}};
var DH={tm8:L('Enter the registration date. Section 8 can be filed between the 5th and 6th anniversary – the deadline is the 6th.','Qeydiyyat tarixini yazın. Section 8 5-ci və 6-cı il dönümü arasında verilir – son tarix 6-cı ildir.','Tescil tarihini girin. Section 8, 5. ve 6. yıl dönümü arasında verilir – son tarih 6. yıldır.','Укажите дату регистрации. Section 8 подаётся между 5-й и 6-й годовщиной – крайний срок 6-я.'),
 tm10:L('Enter the registration date. Renewal is due by the 10th anniversary.','Qeydiyyat tarixini yazın. Yenilənmə 10-cu il dönümünədək olmalıdır.','Tescil tarihini girin. Yenileme 10. yıl dönümüne kadar yapılmalı.','Укажите дату регистрации. Продление – до 10-й годовщины.'),
 itin:L('An ITIN not used on a US tax return for 3 years in a row expires on 31 December of the third year.','ABŞ vergi bəyannaməsində 3 il ardıcıl istifadə olunmayan ITIN üçüncü ilin 31 dekabrında etibarsız olur.','ABD vergi beyannamesinde 3 yıl üst üste kullanılmayan ITIN üçüncü yılın 31 Aralık\'ında geçersiz olur.','ITIN, не использованный в декларации США 3 года подряд, истекает 31 декабря третьего года.')};
function dcForm(){var t=$('dc_t').value;$('dc_yw').hidden=t!=='itin';$('dc_dw').hidden=t==='itin';$('dc_dl').innerHTML=(t==='tm8'||t==='tm10')?L('Registration date','Qeydiyyat tarixi','Tescil tarihi','Дата регистрации'):L('Expiry date','Bitmə tarixi','Bitiş tarihi','Дата окончания');$('dc_hint').innerHTML=DH[t]||''}
$('dc_t').addEventListener('change',dcForm);dcForm();
function dcDue(x){if(x.t==='itin')return new Date(x.y+3,11,31);var d=new Date(x.d+'T00:00:00');if(x.t==='tm8')return new Date(d.getFullYear()+6,d.getMonth(),d.getDate());if(x.t==='tm10')return new Date(d.getFullYear()+10,d.getMonth(),d.getDate());return d}
$('dc_add').addEventListener('click',function(){var t=$('dc_t').value,x={id:Date.now(),t:t,n:val('dc_n')};if(t==='itin'){x.y=parseInt($('dc_y').value);if(!(x.y>2000)){$('dc_y').focus();return}}else{x.d=$('dc_d').value;if(!x.d){$('dc_d').focus();return}}
  DC.push(x);store.set('docs',DC);$('dc_n').value='';$('dc_d').value='';$('dc_y').value='';drawDocs();drawAuto();drawToday()});
function docTitle(x){var o=DT[x.t]||DT.oth;return L(o.en,o.az,o.tr,o.ru)+(x.n?' · '+esc(x.n):'')}
function drawDocs(){var rows=DC.slice().sort(function(a,b){return dcDue(a)-dcDue(b)});
  $('dc_list').innerHTML=rows.map(function(x){var due=dcDue(x),k=daysLeft(due),c=k<0?'bad':(k<=30?'bad':(k<=60?'mid':''));
    return '<div class="dr '+c+'"><div><b>'+docTitle(x)+'</b><small>'+(x.t==='tm8'?L('Deadline','Son tarix','Son tarih','Срок')+' ':'')+fmtDate(due)+' · '+(k<0?L('expired','müddəti bitib','süresi doldu','истёк'):leftTxt(due))+'</small></div><span class="ra"><a class="gc" target="_blank" rel="noopener" data-gd="'+x.id+'">Google</a><button type="button" class="gc" data-icd="'+x.id+'">.ics</button><button type="button" class="del" data-ddel="'+x.id+'" aria-label="Delete">×</button></span></div>'}).join('');
  $('dc_list').querySelectorAll('[data-gd]').forEach(function(a){var x=DC.filter(function(y){return String(y.id)===a.dataset.gd})[0];var d=dcDue(x);d.setDate(d.getDate()-60);if(d<today())d=today();var tmp=document.createElement('div');tmp.innerHTML=docTitle(x);a.href=gcal({title:pick({az:'Yenilə: ',en:'Renew: ',tr:'Yenile: ',ru:'Продлить: '})+(tmp.querySelector('.'+lg())||tmp).textContent+(x.n?' '+x.n:''),date:d,desc:fmtDate(dcDue(x))})})}
$('dc_list').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.ddel){DC=DC.filter(function(x){return String(x.id)!==b.dataset.ddel});store.set('docs',DC);drawDocs();drawAuto();drawToday()}
  if(b.dataset.icd){var x=DC.filter(function(y){return String(y.id)===b.dataset.icd})[0];var tmp=document.createElement('div');tmp.innerHTML=docTitle(x);icsFile([{title:(tmp.querySelector('.'+lg())||tmp).textContent,date:dcDue(x),alarms:['-P60D','-P30D','-P7D']}],'document')}});
drawDocs();

/* ================= SUBSCRIPTIONS ================= */
var SB=store.get('subs',[]);
var SBQ=[['Amazon Professional',39.99,'m'],['Shopify Basic',39,'m'],['Etsy Plus',10,'m'],['eBay Store',27.95,'m'],['Domain',15,'y'],['Registered agent',100,'y'],['Amazon payout',0,'w2']];
$('sb_q').innerHTML=SBQ.map(function(q,i){return '<button type="button" data-sq="'+i+'">+ '+q[0]+'</button>'}).join('');
$('sb_q').addEventListener('click',function(e){var b=e.target.closest('[data-sq]');if(!b)return;var q=SBQ[+b.dataset.sq];$('sb_n').value=q[0];$('sb_a').value=q[1]||'';$('sb_c').value=q[2];if(!$('sb_d').value)$('sb_d').value=iso(new Date());$('sb_a').focus()});
$('sb_d').value=iso(new Date());
function sbNext(x){var d=new Date(x.d+'T00:00:00'),t0=today();while(d<t0){if(x.c==='m')d.setMonth(d.getMonth()+1);else if(x.c==='y')d.setFullYear(d.getFullYear()+1);else d.setDate(d.getDate()+14)}return d}
$('sb_add').addEventListener('click',function(){if(!val('sb_n')){$('sb_n').focus();return}SB.push({id:Date.now(),n:val('sb_n'),a:num('sb_a'),c:$('sb_c').value,d:$('sb_d').value||iso(new Date())});store.set('subs',SB);$('sb_n').value='';$('sb_a').value='';drawSubs();drawAuto();drawToday()});
var CY={m:L('month','ay','ay','мес.'),y:L('year','il','yıl','год'),w2:L('2 weeks','2 həftə','2 hafta','2 нед.')};
function drawSubs(){var mo=0,inc=0;SB.forEach(function(x){if(x.c==='w2')inc+=x.a*26/12;else mo+=x.c==='m'?x.a:x.a/12});
  $('sb_sum').innerHTML=SB.length?'<div><small>'+L('Costs per month','Aylıq xərc','Aylık gider','Расходы в месяц')+'</small><b>'+m(mo)+'</b></div><div><small>'+L('Per year','İllik','Yıllık','В год')+'</small><b>'+m(mo*12)+'</b></div>':'';
  var rows=SB.slice().sort(function(a,b){return sbNext(a)-sbNext(b)});
  $('sb_list').innerHTML=rows.map(function(x){var d=sbNext(x),k=daysLeft(d),c=x.c==='w2'?'inc':(k<=3?'mid':'');
    return '<div class="dr '+c+'"><div><b>'+(x.c==='w2'?'💰 ':'')+esc(x.n)+(x.a?' · '+m(x.a):'')+' <small class="inl">/ '+CY[x.c]+'</small></b><small>'+L('Next','Növbəti','Sonraki','Следующий')+': '+fmtDate(d)+' · '+leftTxt(d)+'</small></div><span class="ra"><a class="gc" target="_blank" rel="noopener" data-gs="'+x.id+'">Google</a><button type="button" class="del" data-sdel="'+x.id+'" aria-label="Delete">×</button></span></div>'}).join('');
  $('sb_list').querySelectorAll('[data-gs]').forEach(function(a){var x=SB.filter(function(y){return String(y.id)===a.dataset.gs})[0];a.href=gcal({title:x.n+(x.a?' $'+x.a:''),date:sbNext(x),rrule:x.c==='m'?'MONTHLY':x.c==='y'?'YEARLY':'WEEKLY;INTERVAL=2'})})}
$('sb_list').addEventListener('click',function(e){var b=e.target.closest('[data-sdel]');if(!b)return;SB=SB.filter(function(x){return String(x.id)!==b.dataset.sdel});store.set('subs',SB);drawSubs();drawAuto();drawToday()});
drawSubs();

/* ================= AUTO ALERTS ================= */
function autoAlerts(){var out=[];
  OR.forEach(function(o){var age=-daysLeft(new Date(o.d+'T00:00:00'));
    if(o.st==='new'&&age>=2)out.push({lv:2,t:L('Order not sent to supplier: ','Sifariş təchizatçıya verilməyib: ','Sipariş tedarikçiye verilmedi: ','Заказ не передан поставщику: ')+esc(o.p||o.c||''),s:age+' '+L('days','gün','gün','дн.'),go:'work'});
    if(o.st==='ord'&&age>=5)out.push({lv:1,t:L('Ask the supplier for tracking: ','Təchizatçıdan izləmə nömrəsi istəyin: ','Tedarikçiden takip numarası isteyin: ','Запросите трек у поставщика: ')+esc(o.p||''),s:age+' '+L('days since order','gündür sifariş verilib','gündür sipariş verildi','дн. с заказа'),go:'msg'});
    if(o.st==='dlv'&&!o.rv&&['Etsy','Shopify','eBay'].indexOf(o.pl)>-1&&o.dt){var since=-daysLeft(new Date(o.dt+'T00:00:00'));if(since>=7)out.push({lv:0,t:L('Ask for a review: ','Rəy istəyin: ','Yorum isteyin: ','Попросите отзыв: ')+esc(o.c||o.p||''),s:o.pl,go:'msg',rv:o.id})}});
  DC.forEach(function(x){var k=daysLeft(dcDue(x));if(k<=60)out.push({lv:k<=30?2:1,t:docTitle(x),s:k<0?L('expired','müddəti bitib','süresi doldu','истёк'):leftTxt(dcDue(x)),go:'rem'})});
  SB.forEach(function(x){var d=sbNext(x),k=daysLeft(d);if(k<=3&&x.c!=='w2')out.push({lv:1,t:esc(x.n)+(x.a?' · '+m(x.a):''),s:leftTxt(d),go:'rem'})});
  R.forEach(function(r){if(daysLeft(new Date(r.d+'T00:00:00'))<0)out.push({lv:2,t:L('Overdue: ','Gecikən: ','Geciken: ','Просрочено: ')+esc(r.t),s:fmtDate(new Date(r.d+'T00:00:00')),go:'rem'})});
  return out.sort(function(a,b){return b.lv-a.lv})}
function drawAuto(){var a=autoAlerts();
  $('au_list').innerHTML=a.length?a.map(function(x){return '<div class="dr '+(x.lv===2?'bad':x.lv===1?'mid':'')+'"><div><b>'+x.t+'</b><small>'+x.s+'</small></div><span class="ra">'+(x.rv?'<button type="button" class="gc ok" data-rvd="'+x.rv+'">✓</button>':'')+'<button type="button" class="gc" data-go="'+x.go+'">'+L('Open','Aç','Aç','Открыть')+' →</button></span></div>'}).join(''):'<p class="rwarn ok">✓ '+L('All good – nothing needs attention.','Hər şey qaydasındadır – diqqət tələb edən yoxdur.','Her şey yolunda – dikkat gerektiren yok.','Всё в порядке – ничего не требует внимания.')+'</p>';
  try{var n=a.filter(function(x){return x.lv>=1}).length;if('setAppBadge' in navigator){n?navigator.setAppBadge(n):navigator.clearAppBadge()}}catch(e){}}
document.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(b){show(b.dataset.go);history.replaceState(null,'','#'+b.dataset.go);window.scrollTo({top:document.querySelector('.atabs').offsetTop-80,behavior:'smooth'})}
  var r=e.target.closest('[data-rvd]');if(r){OR.forEach(function(o){if(String(o.id)===r.dataset.rvd)o.rv=1});store.set('ord',OR);drawAuto()}});
$('o_list').addEventListener('change',function(e){var s=e.target.closest('.ost');if(!s)return;OR.forEach(function(o){if(String(o.id)===s.dataset.oid&&s.value==='dlv'&&!o.dt)o.dt=iso(new Date())});store.set('ord',OR);drawAuto()});
drawAuto();
/* today: add alerts on top of "coming up" */
var _dt=drawToday;drawToday=function(){_dt();var a=autoAlerts().filter(function(x){return x.lv>=1}).slice(0,3);if(a.length)$('tm_up').innerHTML='<div class="alrt">'+a.map(function(x){return '<div class="upr soon"><b>⚠️ '+x.t+'</b><small>'+x.s+'</small></div>'}).join('')+'</div>'+$('tm_up').innerHTML};
drawToday();
document.addEventListener('langchange',function(){dcForm();drawDocs();drawSubs();drawAuto()});
['m_add'].forEach(function(id){$(id).addEventListener('click',drawAuto)});$('m_list').addEventListener('click',function(){setTimeout(drawAuto,0)});

/* ================= PER-PRODUCT PROFIT (ledger) ================= */
function drawPP(){var key=ym(bm),rows=B.filter(function(x){return x.d.slice(0,7)===key&&x.n}),pp={};
  rows.forEach(function(x){var k=x.n.trim();if(!k)return;pp[k]=pp[k]||{s:0,e:0,q:0};if(x.t==='s'){pp[k].s+=x.a;pp[k].q+=(x.q||1)}else pp[k].e+=x.a});
  var ks=Object.keys(pp).filter(function(k){return pp[k].s>0||pp[k].e>0}).sort(function(a,b){return (pp[b].s-pp[b].e)-(pp[a].s-pp[a].e)});
  $('b_pp').innerHTML=ks.length?'<div class="tw"><table class="gt ppt"><thead><tr><th>'+L('Product','Məhsul','Ürün','Товар')+'</th><th>'+L('Sales','Satış','Satış','Продажи')+'</th><th>'+L('Expenses','Xərc','Gider','Расходы')+'</th><th>'+L('Profit','Mənfəət','Kâr','Прибыль')+'</th></tr></thead><tbody>'+ks.map(function(k){var p=pp[k],n2=p.s-p.e;return '<tr class="'+(n2<0?'lossr':'')+'"><td><b>'+esc(k)+'</b>'+(p.q?' <small>×'+p.q+'</small>':'')+'</td><td>'+m(p.s)+'</td><td>'+m(p.e)+'</td><td><b class="'+(n2<0?'negt':'post')+'">'+m(n2)+'</b></td></tr>'}).join('')+'</tbody></table></div>':'<p class="fnote">'+L('Add product names to sales and expenses to see this.','Bunu görmək üçün satış və xərclərə məhsul adını yazın.','Bunu görmek için satış ve giderlere ürün adı yazın.','Укажите названия товаров в продажах и расходах.')+'</p>'}
var _db=drawBook;drawBook=function(){_db();drawPP()};drawBook();

/* ================= AD LOG ================= */
var AD=store.get('adlog',[]);$('ad_d').value=iso(new Date());
var ADC={meta:'Meta',tt:'TikTok',gg:'Google',amz:'Amazon PPC',oth:pick({az:'Digər',en:'Other',tr:'Diğer',ru:'Другое'})};
var adbe=store.get('adbe',2);$('ad_be').value=adbe;$('ad_be').addEventListener('input',function(){adbe=parseFloat(this.value)||0;store.set('adbe',adbe);drawAd()});
$('ad_add').addEventListener('click',function(){var sp=num('ad_s');if(!(sp>0)){$('ad_s').focus();return}var e={id:Date.now(),d:val('ad_d')||iso(new Date()),c:$('ad_c').value,s:sp,r:num('ad_r'),o:num('ad_o')};AD.push(e);store.set('adlog',AD);
  if($('ad_book').checked){B.push({id:Date.now()+2,t:'e',d:e.d,a:sp,c:'ads',n:''});store.set('book',B);drawBook();drawToday()}
  ['ad_s','ad_r','ad_o'].forEach(function(i){$(i).value=''});drawAd()});
function drawAd(){var t0=today(),from=new Date(t0);from.setDate(from.getDate()-29);var last=AD.filter(function(x){return new Date(x.d+'T00:00:00')>=from});
  var S=0,Rv=0,Oo=0;last.forEach(function(x){S+=x.s;Rv+=x.r;Oo+=x.o});var roas=S>0?Rv/S:0;
  $('ad_sum').innerHTML=AD.length?'<div><small>'+L('Spend, 30 days','Xərc, 30 gün','Harcama, 30 gün','Расход, 30 дн.')+'</small><b>'+m(S)+'</b></div><div><small>'+L('Ad sales','Reklam satışı','Reklam satışı','Продажи')+'</small><b>'+m(Rv)+'</b></div><div class="'+(roas>=adbe?'pos':'neg')+'"><small>ROAS</small><b>'+roas.toFixed(2)+'</b><em>'+(Oo?'CPA '+m(S/Oo):'')+'</em></div>':'';
  var days={};AD.forEach(function(x){days[x.d]=days[x.d]||{s:0,r:0};days[x.d].s+=x.s;days[x.d].r+=x.r});var dk=Object.keys(days).sort().slice(-14),mx=1;dk.forEach(function(k){mx=Math.max(mx,days[k].s,days[k].r)});
  $('ad_chart').innerHTML=dk.length?dk.map(function(k){var v=days[k],ro=v.s?v.r/v.s:0;return '<div class="bc"><div class="bars"><i class="e" style="height:'+(v.s/mx*100)+'%"></i><i class="s" style="height:'+(v.r/mx*100)+'%"></i></div><b class="'+(ro<adbe?'neg':'')+'">'+ro.toFixed(1)+'</b><small>'+k.slice(8)+'.'+k.slice(5,7)+'</small></div>'}).join('')+'<p class="lgd"><i class="e"></i>'+L('spend','xərc','harcama','расход')+' <i class="s"></i>'+L('sales','satış','satış','продажи')+' · '+L('number = ROAS','rəqəm = ROAS','sayı = ROAS','число = ROAS')+'</p>':'';
  var rows=AD.slice().sort(function(a,b){return b.d.localeCompare(a.d)||b.id-a.id}).slice(0,30);
  $('ad_list').innerHTML=rows.map(function(x){var ro=x.s?x.r/x.s:0;return '<div class="dr '+(ro<adbe?'mid':'sale')+'"><div><b>'+ADC[x.c]+' · ROAS '+ro.toFixed(2)+'</b><small>'+fmtDate(new Date(x.d+'T00:00:00'))+' · '+L('spend','xərc','harcama','расход')+' '+m(x.s)+' · '+L('sales','satış','satış','продажи')+' '+m(x.r)+(x.o?' · '+x.o+' '+L('orders','sifariş','sipariş','заказов'):'')+'</small></div><button type="button" class="del" data-adel="'+x.id+'" aria-label="Delete">×</button></div>'}).join('')}
$('ad_list').addEventListener('click',function(e){var b=e.target.closest('[data-adel]');if(!b)return;AD=AD.filter(function(x){return String(x.id)!==b.dataset.adel});store.set('adlog',AD);drawAd()});
drawAd();

/* ================= HANDMADE COST ================= */
var HM=store.get('hm',[{n:'',p:12,q:10,u:1},{n:'',p:5,q:50,u:2}]);
function drawHmRows(){$('hm_rows').innerHTML='<div class="mrh"><span>'+L('Material','Material','Malzeme','Материал')+'</span><span>'+L('Pack price $','Paket qiyməti $','Paket fiyatı $','Цена упаковки $')+'</span><span>'+L('Pack qty','Paketdə say','Paketteki adet','В упаковке')+'</span><span>'+L('Used per item','Bir məhsula','Ürün başına','На изделие')+'</span><span></span></div>'+HM.map(function(r,i){return '<div class="mr" data-i="'+i+'"><span class="fi"><input type="text" data-k="n" value="'+esc(r.n)+'" placeholder="'+pick({az:'məs. mum',en:'e.g. wax',tr:'ör. mum',ru:'напр. воск'})+'"></span><span class="fi"><input type="number" inputmode="decimal" data-k="p" value="'+r.p+'" min="0" step="0.01"></span><span class="fi"><input type="number" inputmode="decimal" data-k="q" value="'+r.q+'" min="0" step="any"></span><span class="fi"><input type="number" inputmode="decimal" data-k="u" value="'+r.u+'" min="0" step="any"></span><button type="button" class="del" data-hdel="'+i+'">×</button></div>'}).join('')}
$('hm_rows').addEventListener('input',function(e){var inp=e.target.closest('input');if(!inp)return;var i=+inp.closest('.mr').dataset.i,k=inp.dataset.k;HM[i][k]=k==='n'?inp.value:(parseFloat(inp.value)||0);store.set('hm',HM);calcHm()});
$('hm_rows').addEventListener('click',function(e){var b=e.target.closest('[data-hdel]');if(!b)return;HM.splice(+b.dataset.hdel,1);store.set('hm',HM);drawHmRows();calcHm()});
$('hm_addrow').addEventListener('click',function(){HM.push({n:'',p:0,q:1,u:1});store.set('hm',HM);drawHmRows();calcHm()});
function calcHm(){var mat=0;HM.forEach(function(r){if(r.q>0)mat+=r.p/r.q*r.u});var lab=n('hm_min')/60*n('hm_rate'),pk=n('hm_pack'),ot=n('hm_oth'),cost=mat+lab+pk+ot,fee=n('hm_fee')/100,mg=n('hm_mg')/100;
  var price=(1-fee-mg)>0?cost/(1-fee-mg):NaN;
  var h='<div class="hbig good"><small>'+L('Suggested price','Tövsiyə olunan qiymət','Önerilen fiyat','Рекомендуемая цена')+'</small><strong>'+(isFinite(price)?m(price):'—')+'</strong><em>'+L('cost per item','bir məhsulun maya dəyəri','ürün başına maliyet','себестоимость изделия')+' '+m(cost)+'</em></div>';
  h+=row(L('Materials','Materiallar','Malzemeler','Материалы'),m(mat))+row(L('Your time','Sizin vaxtınız','Zamanınız','Ваше время'),m(lab))+row(L('Packaging and other','Qablaşdırma və digər','Ambalaj ve diğer','Упаковка и прочее'),m(pk+ot));
  h+=row(L('Wholesale price (cost × 2)','Topdan qiymət (maya × 2)','Toptan fiyat (maliyet × 2)','Оптовая цена (себест. × 2)'),m(cost*2),'hl')+row(L('Retail by the classic rule (cost × 4)','Klassik qaydaya görə pərakəndə (maya × 4)','Klasik kurala göre perakende (maliyet × 4)','Розница по классике (себест. × 4)'),m(cost*4),'hl');
  if(isFinite(price))h+='<p class="fnote">'+L('At the suggested price you keep','Tövsiyə olunan qiymətlə sizə qalır','Önerilen fiyatla size kalan','При рекомендуемой цене у вас остаётся')+' '+m(price-price*fee-cost)+' '+L('per item after fees, plus your hourly pay.','komissiyadan sonra, üstəgəl saat haqqınız.','komisyondan sonra, artı saat ücretiniz.','после комиссии, плюс ваша почасовая оплата.')+' <button type="button" class="lnk" id="hm_use">'+L('Open in profit calculator','Mənfəət kalkulyatorunda aç','Kâr hesaplayıcıda aç','Открыть в калькуляторе прибыли')+'</button></p>';
  h+=cta(L('Sell on Etsy with a US company – we set it up','Etsy-də ABŞ şirkəti ilə satın – biz qururuq','Etsy\'de ABD şirketiyle satın – biz kuruyoruz','Продавайте на Etsy с компанией в США – мы всё настроим'),'pricing.html#llc');$('hm_res').innerHTML=h;
  var u=$('hm_use');if(u)u.onclick=function(){setPlat('etsy');$('p_price').value=price.toFixed(2);$('p_cost').value=(mat+pk+ot).toFixed(2);$('p_ship').value=0;$('p_ads').value=0;$('p_oth').value=lab.toFixed(2);calcProfit();$('t-profit').scrollIntoView({behavior:'smooth'})}}
['hm_min','hm_rate','hm_pack','hm_oth','hm_fee','hm_mg'].forEach(function(id){$(id).addEventListener('input',calcHm)});drawHmRows();calcHm();

/* ================= INFLUENCER ================= */
function calcInf(){var p=n('if_p'),c=n('if_c'),pc2=n('if_pc')/100,smp=n('if_smp'),cr=Math.round(n('if_n')),s=Math.round(n('if_s'));
  var per=p-c-p*pc2,samples=smp*cr,tot=per*s-samples,be=per>0?Math.ceil(samples/per):Infinity,maxpc=p>0?(p-c)/p*100:0;
  var h='<div class="hbig '+(tot<0?'bad':'good')+'"><small>'+L('Campaign result','Kampaniyanın nəticəsi','Kampanya sonucu','Итог кампании')+'</small><strong>'+m(tot)+'</strong><em>'+s+' '+L('sales','satış','satış','продаж')+' · '+cr+' '+L('creators','bloger','influencer','блогеров')+'</em></div>';
  h+=row(L('Profit per sale after commission','Komissiyadan sonra bir satışın mənfəəti','Komisyon sonrası satış başına kâr','Прибыль с продажи после комиссии'),m(per))+row(L('Samples cost','Nümunələrin xərci','Numune maliyeti','Стоимость образцов'),m(samples))+row(L('Sales needed to break even','Zərərsiz olmaq üçün lazım olan satış','Başa baş için gereken satış','Продаж до безубыточности'),isFinite(be)?be:'—','hl')+row(L('Max commission before loss','Zərərə düşməmək üçün maksimum komissiya','Zarar etmeden azami komisyon','Макс. комиссия без убытка'),pc(maxpc),'hl');
  if(per<=0)h+='<p class="rwarn">'+L('Commission is too high for this price.','Bu qiymət üçün komissiya çox yüksəkdir.','Bu fiyat için komisyon çok yüksek.','Комиссия слишком высока для этой цены.')+'</p>';
  h+='<p class="fnote">'+L('On TikTok Shop the platform fee is extra – include it in “All costs”.','TikTok Shop-da platforma komissiyası ayrıcadır – onu “Bir məhsulun xərci”nə daxil edin.','TikTok Shop\'ta platform komisyonu ayrıdır – “Birim maliyet”e ekleyin.','В TikTok Shop комиссия площадки отдельно – включите её в «Затраты на ед.».')+'</p>';$('if_res').innerHTML=h}
['if_p','if_c','if_pc','if_smp','if_n','if_s'].forEach(function(id){$(id).addEventListener('input',calcInf)});calcInf();

/* ================= IMPORT ORDERS ================= */
var IM=store.get('imp',[]),IMS=['po','prod','qc','ship','cust','wh'];
$('im_add').addEventListener('click',function(){if(!val('im_s')&&!val('im_p')){$('im_p').focus();return}IM.push({id:Date.now(),s:val('im_s'),p:val('im_p'),a:num('im_a'),dep:$('im_dep').value===''?30:num('im_dep'),eta:val('im_eta'),st:$('im_st').value,dp:0,bp:0});store.set('imp',IM);['im_s','im_p','im_a','im_dep','im_eta'].forEach(function(i){$(i).value=''});drawImp();drawAuto()});
function imSel(x){return '<select class="ost" data-iid="'+x.id+'">'+IMS.map(function(k){var op=document.querySelector('#im_st option[value="'+k+'"]');return '<option value="'+k+'"'+(x.st===k?' selected':'')+'>'+JSON.parse(op.dataset.t)[lg()]+'</option>'}).join('')+'</select>'}
function drawImp(){var rows=IM.slice().sort(function(a,b){return (a.st==='wh')-(b.st==='wh')||(a.eta||'9').localeCompare(b.eta||'9')});
  $('im_list').innerHTML=rows.length?rows.map(function(x){var dep=x.a*x.dep/100,bal=x.a-dep,step=IMS.indexOf(x.st);var eta=x.eta?new Date(x.eta+'T00:00:00'):null;
    return '<div class="dr imp st-'+(x.st==='wh'?'dlv':'shp')+'"><div><b>'+esc(x.p||'—')+(x.s?' · '+esc(x.s):'')+(x.a?' · '+m(x.a):'')+'</b><div class="steps">'+IMS.map(function(k,i){return '<i class="'+(i<=step?'on':'')+'"></i>'}).join('')+'</div>'+
    (eta?'<small>'+L('Arrival','Gəliş','Varış','Прибытие')+': '+fmtDate(eta)+' · '+leftTxt(eta)+'</small>':'')+
    (x.a?'<small class="pays"><label><input type="checkbox" data-ip="dp" data-id="'+x.id+'"'+(x.dp?' checked':'')+'> '+L('Deposit','İlkin','Ön ödeme','Аванс')+' '+x.dep+'% · '+m(dep)+'</label> <label><input type="checkbox" data-ip="bp" data-id="'+x.id+'"'+(x.bp?' checked':'')+'> '+L('Balance','Qalan','Kalan','Остаток')+' · '+m(bal)+'</label></small>':'')+'</div><span class="ra">'+imSel(x)+'<button type="button" class="del" data-idel="'+x.id+'">×</button></span></div>'}).join(''):'<p class="fnote">'+L('No shipments yet.','Hələ yük yoxdur.','Henüz sevkiyat yok.','Партий пока нет.')+'</p>'}
$('im_list').addEventListener('change',function(e){var s=e.target.closest('[data-iid]');if(s){IM.forEach(function(x){if(String(x.id)===s.dataset.iid)x.st=s.value})}var c=e.target.closest('[data-ip]');if(c){IM.forEach(function(x){if(String(x.id)===c.dataset.id)x[c.dataset.ip]=c.checked?1:0})}store.set('imp',IM);drawImp();drawAuto()});
$('im_list').addEventListener('click',function(e){var b=e.target.closest('[data-idel]');if(!b)return;IM=IM.filter(function(x){return String(x.id)!==b.dataset.idel});store.set('imp',IM);drawImp();drawAuto()});
drawImp();

/* ================= IDEAS ================= */
var ID=store.get('ideas',[]),IDS=['new','wip','live'];
var IDL={new:L('Idea','İdeya','Fikir','Идея'),wip:L('In progress','Hazırlanır','Hazırlanıyor','В работе'),live:L('Live','Satışda','Satışta','В продаже')};
$('id_add').addEventListener('click',function(){if(!val('id_t')){$('id_t').focus();return}ID.unshift({id:Date.now(),t:val('id_t'),k:$('id_k').value,s:'new',d:iso(new Date())});store.set('ideas',ID);$('id_t').value='';drawIdeas()});
function drawIdeas(){$('id_list').innerHTML=ID.length?ID.map(function(x){return '<div class="dr idea id-'+x.s+'"><div><b>'+esc(x.t)+'</b><small>'+optLabel('id_k',x.k)+' · '+fmtDate(new Date(x.d+'T00:00:00'))+'</small></div><span class="ra"><select class="ost" data-idid="'+x.id+'">'+IDS.map(function(k){var tmp=document.createElement('div');tmp.innerHTML=IDL[k];return '<option value="'+k+'"'+(x.s===k?' selected':'')+'>'+(tmp.querySelector('.'+lg())||tmp).textContent+'</option>'}).join('')+'</select><button type="button" class="del" data-iddel="'+x.id+'">×</button></span></div>'}).join(''):'<p class="fnote">'+L('No ideas yet.','Hələ ideya yoxdur.','Henüz fikir yok.','Идей пока нет.')+'</p>'}
$('id_list').addEventListener('change',function(e){var s=e.target.closest('[data-idid]');if(!s)return;ID.forEach(function(x){if(String(x.id)===s.dataset.idid)x.s=s.value});store.set('ideas',ID);drawIdeas()});
$('id_list').addEventListener('click',function(e){var b=e.target.closest('[data-iddel]');if(!b)return;ID=ID.filter(function(x){return String(x.id)!==b.dataset.iddel});store.set('ideas',ID);drawIdeas()});
drawIdeas();

/* ================= WITHDRAW CALC ================= */
function calcWd(){var a=n('wd_a'),p2=n('wd_p')/100,f=n('wd_f'),net=a-a*p2-f;$('wd_res').innerHTML=row(L('Fees','Komissiya','Ücretler','Комиссии'),m(a*p2+f))+row(L('You receive','Əlinizə çatır','Elinize geçen','Вы получите'),m(net),'hl')+(FX&&FX.r?row('≈ AZN',(net*FX.r.AZN).toFixed(2)+' ₼')+row('≈ TRY',(net*FX.r.TRY).toLocaleString('en-US',{maximumFractionDigits:0})+' ₺'):'')}
['wd_a','wd_p','wd_f'].forEach(function(id){$(id).addEventListener('input',calcWd)});calcWd();

/* ================= START PLAN ================= */
function planHTML(){var b=$('pl_b').value,t=$('pl_t').value,k=$('pl_k').value,c=$('pl_c').value,llc=$('pl_l').value==='y';var model,why,svc=[];
  if(k==='y'&&b!=='l'){model=L('Etsy + print on demand / handmade','Etsy + print on demand / əl işi','Etsy + print on demand / el yapımı','Etsy + печать по запросу / хендмейд');why=L('You can create – that is your advantage. Little money needed, no stock.','Yaratmağı bacarırsınız – bu sizin üstünlüyünüzdür. Az pul lazımdır, stok yoxdur.','Üretebiliyorsunuz – bu sizin avantajınız. Az para gerekir, stok yok.','Вы умеете создавать – это ваше преимущество. Мало денег, без склада.')}
  else if(b==='l'&&t==='l'){model=L('Amazon FBA – wholesale or own brand','Amazon FBA – topdan və ya öz brend','Amazon FBA – toptan ya da kendi marka','Amazon FBA – опт или свой бренд');why=L('Enough budget and time for products with stock and higher margin.','Stoklu və yüksək marjalı məhsullar üçün kifayət qədər büdcə və vaxt var.','Stoklu ve yüksek marjlı ürünler için yeterli bütçe ve zaman var.','Достаточно бюджета и времени для товара со складом и высокой маржой.')}
  else if(b==='s'){model=L('Amazon dropshipping (no stock)','Amazon dropshipping (stoksuz)','Amazon dropshipping (stoksuz)','Дропшиппинг на Amazon (без склада)');why=L('The lowest start: you buy only after the customer pays. Needs strict rules – learn them first.','Ən aşağı başlanğıc: məhsulu müştəri ödədikdən sonra alırsınız. Qaydalara ciddi əməl tələb edir – əvvəlcə öyrənin.','En düşük başlangıç: ürünü müşteri ödedikten sonra alırsınız. Kurallara sıkı uyum ister – önce öğrenin.','Самый низкий порог: покупаете после оплаты клиента. Строгие правила – сначала изучите их.');svc.push([L('Amazon dropshipping training','Amazon dropshipping təlimi','Amazon dropshipping eğitimi','Обучение дропшиппингу на Amazon'),'pricing.html#ecom'])}
  else{model=L('Shopify store or TikTok Shop (dropshipping)','Shopify mağazası və ya TikTok Shop (dropshipping)','Shopify mağazası ya da TikTok Shop (dropshipping)','Магазин Shopify или TikTok Shop (дропшиппинг)');why=L('Your own brand and customers; part of the budget goes to ads.','Öz brendiniz və müştəriləriniz olur; büdcənin bir hissəsi reklama gedir.','Kendi markanız ve müşterileriniz olur; bütçenin bir kısmı reklama gider.','Свой бренд и клиенты; часть бюджета уходит на рекламу.');svc.push([L('Shopify store setup','Shopify mağazasının qurulması','Shopify mağaza kurulumu','Настройка магазина Shopify'),'pricing.html#ecom'])}
  if(!llc)svc.unshift([L('US company (LLC) + EIN','ABŞ şirkəti (LLC) + EIN','ABD şirketi (LLC) + EIN','Компания в США (LLC) + EIN'),'pricing.html#llc']);
  var warn='';if(c==='ru')warn='<p class="rwarn">'+L('Amazon and Etsy do not accept new sellers from Russia and Belarus – a US company is the main way.','Amazon və Etsy Rusiya və Belarusdan yeni satıcı qəbul etmir – əsas yol ABŞ şirkətidir.','Amazon ve Etsy Rusya ve Belarus\'tan yeni satıcı kabul etmiyor – ana yol ABD şirketi.','Amazon и Etsy не принимают новых продавцов из России и Беларуси – основной путь: компания в США.')+'</p>';
  else if(c==='tr'&&!llc)warn='<p class="rwarn mid">'+L('From Türkiye, Amazon requires a registered company – a Turkish or a US one.','Türkiyədən Amazon qeydiyyatlı şirkət tələb edir – Türkiyə və ya ABŞ şirkəti.','Türkiye\'den Amazon kayıtlı şirket ister – Türk ya da ABD şirketi.','Из Турции Amazon требует компанию – турецкую или американскую.')+'</p>';
  else if(c==='az'&&!llc&&k==='y')warn='<p class="rwarn mid">'+L('Etsy Payments is not available for shops in Azerbaijan – open the shop with a US company.','Etsy Payments Azərbaycandakı mağazalar üçün yoxdur – mağazanı ABŞ şirkəti ilə açın.','Etsy Payments Azerbaycan\'daki mağazalar için yok – mağazayı ABD şirketiyle açın.','Etsy Payments недоступен для магазинов в Азербайджане – откройте магазин на компанию в США.')+'</p>';
  var W=[[L('Week 1 – set up','1-ci həftə – hazırlıq','1. hafta – hazırlık','Неделя 1 – подготовка'),[llc?L('Check your company documents and bank account','Şirkət sənədlərini və bank hesabını yoxlayın','Şirket belgelerini ve banka hesabını kontrol edin','Проверьте документы компании и счёт'):L('Open the company and get the EIN','Şirkəti açın və EIN alın','Şirketi açın ve EIN alın','Откройте компанию и получите EIN'),L('Open a payment account (Payoneer / Wise / Mercury)','Ödəniş hesabı açın (Payoneer / Wise / Mercury)','Ödeme hesabı açın (Payoneer / Wise / Mercury)','Откройте платёжный счёт (Payoneer / Wise / Mercury)'),L('Register on the platform','Platformada qeydiyyatdan keçin','Platforma kaydolun','Зарегистрируйтесь на площадке'),L('Add your tax dates in “Remind”','Vergi tarixlərini “Xatırlat” bölməsinə əlavə edin','Vergi tarihlerini “Hatırlat” bölümüne ekleyin','Добавьте налоговые даты в «Напомнить»')]],
   [L('Week 2 – find products','2-ci həftə – məhsul axtarışı','2. hafta – ürün araştırması','Неделя 2 – поиск товаров'),[L('Save 20 product ideas in “Product research”','“Məhsul araşdırması”na 20 məhsul yazın','“Ürün araştırması”na 20 ürün kaydedin','Сохраните 20 товаров в «Поиск товаров»'),L('Check profit with real fees','Real komissiyalarla mənfəəti yoxlayın','Gerçek komisyonlarla kârı kontrol edin','Проверьте прибыль с реальными комиссиями'),L('Keep only products with 20%+ margin','Yalnız 20%+ marjalı məhsulları saxlayın','Sadece %20+ marjlı ürünleri tutun','Оставьте товары с маржой от 20%'),L('Order 1–2 samples','1–2 nümunə sifariş edin','1–2 numune sipariş edin','Закажите 1–2 образца')]],
   [L('Week 3 – list and launch','3-cü həftə – satışa çıxarın','3. hafta – listeleyin ve başlatın','Неделя 3 – запуск'),[L('Create the first 5–10 listings','İlk 5–10 listinqi yaradın','İlk 5–10 listelemeyi oluşturun','Создайте первые 5–10 листингов'),L('Check titles with the listing checker','Başlıqları listinq yoxlayıcısı ilə yoxlayın','Başlıkları listeleme kontrolüyle kontrol edin','Проверьте заголовки в «Проверке листинга»'),L('Prepare message templates','Mesaj şablonlarını hazırlayın','Mesaj şablonlarını hazırlayın','Подготовьте шаблоны сообщений'),b==='s'?L('Start without ads','Reklamsız başlayın','Reklamsız başlayın','Начните без рекламы'):L('Start a small ad test ($5–10 a day)','Kiçik reklam testi başladın (gündə $5–10)','Küçük reklam testi başlatın (günde 5–10 $)','Запустите тест рекламы ($5–10 в день)')]],
   [L('Week 4 – first sales','4-cü həftə – ilk satışlar','4. hafta – ilk satışlar','Неделя 4 – первые продажи'),[L('Ship every order on time','Hər sifarişi vaxtında göndərin','Her siparişi zamanında gönderin','Отправляйте каждый заказ вовремя'),L('Write every sale and expense in the ledger','Hər satışı və xərci dəftərə yazın','Her satışı ve gideri deftere yazın','Записывайте каждую продажу и расход'),L('Look at results: keep what sells, drop the rest','Nəticəyə baxın: satılanı saxlayın, qalanını çıxarın','Sonuçlara bakın: satanı tutun, gerisini bırakın','Анализ: оставьте продаваемое, остальное уберите'),L('Set next month’s profit goal','Növbəti ayın mənfəət hədəfini qoyun','Gelecek ayın kâr hedefini koyun','Поставьте цель по прибыли на следующий месяц')]]];
  return '<div class="hbig good plr"><small>'+L('Best fit for you','Sizə ən uyğun','Size en uygun','Вам подходит')+'</small><strong class="pm">'+model+'</strong><em>'+why+'</em></div>'+warn+'<div class="weeks">'+W.map(function(w){return '<div class="wk"><h4>'+w[0]+'</h4><ul>'+w[1].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div>'}).join('')+'</div>'+
    (svc.length?'<h4>'+L('We can do these steps for you','Bu addımları sizin yerinizə edə bilərik','Bu adımları sizin yerinize yapabiliriz','Эти шаги можем сделать за вас')+'</h4>'+svc.map(function(s2){return cta(s2[0],s2[1])}).join(''):'')+cta(L('Free 20-minute consultation','Pulsuz 20 dəqiqəlik konsultasiya','Ücretsiz 20 dakikalık danışmanlık','Бесплатная консультация 20 минут'),'https://calendar.app.google/WBRooiocA2C4UcoT8',true)}
function drawPlan(){$('pl_res').innerHTML=planHTML();store.set('plan',{b:$('pl_b').value,t:$('pl_t').value,k:$('pl_k').value,c:$('pl_c').value,l:$('pl_l').value})}
(function(){var pv=store.get('plan',null);if(pv){$('pl_b').value=pv.b;$('pl_t').value=pv.t;$('pl_k').value=pv.k;$('pl_c').value=pv.c;$('pl_l').value=pv.l}})();
['pl_b','pl_t','pl_k','pl_c','pl_l'].forEach(function(id){$(id).addEventListener('change',drawPlan)});drawPlan();

/* resale cert: date optional */
var _dcDue=dcDue;dcDue=function(x){if(x.t==='resale'&&!x.d)return new Date(2999,0,1);return _dcDue(x)};
(function(){var b=$('dc_add'),nb=b.cloneNode(true);b.parentNode.replaceChild(nb,b);nb.addEventListener('click',function(){var t=$('dc_t').value,x={id:Date.now(),t:t,n:val('dc_n')};if(t==='itin'){x.y=parseInt($('dc_y').value);if(!(x.y>2000)){$('dc_y').focus();return}}else{x.d=$('dc_d').value;if(!x.d&&t!=='resale'){$('dc_d').focus();return}}
  DC.push(x);store.set('docs',DC);$('dc_n').value='';$('dc_d').value='';$('dc_y').value='';drawDocs();drawAuto();drawToday()})})();
DT.resale={az:'Resale certificate',en:'Resale certificate',tr:'Resale certificate',ru:'Resale certificate'};
DH.resale=L('Write the store and state in the note (e.g. Walmart – Texas). Leave the date empty if it does not expire.','Qeydə mağazanı və ştatı yazın (məs. Walmart – Texas). Müddəti yoxdursa, tarixi boş qoyun.','Nota mağazayı ve eyaleti yazın (ör. Walmart – Texas). Süresi yoksa tarihi boş bırakın.','В заметке укажите магазин и штат (напр. Walmart – Texas). Если без срока – оставьте дату пустой.');
var _dd=drawDocs;drawDocs=function(){_dd();DC.forEach(function(x){if(x.t==='resale'&&!x.d){var el=$('dc_list').querySelector('[data-ddel="'+x.id+'"]');if(el){var dr=el.closest('.dr');dr.className='dr';dr.querySelector('small').innerHTML=L('No expiry','Müddətsiz','Süresiz','Бессрочно');dr.querySelectorAll('.gc').forEach(function(g){g.remove()})}}})};
var _aa=autoAlerts;autoAlerts=function(){var out=_aa().filter(function(a){return true});IM.forEach(function(x){var step=IMS.indexOf(x.st);if(x.a&&!x.bp&&step>=2&&step<5)out.push({lv:1,t:L('Pay the balance: ','Qalan ödənişi edin: ','Kalan ödemeyi yapın: ','Оплатите остаток: ')+esc(x.p||x.s),s:m(x.a*(1-x.dep/100)),go:'work'});if(x.eta&&x.st!=='wh'){var k=daysLeft(new Date(x.eta+'T00:00:00'));if(k<=7)out.push({lv:k<0?2:1,t:L('Shipment arriving: ','Yük gəlir: ','Sevkiyat geliyor: ','Прибывает партия: ')+esc(x.p||x.s),s:k<0?L('late','gecikir','gecikti','опаздывает'):leftTxt(new Date(x.eta+'T00:00:00')),go:'work'})}});return out.sort(function(a,b){return b.lv-a.lv})};
dcForm();drawDocs();drawAuto();drawToday();
document.addEventListener('langchange',function(){drawPP();drawAd();drawHmRows();calcHm();calcInf();drawImp();drawIdeas();calcWd();drawPlan()});

/* ================= CATEGORY FEES ================= */
var INF=1e12;
function T4(en,az,tr,ru){return{en:en,az:az,tr:tr,ru:ru}}
var CATS={
 amazon:[
  {k:'most',n:T4('Most categories (home, kitchen, toys, sports, pet…)','Əksər kateqoriyalar (ev, mətbəx, oyuncaq, idman, heyvan…)','Çoğu kategori (ev, mutfak, oyuncak, spor, evcil…)','Большинство категорий (дом, кухня, игрушки, спорт, питомцы…)'),t:'flat',r:[[INF,.15]],min:.3},
  {k:'cloth',n:T4('Clothing & accessories (5% / 10% / 17%)','Geyim və aksesuar (5% / 10% / 17%)','Giyim ve aksesuar (%5 / %10 / %17)','Одежда и аксессуары (5% / 10% / 17%)'),t:'step',r:[[15,.05],[20,.10],[INF,.17]],min:.3},
  {k:'beauty',n:T4('Beauty, health & personal care (8% up to $10)','Gözəllik, sağlamlıq, şəxsi qulluq ($10-a qədər 8%)','Güzellik, sağlık, kişisel bakım (10 $\'a kadar %8)','Красота и здоровье (8% до $10)'),t:'step',r:[[10,.08],[INF,.15]],min:.3},
  {k:'baby',n:T4('Baby products (8% up to $10)','Uşaq məhsulları ($10-a qədər 8%)','Bebek ürünleri (10 $\'a kadar %8)','Детские товары (8% до $10)'),t:'step',r:[[10,.08],[INF,.15]],min:.3},
  {k:'grocery',n:T4('Grocery & gourmet (8% up to $15)','Ərzaq ($15-a qədər 8%)','Gıda (15 $\'a kadar %8)','Продукты (8% до $15)'),t:'step',r:[[15,.08],[INF,.15]],min:0},
  {k:'elec',n:T4('Consumer electronics / computers (8%)','Elektronika / kompüterlər (8%)','Elektronik / bilgisayarlar (%8)','Электроника / компьютеры (8%)'),t:'flat',r:[[INF,.08]],min:.3},
  {k:'elacc',n:T4('Electronics accessories (15% up to $100, then 8%)','Elektronika aksesuarları ($100-a qədər 15%, sonra 8%)','Elektronik aksesuarlar (100 $\'a kadar %15, sonra %8)','Аксессуары для электроники (15% до $100, далее 8%)'),t:'por',r:[[100,.15],[INF,.08]],min:.3},
  {k:'furn',n:T4('Furniture (15% up to $200, then 10%)','Mebel ($200-a qədər 15%, sonra 10%)','Mobilya (200 $\'a kadar %15, sonra %10)','Мебель (15% до $200, далее 10%)'),t:'por',r:[[200,.15],[INF,.10]],min:.3},
  {k:'jew',n:T4('Jewelry (20% up to $250, then 5%)','Zərgərlik ($250-a qədər 20%, sonra 5%)','Takı (250 $\'a kadar %20, sonra %5)','Ювелирные изделия (20% до $250, далее 5%)'),t:'por',r:[[250,.20],[INF,.05]],min:.3},
  {k:'watch',n:T4('Watches (16% up to $1,500, then 3%)','Saatlar ($1500-a qədər 16%, sonra 3%)','Saatler (1.500 $\'a kadar %16, sonra %3)','Часы (16% до $1500, далее 3%)'),t:'por',r:[[1500,.16],[INF,.03]],min:.3},
  {k:'auto',n:T4('Automotive, industrial, power tools (12%)','Avtomobil, sənaye, elektrik alətləri (12%)','Otomotiv, endüstriyel, elektrikli aletler (%12)','Авто, промышленность, электроинструмент (12%)'),t:'flat',r:[[INF,.12]],min:.3},
  {k:'capp',n:T4('Compact appliances (15% up to $300, then 8%)','Kiçik məişət texnikası ($300-a qədər 15%, sonra 8%)','Küçük ev aletleri (300 $\'a kadar %15, sonra %8)','Малая бытовая техника (15% до $300, далее 8%)'),t:'por',r:[[300,.15],[INF,.08]],min:.3},
  {k:'fapp',n:T4('Full-size appliances (8%)','Böyük məişət texnikası (8%)','Büyük ev aletleri (%8)','Крупная бытовая техника (8%)'),t:'flat',r:[[INF,.08]],min:.3},
  {k:'media',n:T4('Books, music, video, software (15% + $1.80)','Kitab, musiqi, video, proqram (15% + $1.80)','Kitap, müzik, video, yazılım (%15 + 1,80 $)','Книги, музыка, видео, ПО (15% + $1.80)'),t:'flat',r:[[INF,.15]],min:0,close:1.8},
  {k:'devacc',n:T4('Amazon device accessories (45%)','Amazon cihaz aksesuarları (45%)','Amazon cihaz aksesuarları (%45)','Аксессуары для устройств Amazon (45%)'),t:'flat',r:[[INF,.45]],min:.3}],
 ebay:[
  {k:'most',n:T4('Most categories (13.6%)','Əksər kateqoriyalar (13.6%)','Çoğu kategori (%13,6)','Большинство категорий (13.6%)'),t:'por',r:[[7500,.136],[INF,.0235]],eb:1},
  {k:'media',n:T4('Books, movies, music (15.3%)','Kitab, film, musiqi (15.3%)','Kitap, film, müzik (%15,3)','Книги, фильмы, музыка (15.3%)'),t:'por',r:[[7500,.153],[INF,.0235]],eb:1},
  {k:'cards',n:T4('Trading cards, comics, coins (13.25%)','Kolleksiya kartları, komikslər, sikkələr (13.25%)','Koleksiyon kartları, çizgi roman, madeni para (%13,25)','Коллекционные карточки, комиксы, монеты (13.25%)'),t:'por',r:[[7500,.1325],[INF,.0235]],eb:1},
  {k:'bags',n:T4('Women’s bags & handbags (15%, 9% over $2,000)','Qadın çantaları (15%, $2000-dan yuxarı 9%)','Kadın çantaları (%15, 2.000 $ üstü %9)','Женские сумки (15%, свыше $2000 – 9%)'),t:'step',r:[[2000,.15],[INF,.09]],eb:1},
  {k:'jew',n:T4('Jewelry (15%, 9% over $5,000)','Zərgərlik (15%, $5000-dan yuxarı 9%)','Takı (%15, 5.000 $ üstü %9)','Ювелирные изделия (15%, свыше $5000 – 9%)'),t:'step',r:[[5000,.15],[INF,.09]],eb:1},
  {k:'watch',n:T4('Watches (15% up to $1,000, then 6.5%)','Saatlar ($1000-a qədər 15%, sonra 6.5%)','Saatler (1.000 $\'a kadar %15, sonra %6,5)','Часы (15% до $1000, далее 6.5%)'),t:'por',r:[[1000,.15],[7500,.065],[INF,.03]],eb:1},
  {k:'guitar',n:T4('Guitars & basses (6.7%)','Gitara və bas-gitara (6.7%)','Gitarlar ve bas gitarlar (%6,7)','Гитары и бас-гитары (6.7%)'),t:'por',r:[[7500,.067],[INF,.0235]],eb:1},
  {k:'sneak',n:T4('Athletic shoes (8% from $150, else 13.6%)','İdman ayaqqabısı ($150-dan 8%, əks halda 13.6%)','Spor ayakkabı (150 $\'dan itibaren %8, aksi %13,6)','Спортивная обувь (8% от $150, иначе 13.6%)'),t:'sneak',eb:1}],
 walmart:[
  {k:'most',n:T4('Most categories (15%)','Əksər kateqoriyalar (15%)','Çoğu kategori (%15)','Большинство категорий (15%)'),t:'flat',r:[[INF,.15]]},
  {k:'cloth',n:T4('Apparel & accessories (5% / 10% / 15%)','Geyim və aksesuar (5% / 10% / 15%)','Giyim ve aksesuar (%5 / %10 / %15)','Одежда и аксессуары (5% / 10% / 15%)'),t:'step',r:[[15,.05],[20,.10],[INF,.15]]},
  {k:'beauty',n:T4('Beauty (8% up to $10)','Gözəllik ($10-a qədər 8%)','Güzellik (10 $\'a kadar %8)','Красота (8% до $10)'),t:'step',r:[[10,.08],[INF,.15]]},
  {k:'elec',n:T4('Consumer electronics, cameras, phones (8%)','Elektronika, kamera, telefon (8%)','Elektronik, kamera, telefon (%8)','Электроника, камеры, телефоны (8%)'),t:'flat',r:[[INF,.08]]},
  {k:'pc',n:T4('Personal computers (6%)','Kompüterlər (6%)','Bilgisayarlar (%6)','Компьютеры (6%)'),t:'flat',r:[[INF,.06]]},
  {k:'jew',n:T4('Jewelry (20% up to $250, then 5%)','Zərgərlik ($250-a qədər 20%, sonra 5%)','Takı (250 $\'a kadar %20, sonra %5)','Ювелирные изделия (20% до $250, далее 5%)'),t:'por',r:[[250,.20],[INF,.05]]},
  {k:'capp',n:T4('Compact appliances (12% up to $300, then 8%)','Kiçik məişət texnikası ($300-a qədər 12%, sonra 8%)','Küçük ev aletleri (300 $\'a kadar %12, sonra %8)','Малая бытовая техника (12% до $300, далее 8%)'),t:'por',r:[[300,.12],[INF,.08]]}],
 tiktok:[
  {k:'most',n:T4('Most categories (6%)','Əksər kateqoriyalar (6%)','Çoğu kategori (%6)','Большинство категорий (6%)'),t:'flat',r:[[INF,.06]]},
  {k:'low',n:T4('Select categories, e.g. some jewelry, pre-owned (5%)','Seçilmiş kateqoriyalar, məs. bəzi zərgərlik, ikinci əl (5%)','Seçili kategoriler, ör. bazı takılar, ikinci el (%5)','Отдельные категории, напр. часть украшений, б/у (5%)'),t:'flat',r:[[INF,.05]]},
  {k:'new',n:T4('New seller promotion (3% for 30 days)','Yeni satıcı endirimi (30 gün 3%)','Yeni satıcı promosyonu (30 gün %3)','Акция для новых продавцов (3% на 30 дней)'),t:'flat',r:[[INF,.03]]}]
};
var CUSTOM={k:'custom',n:T4('My own rate (enter below)','Öz faizim (aşağıda yazın)','Kendi oranım (aşağıya yazın)','Своя ставка (ввести ниже)')};
function catFee(c,tot){if(!c||c.k==='custom')return null;var f=0;
  if(c.t==='flat')f=tot*c.r[0][1];
  else if(c.t==='step'){for(var i=0;i<c.r.length;i++){if(tot<=c.r[i][0]){f=tot*c.r[i][1];break}}}
  else if(c.t==='por'){var prev=0;for(var j=0;j<c.r.length;j++){var lim=c.r[j][0];if(tot>prev){f+=(Math.min(tot,lim)-prev)*c.r[j][1]}prev=lim}}
  else if(c.t==='sneak'){f=tot>=150?tot*.08:tot*.136}
  if(c.min&&f<c.min)f=c.min;
  if(c.close)f+=c.close;
  if(c.eb&&!(c.t==='sneak'&&tot>=150))f+=tot<=10?.30:.40;
  return f}
var pcatSel=store.get('pcat',{});
function curCat(){var list=CATS[cur];if(!list)return null;var k=$('p_cat').value;if(k==='custom')return CUSTOM;return list.filter(function(c){return c.k===k})[0]||list[0]}
function fillCats(){var list=CATS[cur];$('p_catw').hidden=!list;if(!list)return;var keep=pcatSel[cur]||'most';
  $('p_cat').innerHTML=list.concat([CUSTOM]).map(function(c){return '<option value="'+c.k+'"'+(c.k===keep?' selected':'')+'>'+pick(c.n)+'</option>'}).join('')}
$('p_cat').addEventListener('change',function(){pcatSel[cur]=this.value;store.set('pcat',pcatSel);calcProfit()});
/* override fee logic in calcProfit */
var _setPlat=setPlat;setPlat=function(p,keep){cur=P[p]?p:'amazon';fillCats();_setPlat(p,keep)};
document.querySelectorAll('#pf button').forEach(function(b){var nb=b.cloneNode(true);b.parentNode.replaceChild(nb,b);nb.addEventListener('click',function(){setPlat(nb.dataset.p)})});
calcProfit=function(){
  var pr=n('p_price'),si=n('p_shipin'),c=n('p_cost'),sh=n('p_ship'),ad=n('p_ads'),ot=n('p_oth'),tg=n('p_target')/100,cat=curCat();
  var useCat=cat&&cat.k!=='custom';$('p_pct').closest('.fees').classList.toggle('dim',!!useCat);
  var feeOf=function(price){var tot=price+si;if(useCat)return catFee(cat,tot);return tot*n('p_pct')/100+n('p_fix')};
  var costs=c+sh+ad+ot,rev=pr+si,fee=feeOf(pr),profit=rev-fee-costs,margin=rev>0?profit/rev*100:NaN,roi=(c+sh+ot)>0?profit/(c+sh+ot)*100:NaN;
  var solve=function(g){var lo=0,hi=100000;if(g(hi)<0)return NaN;for(var i=0;i<80;i++){var mid=(lo+hi)/2;if(g(mid)>=0)hi=mid;else lo=mid}return hi};
  var be=solve(function(P2){return P2+si-feeOf(P2)-costs}),tp=solve(function(P2){return P2+si-feeOf(P2)-costs-tg*(P2+si)});
  var cls=profit<0?'bad':(margin<15?'mid':'good');
  var h='<div class="hbig '+cls+'"><small>'+L('Profit per sale','Bir satışdan mənfəət','Satış başına kâr','Прибыль с продажи')+'</small><strong>'+m(profit)+'</strong><em>'+L('margin','marja','marj','маржа')+' '+pc(margin)+' · ROI '+pc(roi)+'</em></div>';
  h+=row(L('Buyer pays','Alıcı ödəyir','Alıcı öder','Платит покупатель'),m(rev));
  h+=row(L('Platform fees','Platforma komissiyası','Platform komisyonu','Комиссия площадки')+(rev>0?' <small class="inl">('+pc(fee/rev*100)+')</small>':''),'−'+m(fee).replace('−',''));
  h+=row(L('Your costs','Sizin xərcləriniz','Masraflarınız','Ваши расходы'),'−'+m(costs).replace('−',''));
  h+=row(L('Minimum price (no loss)','Minimum qiymət (zərərsiz)','Minimum fiyat (zararsız)','Минимальная цена (без убытка)'),isFinite(be)?m(be):'—','hl');
  h+=row(L('Price for','Qiymət, marja','Fiyat, marj','Цена для маржи')+' '+n('p_target')+'%',isFinite(tp)?m(tp):'—','hl');
  if(useCat&&cat.t==='step'){var nxt=cat.r.filter(function(r){return r[0]<INF&&rev<=r[0]})[0];if(nxt)h+='<p class="rwarn mid">'+L('Careful: above','Diqqət: ümumi qiymət','Dikkat: toplam fiyat','Внимание: при цене выше')+' '+m(nxt[0])+' '+L('(total with shipping) the fee rate goes up for the whole price.','(çatdırılma daxil) keçəndə komissiya faizi bütün qiymət üçün artır.','(kargo dahil) aşılınca komisyon oranı tüm fiyat için artar.','(с доставкой) ставка растёт для всей цены.')+'</p>'}
  if(profit<0)h+='<p class="rwarn">'+L('You lose money on each sale. Raise the price, cut costs or choose another product.','Hər satışdan zərər edirsiniz. Qiyməti qaldırın, xərcləri azaldın və ya başqa məhsul seçin.','Her satıştan zarar ediyorsunuz. Fiyatı artırın, maliyeti düşürün ya da başka ürün seçin.','Вы теряете деньги на каждой продаже. Поднимите цену, снизьте расходы или выберите другой товар.')+'</p>';
  else if(margin<15)h+='<p class="rwarn mid">'+L('Margin under 15% leaves little room for returns and price changes.','15%-dən aşağı marja qaytarmalar və qiymət dəyişiklikləri üçün az yer saxlayır.','%15\'in altındaki marj iadeler ve fiyat değişiklikleri için az yer bırakır.','Маржа ниже 15% оставляет мало запаса на возвраты и изменения цен.')+'</p>';
  if(useCat&&cur==='amazon')h+='<p class="fnote">'+L('Amazon referral fees for 2026; Amazon announced fee updates from 15 January 2027 – check Seller Central.','Amazon-un 2026-cı il komissiyaları; Amazon 15 yanvar 2027-dən dəyişikliklər elan edib – Seller Central-da yoxlayın.','Amazon 2026 komisyonları; Amazon 15 Ocak 2027\'den itibaren değişiklik açıkladı – Seller Central\'ı kontrol edin.','Комиссии Amazon на 2026 год; с 15 января 2027 объявлены изменения – проверьте Seller Central.')+'</p>';
  if(useCat&&cur==='ebay')h+='<p class="fnote">'+L('eBay.com rates for sellers without a Store, incl. the $0.30/$0.40 per-order fee. Store subscribers usually pay less.','Mağaza abunəsi olmayan satıcılar üçün eBay.com tarifləri, sifarişə $0.30/$0.40 haqq daxil. Mağaza abunəçiləri adətən az ödəyir.','Mağaza aboneliği olmayan satıcılar için eBay.com ücretleri, sipariş başı 0,30/0,40 $ dahil. Mağaza aboneleri genelde daha az öder.','Тарифы eBay.com для продавцов без магазина, включая $0.30/$0.40 за заказ. С подпиской на магазин обычно дешевле.')+'</p>';
  h+=cta(P[cur].cta[0],P[cur].cta[1]);$('p_res').innerHTML=h};
['p_price','p_shipin','p_cost','p_ship','p_ads','p_oth','p_pct','p_fix','p_target'].forEach(function(id){$(id).addEventListener('input',function(){calcProfit()})});
setPlat(cur,true);
document.addEventListener('langchange',function(){fillCats();calcProfit()});

/* ================= SIMPLE MODES ================= */
var MODES={amazon:['fba','drop','own'],ebay:['own','drop'],etsy:['own','pod'],shopify:['drop','own'],tiktok:['own','drop'],walmart:['own','drop']};
var ML={fba:L('FBA – Amazon stores & ships','FBA – Amazon saxlayır və göndərir','FBA – Amazon depolar ve gönderir','FBA – Amazon хранит и отправляет'),
 drop:L('Dropshipping – via a warehouse','Dropshipping – ara depo vasitəsilə','Dropshipping – ara depo üzerinden','Дропшиппинг – через промежуточный склад'),
 own:L('I ship myself','Özüm göndərirəm','Kendim gönderiyorum','Отправляю сам'),
 pod:L('Print on demand (Printful, Printify)','Print on demand (Printful, Printify)','Print on demand (Printful, Printify)','Печать по запросу (Printful, Printify)')};
var pmode=store.get('pmode',{});var stash={};
function lab(id,html){$(id).innerHTML=html}
function applyMode(){var md=pmode[cur]||MODES[cur][0];
  $('pm').innerHTML=MODES[cur].map(function(k){return '<button type="button" data-m="'+k+'" aria-pressed="'+(k===md)+'">'+ML[k]+'</button>'}).join('');
  var showShip=(md==='fba'||md==='own'||md==='drop'),showIn=md!=='fba';
  [['w_ship','p_ship',showShip],['w_shipin','p_shipin',showIn]].forEach(function(x){var w=$(x[0]),inp=$(x[1]);if(!x[2]&&!w.hidden){stash[x[1]]=inp.value;inp.value=0}if(x[2]&&w.hidden&&stash[x[1]]!=null)inp.value=stash[x[1]];w.hidden=!x[2]});
  lab('l_price',L('Selling price','Satış qiyməti','Satış fiyatı','Цена продажи'));
  lab('l_shipin',L('Shipping the buyer pays (0 if free)','Müştərinin ödədiyi çatdırılma (pulsuzdursa 0)','Alıcının ödediği kargo (ücretsizse 0)','Доставка, которую платит покупатель (0, если бесплатно)'));
  lab('l_cost',md==='drop'?L('Purchase price, incl. tax and delivery to the warehouse','Alış qiyməti (vergi və depoya çatdırılma daxil)','Alış fiyatı (vergi ve depoya kargo dahil)','Цена закупки (с налогом и доставкой до склада)'):md==='pod'?L('Printful / Printify cost, incl. shipping','Printful / Printify qiyməti (çatdırılma daxil)','Printful / Printify maliyeti (kargo dahil)','Стоимость Printful / Printify (с доставкой)'):L('Product cost (one unit)','Məhsulun alış qiyməti (bir ədəd)','Ürün maliyeti (bir adet)','Себестоимость (одна единица)'));
  lab('l_ship',md==='drop'?L('Warehouse fee + shipping to the buyer (one order)','Ara depo ödənişi + müştəriyə kargo (bir sifariş)','Ara depo ücreti + alıcıya kargo (bir sipariş)','Склад + доставка покупателю (за заказ)'):md==='fba'?L('FBA fee + shipping to Amazon (one unit)','FBA haqqı + Amazon-a göndərmə (bir ədəd)','FBA ücreti + Amazon\'a gönderim (bir adet)','Сбор FBA + доставка на Amazon (за ед.)'):L('Your shipping to the buyer','Müştəriyə göndərmə xərciniz','Alıcıya kargo masrafınız','Ваша доставка покупателю'));
  $('p_hint').innerHTML=md==='fba'?L('The FBA fee depends on size and weight – take it from','FBA haqqı ölçü və çəkidən asılıdır – onu buradan götürün:','FBA ücreti boyut ve ağırlığa bağlıdır – buradan alın:','Сбор FBA зависит от размера и веса – возьмите его здесь:')+' <a href="https://sellercentral.amazon.com/revcal" target="_blank" rel="noopener">Amazon Revenue Calculator ↗</a>':md==='drop'?L('You buy the item (e.g. on Amazon.com), it goes to a warehouse, and the warehouse sends it to the buyer. Enter the purchase price and the warehouse fee.','Məhsulu alırsınız (məs. Amazon.com-dan), o ara depoya gedir, depo isə müştəriyə göndərir. Alış qiymətini və ara depo ödənişini yazın.','Ürünü alırsınız (ör. Amazon.com\'dan), ara depoya gider, depo da alıcıya gönderir. Alış fiyatını ve ara depo ücretini yazın.','Вы покупаете товар (например, на Amazon.com), он идёт на промежуточный склад, а склад отправляет его покупателю. Укажите цену закупки и оплату склада.'):'';
  var pl=$('p_pct').closest('.f').querySelector('.hfl');pl.innerHTML=CATS[cur]?L('Own fee % (if category is “My own rate”)','Öz komissiya % (kateqoriya “Öz faizim” olsa)','Kendi komisyon % (kategori “Kendi oranım” ise)','Своя комиссия % (если «Своя ставка»)'):L('Platform fee %','Platforma komissiyası %','Platform komisyonu %','Комиссия площадки %');
  pcatSel[cur]=pcatSel[cur]||'most'}
$('pm').addEventListener('click',function(e){var b=e.target.closest('[data-m]');if(!b)return;pmode[cur]=b.dataset.m;store.set('pmode',pmode);applyMode();calcProfit()});
var _sp2=setPlat;setPlat=function(p,keep){_sp2(p,keep);applyMode();calcProfit()};
document.querySelectorAll('#pf button').forEach(function(b){var nb=b.cloneNode(true);b.parentNode.replaceChild(nb,b);nb.addEventListener('click',function(){setPlat(nb.dataset.p)})});
setPlat(cur,true);
document.addEventListener('langchange',function(){applyMode();calcProfit()});

/* ================= SIMPLE NAVIGATION (tiles) ================= */
(function(){
var root=document.querySelector('.appw');if(!root)return;
var Q=function(s){return document.querySelector(s)};
var paneOf=function(p){return Q('.apane[data-p="'+p+'"]')};
var arts=function(p){return Array.prototype.slice.call(paneOf(p).children)};
var bookA=arts('book'),remA=arts('rem'),guideA=arts('guide'),msgA=arts('msg');
var V={
 tools:[['profit','💰',L('Profit','Mənfəəti hesabla','Kârı hesapla','Прибыль'),L('What do I earn per sale?','Bir satışdan nə qazanıram?','Bir satıştan ne kazanırım?','Сколько я зарабатываю с продажи?'),['#t-profit']],
  ['msg','💬',L('Ready messages','Hazır mesajlar','Hazır mesajlar','Готовые сообщения'),L('Reply to customers in English and Spanish','Müştəriyə ingilis və ispan dilində cavab','Müşteriye İngilizce ve İspanyolca cevap','Ответы клиентам на английском и испанском'),msgA],
  ['ads','📣',L('Ads','Reklam hesabla','Reklam hesapla','Реклама'),L('Does my ad pay off?','Reklam özünü ödəyirmi?','Reklam kendini öder mi?','Окупается ли реклама?'),['#t-ads']],
  ['inf','🤳',L('Creators','Bloger komissiyası','Influencer komisyonu','Блогеры'),L('Is a creator campaign worth it?','Blogerlə işləmək sərfəlidirmi?','Influencer ile çalışmak kârlı mı?','Выгодно ли работать с блогером?'),['#t-inf']],
  ['hand','🕯️',L('Handmade price','Əl işinin qiyməti','El yapımı fiyatı','Цена хендмейда'),L('What price should I ask?','Məhsulumu neçəyə satım?','Ürünümü kaça satayım?','За сколько продавать?'),['#t-hand']],
  ['ship','📦',L('Shipping weight','Çatdırılma çəkisi','Kargo ağırlığı','Вес для доставки'),L('Which weight will I pay for?','Hansı çəkiyə görə ödəyəcəyəm?','Hangi ağırlığa göre ödeyeceğim?','За какой вес я заплачу?'),['#t-ship']],
  ['land','🚢',L('Import cost','İdxal xərci','İthalat maliyeti','Стоимость импорта'),L('Real cost of goods from China','Çindən gələn malın real qiyməti','Çin\'den gelen malın gerçek maliyeti','Реальная цена товара из Китая'),['#t-land']],
  ['stock','📊',L('Stock','Stok','Stok','Запасы'),L('When should I reorder?','Nə vaxt yenidən sifariş verim?','Ne zaman yeniden sipariş vereyim?','Когда дозаказывать?'),['#t-stock']],
  ['list','🔎',L('Check a title','Başlığı yoxla','Başlığı kontrol et','Проверить заголовок'),L('Are there mistakes in my listing?','Listinqdə səhv varmı?','Listelememde hata var mı?','Есть ли ошибки в листинге?'),['#t-list']],
  ['conv','📏',L('Unit converter','Ölçü çeviricisi','Birim çevirici','Конвертер'),L('inch, lb, clothing sizes','inch, lb, geyim ölçüləri','inç, lb, giyim bedenleri','дюймы, фунты, размеры'),['#t-conv']]],
 records:[['book','📒',L('Sales & expenses','Satış və xərc','Satış ve gider','Продажи и расходы'),L('Income, costs and profit','Gəlir, xərc və mənfəət','Gelir, gider ve kâr','Доходы, расходы и прибыль'),[bookA[0],bookA[1],bookA[3]]],
  ['orders','🧾',L('Orders','Sifarişlər','Siparişler','Заказы'),L('Where is each order now?','Hər sifariş hansı mərhələdədir?','Her sipariş hangi aşamada?','На каком этапе каждый заказ?'),['.wsub[data-w="o"]']],
  ['prods','🔬',L('Product research','Məhsul araşdırması','Ürün araştırması','Поиск товаров'),L('Products I am checking','Baxdığım məhsullar','Baktığım ürünler','Товары, которые я изучаю'),['.wsub[data-w="p"]']],
  ['adlog','📈',L('Ad log','Reklam jurnalı','Reklam günlüğü','Дневник рекламы'),L('Daily ad results','Gündəlik reklam nəticəsi','Günlük reklam sonucu','Результаты рекламы по дням'),['#t-adlog']],
  ['contacts','👥',L('Contacts','Müştəri və təchizatçılar','Müşteri ve tedarikçiler','Контакты'),L('Phone book for my business','Biznesimin əlaqə kitabçası','İşimin rehberi','Контакты моего бизнеса'),['.wsub[data-w="c"]']],
  ['import','🚢',L('Import orders','İdxal sifarişləri','İthalat siparişleri','Импортные заказы'),L('Shipments from China','Çindən gələn yüklər','Çin\'den gelen sevkiyatlar','Партии из Китая'),['.wsub[data-w="i"]']],
  ['ideas','💡',L('Ideas','İdeyalar','Fikirler','Идеи'),L('Write ideas before you forget','İdeyanı unutmamış yazın','Fikri unutmadan yazın','Запишите идею, пока не забыли'),['.wsub[data-w="d"]']]],
 remind:[['auto','⚠️',L('Needs attention','Diqqət','Dikkat','Внимание'),L('What to look at today','Bu gün nəyə baxmalıyam?','Bugün neye bakmalıyım?','На что посмотреть сегодня?'),['#t-auto']],
  ['my','⏰',L('My reminders','Xatırlatmalarım','Hatırlatmalarım','Мои напоминания'),L('Customers, orders, payments','Müştəri, sifariş, ödəniş','Müşteri, sipariş, ödeme','Клиенты, заказы, платежи'),[remA[remA.length-1]]],
  ['co','🏢',L('Company dates','Şirkət tarixləri','Şirket tarihleri','Сроки компании'),L('Tax and report deadlines','Vergi və hesabat günləri','Vergi ve rapor tarihleri','Налоги и отчёты'),[remA[0]]],
  ['docs','🪪',L('Documents','Sənədlər','Belgeler','Документы'),L('Passport, card, domain…','Pasport, kart, domen…','Pasaport, kart, alan adı…','Паспорт, карта, домен…'),['#t-docs']],
  ['subs','💳',L('Subscriptions','Abunələr','Abonelikler','Подписки'),L('Monthly payments','Aylıq ödənişlər','Aylık ödemeler','Ежемесячные платежи'),['#t-subs']],
  ['cal','🎁',L('Sales days','Satış günləri','Satış günleri','Дни продаж'),L('Black Friday, Christmas…','Black Friday, Milad…','Black Friday, Noel…','Чёрная пятница, Рождество…'),['#t-cal']]],
 learn:[['plan','🧭',L('Where do I start?','Haradan başlayım?','Nereden başlamalıyım?','С чего начать?'),L('Your 30-day plan','30 günlük planınız','30 günlük planınız','Ваш план на 30 дней'),['#t-plan']],
  ['chk','✅',L('Checklists','Yoxlama siyahıları','Kontrol listeleri','Чек-листы'),L('What to do, step by step','Addım-addım nə etməli','Adım adım ne yapmalı','Что делать шаг за шагом'),['#t-chk']],
  ['money','💵',L('Getting paid','Pulu çıxarmaq','Parayı çekmek','Вывод денег'),L('Payoneer, bank, card','Payoneer, bank, kart','Payoneer, banka, kart','Payoneer, банк, карта'),['#t-money']],
  ['ctry','🌍',L('Which country, which platform','Hansı ölkədən harada?','Hangi ülkeden nerede?','Какая страна – какая площадка'),L('Who can sell where','Kim harada sata bilər','Kim nerede satabilir','Кто где может продавать'),['#t-ctry']],
  ['models','🧩',L('Business models','Biznes modelləri','İş modelleri','Бизнес-модели'),L('With or without stock','Stoklu və stoksuz','Stoklu ve stoksuz','Со складом и без'),[guideA[4]]],
  ['fees','🏷️',L('Platform fees','Komissiyalar','Komisyonlar','Комиссии'),L('How much each platform takes','Hər platforma nə qədər alır','Her platform ne kadar alır','Сколько берёт каждая площадка'),[guideA[5]]],
  ['rules','📜',L('Rules to know','Vacib qaydalar','Önemli kurallar','Важные правила'),L('What changed in 2026','2026-da nə dəyişib','2026\'da ne değişti','Что изменилось в 2026'),[guideA[6]]],
  ['more','🔗',L('More tools','Digər alətlər','Diğer araçlar','Ещё инструменты'),L('Quiz, LLC cost, glossary','Test, LLC xərci, lüğət','Test, LLC maliyeti, sözlük','Тест, стоимость LLC, словарь'),[guideA[7]]]]
};
var TABS=[['home','<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',L('Home','Ana səhifə','Ana sayfa','Главная')],['tools','<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M8 15h2M12 15h2M8 18h6"/>',L('Tools','Alətlər','Araçlar','Инструменты')],['records','<path d="M4 19V5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2z"/><path d="M8 7h6M8 11h6M8 15h3"/>',L('My records','Qeydlərim','Kayıtlarım','Мои записи')],['remind','<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',L('Reminders','Xatırlat','Hatırlat','Напоминания')],['learn','<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',L('Learn','Öyrən','Öğren','Обучение')]];
var tileHTML=function(t,p){return '<button type="button" class="tile" data-tp="'+p+'" data-tv="'+t[0]+'"><span class="ti">'+t[1]+'</span><span class="tt"><b>'+t[2]+'</b><small>'+t[3]+'</small></span><em class="tb" data-badge="'+t[0]+'"></em></button>'};
/* build panes */
V.learn.unshift(['news','📰',L('E-commerce news','E-ticarət xəbərləri','E-ticaret haberleri','Новости e-commerce'),L('This week, in plain words','Bu həftə, sadə dildə','Bu hafta, sade dille','На этой неделе, простым языком'),[]]);
Object.keys(V).forEach(function(p){var sec=document.createElement('section');sec.className='apane';sec.dataset.p=p;
  sec.innerHTML='<div class="tiles">'+V[p].map(function(t){return t[0]==='news'?tileHTML(t,p).replace('<button type="button" class="tile"','<button type="button" class="tile" data-href="news.html"'):tileHTML(t,p)}).join('')+'</div><div class="views"></div>';
  var vw=sec.querySelector('.views');
  V[p].forEach(function(t){var d=document.createElement('div');d.className='view';d.dataset.v=t[0];d.hidden=true;d.innerHTML='<div class="vhead"><button type="button" class="back">← '+L('Back','Geri','Geri','Назад')+'</button><h2>'+t[1]+' '+t[2]+'</h2></div>';
    t[4].forEach(function(s){var el=typeof s==='string'?Q(s):s;if(el){el.hidden=false;d.appendChild(el)}});vw.appendChild(d)});
  root.appendChild(sec)});
/* home = old today pane + quick tiles */
var home=paneOf('today');home.dataset.p='home';
var quick=[['tools','profit'],['records','book'],['tools','msg'],['records','orders'],['remind','my'],['learn','plan']];
var qd=document.createElement('div');qd.className='tiles quick6';qd.innerHTML='<h3 class="qh">'+L('What do you want to do?','Nə etmək istəyirsiniz?','Ne yapmak istiyorsunuz?','Что хотите сделать?')+'</h3>'+quick.map(function(q){var t=V[q[0]].filter(function(x){return x[0]===q[1]})[0];return tileHTML(t,q[0])}).join('');
home.insertBefore(qd,home.querySelector('.tgrid'));
if(window.EG_NEWS&&EG_NEWS.length){var nc=document.createElement('article');nc.className='tool newsc';nc.innerHTML='<div class="nch"><h3>📰 '+L('E-commerce news','E-ticarət xəbərləri','E-ticaret haberleri','Новости e-commerce')+'</h3><a href="news.html">'+L('All news','Bütün xəbərlər','Tüm haberler','Все новости')+' →</a></div>'+EG_NEWS.slice(0,3).map(function(n){return '<a class="ncl" href="news.html#'+n.id+'">'+EG_newsItem(n,false)+'</a>'}).join('');home.insertBefore(nc,home.querySelector('.tgrid'))}
/* remove old panes, seg, jump links */
['book','work','msg','calc','rem','guide'].forEach(function(p){var e=paneOf(p);if(e)e.remove()});
var tj=Q('.tjump');if(tj)tj.remove();var ws=Q('#w_seg');if(ws)ws.remove();
/* tab bar */
var nav=Q('.atabs');nav.innerHTML=TABS.map(function(t){return '<button type="button" role="tab" data-t="'+t[0]+'"><svg viewBox="0 0 24 24">'+t[1]+'</svg>'+t[2]+'</button>'}).join('');
var curP='home',curV={};
function openPane(p,v){curP=p;document.querySelectorAll('.apane').forEach(function(x){x.hidden=x.dataset.p!==p});nav.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.t===p?'true':'false')});
  var sec=paneOf(p);if(sec&&sec.querySelector('.views')){var tl=sec.querySelector('.tiles'),vs=sec.querySelectorAll('.view');if(v){tl.hidden=true;vs.forEach(function(x){x.hidden=x.dataset.v!==v})}else{tl.hidden=false;vs.forEach(function(x){x.hidden=true})}curV[p]=v||''}
  try{history.replaceState(null,'','#'+p+(v?'/'+v:''))}catch(e){}store.set('nav',[p,v||'']);
  if(p==='home')try{drawToday()}catch(e){}if(p==='remind')try{drawAuto()}catch(e){}
  var top=nav.getBoundingClientRect().top+scrollY-90;if(scrollY>top)window.scrollTo({top:top,behavior:'smooth'})}
nav.addEventListener('click',function(e){var b=e.target.closest('button');if(b)openPane(b.dataset.t)});
root.addEventListener('click',function(e){var t=e.target.closest('.tile');if(t&&t.dataset.href){location.href=t.dataset.href;return}if(t){openPane(t.dataset.tp,t.dataset.tv);return}var bk=e.target.closest('.back');if(bk)openPane(curP)});
/* map old names used across the app */
var MAP={today:['home'],book:['records','book'],work:['records','orders'],msg:['tools','msg'],calc:['tools','profit'],rem:['remind','my'],guide:['learn','plan'],chk:['learn','chk']};
var TID={'t-profit':['tools','profit'],'t-ads':['tools','ads'],'t-inf':['tools','inf'],'t-ship':['tools','ship'],'t-land':['tools','land'],'t-stock':['tools','stock'],'t-hand':['tools','hand'],'t-conv':['tools','conv'],'t-list':['tools','list'],'t-adlog':['records','adlog'],'t-cal':['remind','cal'],'t-docs':['remind','docs'],'t-subs':['remind','subs'],'t-auto':['remind','auto'],'t-plan':['learn','plan'],'t-chk':['learn','chk'],'t-money':['learn','money'],'t-ctry':['learn','ctry']};
show=function(p){var m2=MAP[p]||[p];openPane(m2[0],m2[1])};
/* scrollIntoView on tool articles → open their view first */
var _siv=Element.prototype.scrollIntoView;Element.prototype.scrollIntoView=function(o){var a=this.closest&&this.closest('.view');if(a){var sec=a.closest('.apane');if(sec.hidden||a.hidden)openPane(sec.dataset.p,a.dataset.v)}return _siv.call(this,o)};
/* data-go buttons (alerts) */
document.addEventListener('click',function(e){var g=e.target.closest('[data-go]');if(g){e.stopImmediatePropagation();show(g.dataset.go)}},true);
/* badges */
function badges(){try{var n2=autoAlerts().filter(function(x){return x.lv>=1}).length;document.querySelectorAll('[data-badge="auto"]').forEach(function(b){b.textContent=n2||''});var op=OR.filter(function(o){return o.st!=='dlv'&&o.st!=='ret'}).length;document.querySelectorAll('[data-badge="orders"]').forEach(function(b){b.textContent=op||''})}catch(e){}}
var _da=drawAuto;drawAuto=function(){_da();badges()};var _do=drawOrders;drawOrders=function(){_do();badges()};badges();
/* initial route */
function route(){var h=location.hash.slice(1);if(!h){var s=store.get('nav',['home','']);openPane(s[0]||'home',s[1]);return}
  var parts=h.split('/');if(V[parts[0]]||parts[0]==='home'){openPane(parts[0],parts[1]);return}
  if(TID[h]){openPane(TID[h][0],TID[h][1]);return}if(MAP[h]){show(h);return}openPane('home')}
window.removeEventListener('hashchange',fromHash);route();
document.addEventListener('langchange',function(){badges()});
})();

/* ---------- install (PWA) ---------- */
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}
var dp=null,ib=$('inst');
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;ib.hidden=false});
ib.addEventListener('click',function(){if(!dp)return;dp.prompt();dp.userChoice.finally(function(){dp=null;ib.hidden=true})});
var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.navigator.standalone;if(ios)$('iosh').hidden=false;
})();
