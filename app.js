(function(){
'use strict';
var B=window.ASQ_BRAND, $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var app=$('#app'), hdr=$('#hdr');
var P=[], byId={}, lang='en', bag=[], FREE=250;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
try{var sl=localStorage.getItem('asq-lang2'); if(sl==='en'||sl==='ar') lang=sl;}catch(e){}

/* ---------- copy ---------- */
var T={
en:{
 'nav.home':'Home','nav.shop':'Boutique','nav.collections':'Collections','nav.finder':'Find your scent','nav.house':'La Maison','nav.journal':'Journal',
 'hero.eyebrow':'Makkah, since 1852','hero.h1':'Masters of the <em>royal scent</em>','hero.p':'From the bark of the oud tree to a single drop of musk, a house that has shaped fragrance for more than a century and a half.','hero.cta1':'Find your scent','hero.cta2':'Enter the collection','scroll':'Scroll',
 'house.eyebrow':'The house','house.h2':'A craft handed down','house.p':'The story began in 1852 in Makkah. Since then the house has chosen its oud, musk, rose and amber with care, and blended them with the patience of a maker who knows that scent is memory.','fact1':'Year founded','fact2':'Branches in the Kingdom and beyond','fact3':'Creations in the store',
 'mat.eyebrow':'The materials','mat.h2':'Shop by what you love',
 'm.oud':'Oud','m.oud.p':'Dense, resinous, unmistakable. The heart of the house.','m.musk':'Musk','m.musk.p':'Clean, soft and close to the skin.','m.floral':'Rose','m.floral.p':'Taif rose and soft florals.','m.amber':'Amber','m.amber.p':'Warm, golden, slow to fade.',
 'inv.eyebrow':'Scent finder','inv.h2':'Six questions. One signature.','inv.p':'Tell us what you love. We read every creation of the house and bring you the one that fits.','inv.cta':'Begin','inv.s1':'Notes','inv.s2':'Form','inv.s3':'Presence','inv.s4':'Occasion','inv.s5':'Budget',
 'dawn.eyebrow':'The collection','dawn.h2':'Step into the light',
 'sig.eyebrow':'Most loved','sig.h2':'The house signatures','viewall':'View all',
 'col.eyebrow':'Collections','col.h2':'The collections','creations':'creations',
 'form.eyebrow':'Shop by form','form.h2':'How will you wear it?',
 'priv.eyebrow':'Private collection','priv.h2':'Rare oud, aged with patience','priv.p':'The rarest oils and blends of the house, above SAR 5,000.','explore':'Explore',
 's1':'Free samples','s1p':'With every order','s2':'Free delivery','s2p':'On orders over SAR 250','s3':'Pay in instalments','s3p':'Tabby, Tamara and MISpay','s4':'7-day returns','s4p':'On unopened items','s5':'200+ branches','s5p':'Across the Kingdom and beyond',
 'ft.shop':'Shop','ft.help':'Help','ft.contact':'Contact','ft.tag':'The official store of Abdul Samad Al Qurashi for oud, amber and perfumes.','ft.terms':'Terms and conditions','ft.delivery':'Delivery and returns','ft.privacy':'Privacy policy','ft.faq':'Questions','ft.blog':'Journal','ft.vat':'VAT certificate','ft.rights':'All rights reserved','ft.cr':'Commercial registration','ft.vatno':'VAT number','ft.note':'Design prototype by Digitect. Cart and checkout stay on Salla.',
 'shop.h1':'The collection','all':'All','k.perfume':'Perfumes','k.oil':'Perfume oils','k.incense':'Oud and incense','k.set':'Sets and gifts','k.care':'Care','k.home':'Home',
 'k1.perfume':'Perfume','k1.oil':'Perfume oil','k1.incense':'Oud and incense','k1.set':'Gift set','k1.care':'Care','k1.home':'Home fragrance',
 'f.oud':'Oud','f.musk':'Musk','f.floral':'Rose and florals','f.amber':'Amber and sweet','f.woody':'Woods','f.spicy':'Saffron and spice','f.fresh':'Fresh and fruity',
 'lbl.form':'Form','lbl.scent':'Scent','forher':'For her','forhim':'For him','anycoll':'All collections','anyprice':'Any price','pr1':'Under SAR 150','pr2':'SAR 150 to 400','pr3':'SAR 400 to 1,000','pr4':'SAR 1,000 to 5,000','pr5':'Above SAR 5,000',
 'sort.rec':'Recommended','sort.low':'Price, low to high','sort.high':'Price, high to low','sort.top':'Top rated','search':'Search the collection','results':'creations','more':'Show more','none':'Nothing matches these filters.','clear':'Clear filters','sizes':'sizes','from':'From','new':'New','best':'Signature','soldout':'Sold out',
 'add':'Add to bag','added':'Added to your bag','size':'Size','std':'Classic','notify':'Notify me when available','pay':'Or 4 payments of {x} with Tabby, Tamara or MISpay','perk1':'Free samples with every order','perk2':'Free delivery on orders over SAR 250','perk3':'Returns within 7 days on unopened items',
 'comp':'The composition','top':'Top','heart':'Heart','base':'Base','profile':'Scent profile','presence':'Presence','pr.1':'Soft','pr.2':'Balanced','pr.3':'Intense','rev':'Loved by customers','ratings':'ratings','ritual':'Complete the ritual','ritual.p':'Layer it the Arabian way: oil, then spray, then incense.','sku':'Model',
 'q':'Question','of':'of','back':'Back','next':'Continue','skip':'Leave the finder',
 'q1':'Who is this scent for?','q1a':'For her','q1b':'For him','q1c':'For anyone',
 'q2':'Which worlds call you?','q2h':'Choose up to three.',
 'q3':'How do you like to wear scent?','q3a':'Spray perfume','q3as':'Easy and airy','q3b':'Perfume oil','q3bs':'Concentrated, on the skin','q3c':'Oud and incense','q3cs':'Smoke for clothes and home','q3d':'No preference','q3ds':'Show me everything',
 'q4':'How present should it be?','q4a':'A whisper','q4as':'Soft, close to the skin','q4b':'Balanced','q4bs':'Noticed, never loud','q4c':'A statement','q4cs':'Fills the room, stays for hours',
 'q5':'When will it be worn?','q5a':'Every day','q5b':'Evenings and occasions','q5c':'It is a gift',
 'q6':'What would you like to spend?','q6a':'Under SAR 150','q6b':'SAR 150 to 400','q6c':'SAR 400 to 1,000','q6d':'Above SAR 1,000','q6e':'No limit',
 'composing':'Composing your signature','m.eyebrow':'Your signature','match':'match','w.fam':'Built on {a}, the worlds you chose.','w.kind':'{a}, the way you like to wear scent.','w.pres':'Presence: {a}.','w.budget':'Within the budget you set.','w.rate':'Rated {a} out of 5 by {b} customers.','w.gift':'A set, ready to give.','view':'View details','also':'Also made for you','again':'Start again',
 'bag.title':'Your bag','bag.empty':'Your bag is empty.','bag.away':'{x} away from free delivery','bag.free':'You have free delivery','bag.sub':'Subtotal','bag.checkout':'Checkout','bag.note':'Prototype: checkout continues on Salla.','bag.samples':'Free samples are added to every order.','remove':'Remove'
},
ar:{
 'nav.home':'الرئيسية','nav.shop':'المتجر','nav.collections':'المجموعات','nav.finder':'اكتشف عطرك','nav.house':'قصتنا','nav.journal':'المدونة',
 'hero.eyebrow':'مكة المكرمة، منذ 1852','hero.h1':'سادة <em>العطر الملكي</em>','hero.p':'من لحاء العود إلى قطرة المسك، دار تصوغ العطر منذ أكثر من قرن ونصف.','hero.cta1':'اكتشف عطرك','hero.cta2':'ادخل المجموعة','scroll':'مرّر',
 'house.eyebrow':'الدار','house.h2':'حرفة تتوارثها الأجيال','house.p':'بدأت الحكاية عام 1852 في مكة المكرمة. منذ ذلك اليوم والدار تختار العود والمسك والورد والعنبر بعناية، وتمزجها بصبر صانعٍ يعرف أن العطر ذاكرة.','fact1':'سنة التأسيس','fact2':'فرع داخل المملكة وخارجها','fact3':'إبداعاً في المتجر',
 'mat.eyebrow':'الخامات','mat.h2':'تسوّق بما تحب',
 'm.oud':'العود','m.oud.p':'كثيف، راتنجي، لا يُخطأ. قلب الدار.','m.musk':'المسك','m.musk.p':'نقي، ناعم، قريب من البشرة.','m.floral':'الورد','m.floral.p':'ورد طائفي وأزهار ناعمة.','m.amber':'العنبر','m.amber.p':'دافئ، ذهبي، يبقى طويلاً.',
 'inv.eyebrow':'مكتشف العطر','inv.h2':'ستة أسئلة. توقيع واحد.','inv.p':'أخبرنا بما تحب. نقرأ كل إبداعات الدار ونقدّم لك ما يليق بك.','inv.cta':'ابدأ','inv.s1':'النوتات','inv.s2':'النوع','inv.s3':'الحضور','inv.s4':'المناسبة','inv.s5':'الميزانية',
 'dawn.eyebrow':'المجموعة','dawn.h2':'ادخل إلى النور',
 'sig.eyebrow':'الأكثر حباً','sig.h2':'تواقيع الدار','viewall':'عرض الكل',
 'col.eyebrow':'من مجموعاتنا','col.h2':'المجموعات','creations':'منتجاً',
 'form.eyebrow':'تسوق حسب النوع','form.h2':'كيف تحب أن تتعطر؟',
 'priv.eyebrow':'المجموعة الخاصة','priv.h2':'عود نادر، معتّق بصبر','priv.p':'أندر دهون وخلطات الدار، فوق 5,000 ر.س.','explore':'استكشف',
 's1':'عينات مجانية','s1p':'مع كل طلب','s2':'توصيل مجاني','s2p':'للطلبات فوق 250 ر.س','s3':'قسّط مشترياتك','s3p':'تابي، تمارا و MISpay','s4':'استرجاع خلال 7 أيام','s4p':'للمنتجات غير المفتوحة','s5':'أكثر من 200 فرع','s5p':'داخل المملكة وخارجها',
 'ft.shop':'المتجر','ft.help':'المساعدة','ft.contact':'تواصل معنا','ft.tag':'المتجر الرسمي لشركة عبد الصمد القرشي للعود والعنبر والعطور.','ft.terms':'الشروط والأحكام','ft.delivery':'التوصيل والاسترجاع','ft.privacy':'سياسة الخصوصية','ft.faq':'الأسئلة المتكررة','ft.blog':'المدونة','ft.vat':'شهادة ضريبة القيمة المضافة','ft.rights':'جميع الحقوق محفوظة','ft.cr':'السجل التجاري','ft.vatno':'الرقم الضريبي','ft.note':'نموذج تصميمي من ديجيتكت. السلة والدفع يبقيان على سلة.',
 'shop.h1':'المجموعة','all':'الكل','k.perfume':'العطور','k.oil':'الزيوت العطرية','k.incense':'العود والبخور','k.set':'المجموعات والهدايا','k.care':'العناية','k.home':'عطور المنزل',
 'k1.perfume':'عطر','k1.oil':'زيت عطري','k1.incense':'عود وبخور','k1.set':'طقم هدايا','k1.care':'عناية','k1.home':'عطر منزل',
 'f.oud':'العود','f.musk':'المسك','f.floral':'الورد والأزهار','f.amber':'العنبر والنفحات الحلوة','f.woody':'الأخشاب','f.spicy':'الزعفران والتوابل','f.fresh':'النفحات المنعشة والفاكهية',
 'lbl.form':'النوع','lbl.scent':'الرائحة','forher':'لها','forhim':'له','anycoll':'كل المجموعات','anyprice':'كل الأسعار','pr1':'أقل من 150 ر.س','pr2':'150 إلى 400 ر.س','pr3':'400 إلى 1,000 ر.س','pr4':'1,000 إلى 5,000 ر.س','pr5':'فوق 5,000 ر.س',
 'sort.rec':'مقترحاتنا','sort.low':'السعر: من الأقل','sort.high':'السعر: من الأعلى','sort.top':'الأعلى تقييماً','search':'ابحث عن منتج','results':'منتجاً','more':'عرض المزيد','none':'لا توجد منتجات مطابقة لاختيارك.','clear':'إعادة الضبط','sizes':'أحجام','from':'يبدأ من','new':'جديد','best':'الأكثر مبيعاً','soldout':'نفدت الكمية',
 'add':'أضف إلى السلة','added':'تمت الإضافة إلى السلة','size':'الحجم','std':'الأساسي','notify':'أعلمني عند التوفر','pay':'أو قسّطها على 4 دفعات بقيمة {x} مع تابي أو تمارا أو MISpay','perk1':'عينات مجانية مع كل طلب','perk2':'توصيل مجاني للطلبات فوق 250 ر.س','perk3':'استرجاع خلال 7 أيام للمنتجات غير المفتوحة',
 'comp':'المكونات العطرية','top':'المقدمة','heart':'القلب','base':'القاعدة','profile':'هوية العطر','presence':'الحضور','pr.1':'ناعم','pr.2':'متوازن','pr.3':'قوي','rev':'آراء العملاء','ratings':'تقييماً','ritual':'منتجات تكمل عطرك','ritual.p':'على الطريقة العربية: دهن العود أولاً، ثم العطر، ثم البخور.','sku':'رقم الموديل',
 'q':'السؤال','of':'من','back':'رجوع','next':'متابعة','skip':'الخروج من المكتشف',
 'q1':'لمن هذا العطر؟','q1a':'لها','q1b':'له','q1c':'للجميع',
 'q2':'أي العوالم تناديك؟','q2h':'اختر حتى ثلاثة.',
 'q3':'كيف تحب أن تتعطر؟','q3a':'بخاخ عطر','q3as':'خفيف وسهل','q3b':'زيت عطري','q3bs':'مركّز على البشرة','q3c':'عود وبخور','q3cs':'دخان للثياب والمكان','q3d':'لا فرق','q3ds':'أرني كل شيء',
 'q4':'ما مدى حضوره؟','q4a':'همسة','q4as':'ناعم وقريب من البشرة','q4b':'متوازن','q4bs':'يُلاحَظ ولا يطغى','q4c':'حضور قوي','q4cs':'يملأ المكان ويبقى ساعات',
 'q5':'متى يُلبس؟','q5a':'كل يوم','q5b':'السهرات والمناسبات','q5c':'هدية',
 'q6':'ما الميزانية التي تناسبك؟','q6a':'أقل من 150 ر.س','q6b':'150 إلى 400 ر.س','q6c':'400 إلى 1,000 ر.س','q6d':'فوق 1,000 ر.س','q6e':'بلا حد',
 'composing':'نصوغ توقيعك','m.eyebrow':'توقيعك','match':'تطابق','w.fam':'مبني على {a}، العوالم التي اخترتها.','w.kind':'{a}، كما تحب أن تتعطر.','w.pres':'الحضور: {a}.','w.budget':'ضمن الميزانية التي حددتها.','w.rate':'تقييمه {a} من 5 بحسب {b} عميلاً.','w.gift':'مجموعة جاهزة للإهداء.','view':'عرض التفاصيل','also':'تليق بك أيضاً','again':'أعد الاختبار',
 'bag.title':'سلتك','bag.empty':'سلتك فارغة.','bag.away':'أضف منتجات بقيمة {x} لتحصل على توصيل مجاني','bag.free':'طلبك مؤهل للتوصيل المجاني','bag.sub':'المجموع','bag.checkout':'إتمام الطلب','bag.note':'نموذج أولي: يكتمل الدفع عبر سلة.','bag.samples':'هديتك عينات مجانية مع كل طلب.','remove':'حذف'
}};
function t(k,v){var s=(T[lang][k]!=null?T[lang][k]:(T.en[k]!=null?T.en[k]:k)); if(v) for(var x in v) s=s.replace('{'+x+'}',v[x]); return s;}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function nm(p){return esc(lang==='ar'?p.ar:p.en)}
function money(n){var s=(Math.round(n*100)/100).toLocaleString('en-US',{maximumFractionDigits:2}); return lang==='ar'?s+' ر.س':'SAR '+s}
function sizeLabel(p){ if(!p.size) return t('std'); if(lang==='ar') return p.size;
  return p.size.replace('نصف','½').replace('ثلاثة أرباع','¾').replace('ربع','¼').replace('ثلث','⅓').replace('تولة','tola').replace('مل','ml').replace(/جرام|غرام|جم/,'g').replace('كيلو','kg').replace(/قطعة|قطع/,'pcs')}
var IC={}, PX='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==', NT=4, CH=41, hiP={};
function ik(p,n){return p.img&&p.img[n||0]?p.img[n||0].slice(0,-5):''}
function img(p,n){var k=ik(p,n); return k?((IC['T'+k]||PX)+'" data-k="T'+k):''}
function imgH(p,n){var k=ik(p,n); return k?((IC['H'+k]||IC['T'+k]||PX)+'" data-k="H'+k):''}
function fill(){ $$('img[data-k]').forEach(function(el){var k=el.getAttribute('data-k'), u=IC[k]||(k.charAt(0)==='H'?IC['T'+k.slice(1)]:null); if(u&&el.getAttribute('src')!==u) el.setAttribute('src',u)}) }
function b64blob(s){var b=atob(s), a=new Uint8Array(b.length); for(var i=0;i<b.length;i++) a[i]=b.charCodeAt(i); return URL.createObjectURL(new Blob([a],{type:'image/webp'}))}
function loadPack(name,pre){return fetch(name+'.json').then(function(r){return r.json()}).then(function(d){for(var k in d) IC[pre+k]=b64blob(d[k]); fill()}).catch(function(){})}
function loadHi(p){var i=Math.floor(p.n/CH); if(!hiP[i]) hiP[i]=loadPack('h'+i,'H'); return hiP[i]}
var COLL=[['musk-abdul-samad','Musk Abdul Samad','مسك عبد الصمد'],['qurashi-blend','Qurashi Blend','خلطة القرشي'],['rannat-khilkhal','Rannat Khilkhal','رنة خلخال'],['royal-blends','Royal Blends','الخلطات الملكية'],['musk','Musk','المسك'],['dehn-oud','Oud','العود'],['taif-rose','Taif Rose','الورد الطائفي'],['safari','Safari','سفاري'],['star','Star','ستار'],['oudacity','Oudacity','أودا سيتي'],['body-oud','Body Oud','بودي عود'],['viva','Viva','فيفا'],['perfumery','The Perfumery','عطور الدار'],['bakhoor','Bakhoor and Maamoul','البخور والمعمول'],['gifts','Gift Sets','المجموعات والهدايا'],['care-home','Care and Home','العناية وعطور المنزل'],['white-friday','White Friday Offers','عروض الجمعة البيضاء']];
function collName(s){for(var i=0;i<COLL.length;i++) if(COLL[i][0]===s) return lang==='ar'?COLL[i][2]:COLL[i][1]; return ''}
var FAMS=['oud','musk','floral','amber','woody','spicy','fresh'], KINDS=['perfume','oil','incense','set','care','home'];
var FIMG={oud:'oud',musk:'musk',floral:'rose',amber:'amber',woody:'atelier',spicy:'saffron',fresh:'silk'};
function topFam(p){for(var k in p.f) return k; return ''}

/* ---------- brand svg ---------- */
function paths(d){return d.paths.map(function(x){return '<path d="'+x+'"/>'}).join('')}
function setSvg(el,d){if(!el) return; el.setAttribute('viewBox',d.vb); el.innerHTML=paths(d)}
function emblemSvg(cls){return '<svg class="'+(cls||'')+'" viewBox="'+B.emblem.vb+'" aria-hidden="true">'+paths(B.emblem)+'</svg>'}

/* ---------- loader ---------- */
function runLoader(done){
  var el=$('#loader'), svg=$('#ld-emblem'), yr=$('#ld-year'), bar=$('#ld-bar');
  var wave='M270,80'; for(var i=0;i<8;i++) wave+=(i?' t17.5,0':' q8.75,-3.5 17.5,0'); wave+=' L410,170 L270,170 Z';
  svg.setAttribute('viewBox',B.emblem.vb);
  svg.innerHTML='<defs><clipPath id="ldClip">'+paths(B.emblem)+'</clipPath></defs>'+
    '<g class="ld-stroke">'+B.emblem.paths.map(function(x){return '<path pathLength="1" d="'+x+'"/>'}).join('')+'</g>'+
    '<g clip-path="url(#ldClip)"><g class="ld-rise"><path class="ld-wave" d="'+wave+'"/></g><rect class="ld-sheen" x="300" y="70" width="12" height="100"/></g>';
  var now=new Date().getFullYear(), t0=null, dur=reduce?400:3300;
  function tick(ts){ if(!t0) t0=ts; var k=Math.min(1,(ts-t0)/dur), e=1-Math.pow(1-k,3);
    yr.textContent=Math.round(1852+(now-1852)*e); bar.style.width=(e*100)+'%';
    if(k<1) requestAnimationFrame(tick); else { svg.classList.add('full'); setTimeout(function(){ el.classList.add('done'); setTimeout(function(){document.body.classList.add('ready')},reduce?100:1150); done&&done(); }, reduce?50:750); } }
  requestAnimationFrame(tick);
}

/* ---------- header ---------- */
setSvg($('#lgWide'),B.horizontal); setSvg($('#lgMark'),B.emblem);
var lastY=0, ticking=false;
function onScroll(){ if(ticking) return; ticking=true; requestAnimationFrame(function(){ ticking=false; var y=window.scrollY;
  hdr.classList.toggle('scrolled',y>24);
  hdr.classList.toggle('hide',y>lastY&&y>420&&$('#mmenu').hidden); document.body.classList.toggle('hdr-hide',hdr.classList.contains('hide')); lastY=y;
  var z=$$('[data-zone]'), mode=null; for(var i=0;i<z.length;i++){var r=z[i].getBoundingClientRect(); if(r.top<=40&&r.bottom>40){mode=z[i].getAttribute('data-zone')}}
  if(mode){hdr.classList.toggle('on-light',mode==='light'); hdr.classList.toggle('on-dark',mode!=='light')}
  if(!reduce){ var hb=$('.hero-bg'); if(hb&&y<1200) hb.style.transform='translate3d(0,'+(y*.16)+'px,0) scale('+(1+y*.00012)+')';
    $$('[data-par]').forEach(function(el){var r=el.getBoundingClientRect(); if(r.bottom>0&&r.top<innerHeight){el.style.transform='translate3d(0,'+((r.top-innerHeight/2)*-.06)+'px,0)'}}); }
});}
window.addEventListener('scroll',onScroll,{passive:true});
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in'); io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'}):null;
/* keep the last two words of a text block together, so no line ends with a single word */
function noWidow(root){ var els=(root||document).querySelectorAll('h1,h2,h3,p,li,blockquote,.eyebrow,summary>span,.inf-facts span,.wt-meta p,.card-kind');
  for(var i=0;i<els.length;i++){ var el=els[i]; if(el.closest('[dir="ltr"],.num,.l-words')) continue; var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null), n, last=null; while((n=w.nextNode())){ if(n.nodeValue.trim()) last=n }
    if(!last) continue; if(/[A-Za-z0-9][؟?!،]+\s*$/.test(last.nodeValue)) last.nodeValue=last.nodeValue.replace(/([A-Za-z0-9])([؟?!،]+\s*)$/,'$1\u2060$2'); var tx=last.nodeValue, m=tx.match(/^([\s\S]*\S) (\S+)(\s*)$/); if(!m) continue; if((el.textContent.trim().split(/\s+/).length)<4||m[2].length>14) continue; last.nodeValue=m[1]+'\u00A0'+m[2]+m[3] } }
var nwT=0; try{ new MutationObserver(function(){ clearTimeout(nwT); nwT=setTimeout(function(){noWidow(document.body)},60) }).observe(document.body,{childList:true,subtree:true}) }catch(e){}
function observe(){ $$('.rv').forEach(function(el){ if(io) io.observe(el); else el.classList.add('in') }); onScroll(); }

/* ---------- pieces ---------- */
function priceHtml(p,from,plain){return '<div class="price num">'+(from?'<small>'+t('from')+'</small>':'')+'<span>'+money(p.p)+'</span>'+(p.rp>p.p&&!plain?'<s>'+money(p.rp)+'</s>':'')+'</div>'}
function card(p,extra,plain){
  var tag=p.oos?t('soldout'):''; var sib=p.sib&&p.sib.length>1;
  var title=lang==='ar'?p.ar:p.en; if(sib){ title=lang==='ar'?p.base:title; }
  return '<article class="card'+(p.oos?' oos':'')+'">'+
   '<div class="card-top"><a class="card-img" href="#p-'+p.id+'" aria-label="'+esc(title)+'">'+(img(p)?'<img loading="lazy" src="'+img(p)+'" alt="">':emblemSvg())+(img(p,1)?'<img class="alt" loading="lazy" src="'+img(p,1)+'" alt="">':'')+
   (tag?'<span class="card-tag">'+tag+'</span>':'')+'</a>'+
   (p.oos?'':'<button class="card-add" data-add="'+p.id+'" aria-label="'+t('add')+'"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>')+'</div>'+
   '<div class="card-meta">'+(extra||'')+'<span class="card-kind">'+t('k1.'+p.k)+(topFam(p)?' · '+t('f.'+topFam(p)):'')+'</span>'+
   '<h3><a href="#p-'+p.id+'">'+esc(title)+'</a></h3>'+priceHtml(p,sib,plain)+(sib?'<span class="card-kind">'+p.sib.length+' '+t('sizes')+'</span>':'')+'</div></article>';
}
function reps(list){ var seen={}, out=[]; list.forEach(function(p){ if(p.sib&&p.sib.length>1){ var key=p.sib.slice().sort().join(); if(seen[key]) return; seen[key]=1;
   var best=p.sib.map(function(i){return byId[i]}).filter(Boolean).sort(function(a,b){return (a.oos-b.oos)||(a.p-b.p)})[0]; out.push(best||p) } else out.push(p) }); return out }
function footer(){
 return '<footer class="zone-dark" data-zone="dark"><div class="ft-top">'+
  '<div class="ft-col"><svg class="ft-logo" viewBox="'+B.stacked.vb+'" role="img" aria-label="Abdul Samad Al Qurashi">'+paths(B.stacked)+'</svg><p>'+t('ft.tag')+'</p></div>'+
  '<div class="ft-col"><h4>'+t('ft.shop')+'</h4>'+KINDS.map(function(k){return '<a href="#shop" data-filter=\'{"k":"'+k+'"}\'>'+t('k.'+k)+'</a>'}).join('')+'</div>'+
  '<div class="ft-col"><h4>'+t('ft.help')+'</h4><a href="#i-delivery">'+t('ft.delivery')+'</a><a href="#i-terms">'+t('ft.terms')+'</a><a href="#i-privacy">'+t('ft.privacy')+'</a><a href="#i-faq">'+t('ft.faq')+'</a><a href="#journal">'+t('ft.blog')+'</a><a href="#i-vat">'+t('ft.vat')+'</a></div>'+
  '<div class="ft-col"><h4>'+t('ft.contact')+'</h4><a class="ft-wa num" dir="ltr" href="https://wa.me/966920007173" target="_blank" rel="noopener" aria-label="WhatsApp"><svg class="wa-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.700 6.700 0 0 1-2-1.200 7.400 7.400 0 0 1-1.400-1.700c-.1-.200 0-.400.100-.500l.400-.400.200-.400a.500.500 0 0 0 0-.400c0-.100-.600-1.400-.800-1.900s-.400-.400-.600-.400h-.500a.900.900 0 0 0-.700.300 2.800 2.800 0 0 0-.900 2.100 4.900 4.900 0 0 0 1 2.600 11.200 11.200 0 0 0 4.300 3.800c.600.300 1.100.400 1.400.500a3.400 3.400 0 0 0 1.600.100 2.600 2.600 0 0 0 1.700-1.200 2.100 2.100 0 0 0 .100-1.200c0-.100-.200-.200-.400-.300Z"/></svg>920007173</a><a dir="ltr" href="mailto:csonline@abdulsamadalqurashi.com" target="_blank" rel="noopener">csonline@abdulsamadalqurashi.com</a><span>'+t('ft.cr')+' <span class="num">4031003673</span></span><span>'+t('ft.vatno')+' <span class="num">300295357100003</span></span><span>mada · Visa · Mastercard · Apple Pay · STC Pay · Tabby · Tamara · MISpay</span></div>'+
  '</div><div class="ft-bot"><span>'+t('ft.rights')+' · '+new Date().getFullYear()+' · Abdul Samad Al Qurashi</span><span class="proto-note">'+t('ft.note')+'</span></div></footer>';
}

/* ---------- glyphs: one line language for every material ---------- */
function glyph(k){
 var a='', i, x;
 if(k==='oud'){ a='<ellipse cx="50" cy="50" rx="30" ry="24" transform="rotate(-14 50 50)"/><ellipse cx="51" cy="50" rx="20" ry="15" transform="rotate(8 50 50)"/><ellipse cx="50" cy="51" rx="10" ry="7" transform="rotate(-20 50 50)"/><path d="M50 51L50 51.1"/><path d="M71 38L79 33"/><path d="M27 63L20 68"/>'; }
 else if(k==='floral'){ for(i=0;i<5;i++){var an=i*1.2566-1.5708; a+='<circle cx="'+(50+Math.cos(an)*14).toFixed(1)+'" cy="'+(50+Math.sin(an)*14).toFixed(1)+'" r="14"/>'} a+='<circle cx="50" cy="50" r="5"/>'; }
 else if(k==='spicy'){ a='<path d="M50 78Q44 54 30 28"/><path d="M50 78Q50 52 50 22"/><path d="M50 78Q56 54 70 28"/><circle cx="30" cy="25" r="3"/><circle cx="50" cy="19" r="3"/><circle cx="70" cy="25" r="3"/>'; }
 else if(k==='amber'){ a='<path d="M50 20L76 35L76 65L50 80L24 65L24 35Z"/><path d="M50 38L60.4 44L60.4 56L50 62L39.6 56L39.6 44Z"/><path d="M50 20L50 38"/><path d="M76 65L60.4 56"/><path d="M24 65L39.6 56"/>'; }
 else if(k==='musk'){ a='<circle cx="50" cy="50" r="28"/><circle cx="57" cy="43" r="17"/><circle cx="62" cy="38" r="7"/>'; }
 else if(k==='woody'){ for(x=26;x<=74;x+=8){var h=Math.sqrt(Math.max(0,29*29-(x-50)*(x-50))); a+='<path d="M'+x+' '+(50-h).toFixed(1)+'L'+x+' '+(50+h).toFixed(1)+'"/>'} }
 else if(k==='fresh'){ a='<circle cx="50" cy="50" r="28"/><circle cx="50" cy="50" r="6"/>'; for(i=0;i<8;i++){var b=i*.7854; a+='<path d="M'+(50+Math.cos(b)*6).toFixed(1)+' '+(50+Math.sin(b)*6).toFixed(1)+'L'+(50+Math.cos(b)*28).toFixed(1)+' '+(50+Math.sin(b)*28).toFixed(1)+'"/>'} }
 return a.replace(/<(ellipse|circle|path) /g,'<$1 pathLength="1" ');
}
function glyphSvg(k,cls){return '<svg class="gly '+(cls||'')+'" viewBox="0 0 100 100" aria-hidden="true"><circle class="gly-ring" cx="50" cy="50" r="47"/>'+glyph(k)+'</svg>'}

/* ---------- intro: sourced from the world, blended in Makkah, one drop ---------- */
var JT={
 en:{t0:'From the world, to a single drop',t0s:'Scroll',
  c1:'Sourced at the source',c1p:'Six materials. Each one chosen where it grows best.',
  c2:'Blended in Makkah',c2p:'By one house, since 1852.',
  c3:'Until one drop remains',c3p:'Everything it took, held in a single drop.',
  c4:'Find the one that is yours',skip:'Skip to the collection',
  m:{oud:['Oud','India · Cambodia'],floral:['Rose','Taif'],spicy:['Saffron',''],amber:['Amber',''],musk:['Musk',''],woody:['Sandalwood','India']}},
 ar:{t0:'من العالم، إلى قطرة واحدة',t0s:'مرّر',
  c1:'من المنبع',c1p:'ست خامات. كل واحدة تُختار من حيث تبلغ كمالها.',
  c2:'تُمزج في مكة',c2p:'في دار واحدة، منذ 1852.',
  c3:'حتى تبقى قطرة',c3p:'كل ما سبق، في قطرة واحدة.',
  c4:'اكتشف العطر الذي يشبهك',skip:'تخطَّ إلى المجموعة',
  m:{oud:['العود','الهند · كمبوديا'],floral:['الورد','الطائف'],spicy:['الزعفران',''],amber:['العنبر',''],musk:['المسك',''],woody:['الصندل','الهند']}}};
var JM=['oud','floral','spicy','amber','musk','woody'], jRaf=0;
function clamp(v){return v<0?0:v>1?1:v} function eo(v){return 1-Math.pow(1-v,3)} function eio(v){return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2} function ei(v){return v*v}
function seg(p,a,b){return clamp((p-a)/(b-a))}
function journeyHtml(){
 var L=JT[lang];
 function ch(i,h,p){return '<div class="j-ch side" data-ch="'+i+'"><h2>'+h+'</h2><p>'+p+'</p></div>'}
 return '<section class="journey zone-light" id="journey" data-zone="light"><div class="j-stage" id="jStage">'+
  '<svg id="jSvg" class="j-svg" aria-hidden="true"></svg>'+
  '<div class="j-ch title" data-ch="0"><h1>'+L.t0+'</h1><div class="j-cue"><span>'+L.t0s+'</span><i></i></div></div>'+
  ch(1,L.c1,L.c1p)+ch(2,L.c2,L.c2p)+ch(3,L.c3,L.c3p)+
  '<div class="j-ch final" data-ch="4"><h2>'+L.c4+'</h2><div class="cta"><a class="btn solid" href="#finder">'+t('hero.cta1')+'</a><a class="btn ghost" href="#shop">'+t('hero.cta2')+'</a></div></div>'+
  '<button class="j-skip" data-jskip>'+L.skip+'</button>'+
 '</div></section>';
}
var CHW=[[-1,0,.05,.09],[.10,.15,.44,.49],[.52,.57,.66,.70],[.72,.77,.86,.89],[.92,.97,2,3]];
function buildStage(svg,portrait){
 var L=JT[lang], VW=portrait?600:1600, VH=portrait?1000:900, cx=VW/2, G=[], i;
 var gs=portrait?86:132, ey=portrait?600:500, es=portrait?112:156, by=portrait?722:662, bw=portrait?100:116, bh=portrait?134:156, rx=portrait?226:570, ry=portrait?226:318;
 for(i=0;i<6;i++){ var an=(192+i*31.2)*Math.PI/180; G.push([cx+Math.cos(an)*rx, ey+Math.sin(an)*ry]) }
 var h='<defs><clipPath id="jBody"><rect x="'+(cx-bw/2)+'" y="'+(by+44)+'" width="'+bw+'" height="'+bh+'" rx="12"/></clipPath></defs>';
 for(i=0;i<6;i++){ var g=G[i], k=JM[i], lab=L.m[k], dx=cx-g[0], dy=ey-g[1], dl=Math.sqrt(dx*dx+dy*dy), ux=dx/dl, uy=dy/dl;
  h+='<path class="j-thr" id="jt'+i+'" pathLength="1" d="M'+(g[0]+ux*(gs/2+10)).toFixed(1)+' '+(g[1]+uy*(gs/2+10)).toFixed(1)+'L'+(cx-ux*(es/2+16)).toFixed(1)+' '+(ey-uy*(es/2+16)).toFixed(1)+'"/>';
  h+='<g class="j-g" id="jg'+i+'" transform="translate('+(g[0]-gs/2).toFixed(1)+' '+(g[1]-gs/2).toFixed(1)+') scale('+(gs/100)+')"><circle class="gly-ring" pathLength="1" cx="50" cy="50" r="47"/>'+glyph(k)+'</g>';
  h+='<text class="j-lb" id="jl'+i+'" x="'+g[0].toFixed(1)+'" y="'+(g[1]-gs/2-(lab[1]?32:14)).toFixed(1)+'">'+lab[0]+'</text>'+(lab[1]?'<text class="j-lb sub" id="jo'+i+'" x="'+g[0].toFixed(1)+'" y="'+(g[1]-gs/2-13).toFixed(1)+'">'+lab[1]+'</text>':'');
 }
 var vb=B.emblem.vb.split(' ').map(Number), sc=es/vb[2];
 h+='<g id="jEmb" class="j-emb2" transform="translate('+(cx-es/2)+' '+(ey-es/2)+') scale('+sc+') translate('+(-vb[0])+' '+(-vb[1])+')">'+B.emblem.paths.map(function(d){return '<path pathLength="1" d="'+d+'"/>'}).join('')+'</g>';
 h+='<path class="j-thr" id="jStem" pathLength="1" d="M'+cx+' '+(ey+es/2+10)+'L'+cx+' '+(by-30)+'"/>';
 h+='<g id="jBot" class="j-bot"><g clip-path="url(#jBody)"><rect class="j-liq" id="jLiq" x="'+(cx-bw/2)+'" y="'+(by+44+bh)+'" width="'+bw+'" height="'+bh+'"/></g>'+
    '<rect class="ln" pathLength="1" x="'+(cx-bw/2)+'" y="'+(by+44)+'" width="'+bw+'" height="'+bh+'" rx="12"/><path class="ln" pathLength="1" d="M'+(cx-13)+' '+(by+44)+'L'+(cx-13)+' '+(by+28)+'L'+(cx+13)+' '+(by+28)+'L'+(cx+13)+' '+(by+44)+'"/><rect class="ln" pathLength="1" x="'+(cx-22)+'" y="'+by+'" width="44" height="28" rx="3"/></g>';
 h+='<path id="jDrop" class="j-drop2" d="M0 -17C9 -3 12 4 12 9A12 12 0 1 1 -12 9C-12 4 -9 -3 0 -17Z"/>';
 svg.setAttribute('viewBox','0 0 '+VW+' '+VH); svg.innerHTML=h;
 return {cx:cx,dy0:ey+es/2+26,dy1:by+44+bh*.6,bh:bh,by:by};
}
function initJourney(){
 cancelAnimationFrame(jRaf);
 var sec=$('#journey'); if(!sec) return;
 var stage=$('#jStage'), svg=$('#jSvg'), chs=$$('.j-ch',sec), skip=$('.j-skip',sec), portrait=null, M, sp=0, H=0;
 function build(){var pt=stage.clientWidth<stage.clientHeight*.9; H=stage.clientHeight; if(pt!==portrait){portrait=pt; M=buildStage(svg,pt)}}
 build(); window.addEventListener('resize',build);
 if(reduce) sec.style.height='100svh';
 function dash(el,v){if(el) el.style.strokeDashoffset=1-v}
 function frame(){
  if(!document.body.contains(sec)){window.removeEventListener('resize',build);return}
  jRaf=requestAnimationFrame(frame);
  var r=sec.getBoundingClientRect(); if(r.bottom<-200||r.top>H+200) return;
  var tp=reduce?1:clamp(-r.top/(r.height-H)); sp+=(tp-sp)*.09; if(Math.abs(tp-sp)<.0003) sp=tp; var p=sp, i;
  for(i=0;i<6;i++){ var a=.10+i*.055, d=eio(seg(p,a,a+.09)), g=$('#jg'+i,svg);
   g.style.setProperty('--p',d); g.style.opacity=seg(p,a,a+.02);
   $('#jl'+i,svg).style.opacity=seg(p,a+.05,a+.09); var o=$('#jo'+i,svg); if(o) o.style.opacity=seg(p,a+.06,a+.10)*.7;
   dash($('#jt'+i,svg),eio(seg(p,a+.07,a+.20))); $('#jt'+i,svg).style.opacity=1-seg(p,.74,.80)*.75;
  }
  var em=$('#jEmb',svg), e1=eio(seg(p,.50,.60)); em.style.setProperty('--p',e1); em.style.setProperty('--f',seg(p,.585,.64)); em.style.opacity=seg(p,.50,.515);
  dash($('#jStem',svg),eio(seg(p,.66,.73)));
  var bot=$('#jBot',svg); bot.style.setProperty('--p',eio(seg(p,.70,.80))); bot.style.opacity=seg(p,.70,.715);
  var dr=$('#jDrop',svg), ds=eo(seg(p,.725,.765)), df=ei(seg(p,.775,.855)), land=seg(p,.85,.865);
  dr.setAttribute('transform','translate('+M.cx+' '+(M.dy0+(M.dy1-M.dy0)*df)+') scale('+(ds*(1-land))+')'); dr.style.opacity=ds>0?1:0;
  var lq=eo(seg(p,.855,.93)); $('#jLiq',svg).setAttribute('transform','translate(0 '+(-M.bh*.46*lq)+')');
  for(var c=0;c<chs.length;c++){var w=CHW[c], fi=seg(p,w[0],w[1]), fo=seg(p,w[2],w[3]), o2=Math.min(fi,1-fo); chs[c].style.opacity=o2; chs[c].style.transform='translate3d(0,'+(fi<1?(1-eo(fi))*22:-eo(fo)*22)+'px,0)'; chs[c].style.visibility=o2<.01?'hidden':'visible'; chs[c].style.pointerEvents=o2>.6?'auto':'none'}
  skip.style.opacity=p>.9?0:1; skip.style.pointerEvents=p>.9?'none':'auto';
 }
 jRaf=requestAnimationFrame(frame);
}

/* ---------- home ---------- */
var HT={
 en:{e:'Our history',h:'An old house that keeps moving',p:'A century and a half in Makkah, and still restless.',
  r:[['1852','The story begins in Makkah, with a trade in oud and amber.'],['1932','The first shop opens, a short walk from the Grand Mosque.'],['1988','The family’s branches unite as one house, with Makkah as its home.'],['The One','A collection of blends first composed for royal patrons, still carrying their names.'],['Today','Boutiques across the Kingdom and beyond. Every blend is still made in Makkah.']]},
 ar:{e:'تاريخنا',h:'دار عريقة لا تتوقف',p:'قرن ونصف في مكة المكرمة، وما زالت تتجدد.',
  r:[['1852','تبدأ الحكاية في مكة المكرمة، بتجارة العود والعنبر.'],['1932','افتتاح أول متجر، على مقربة من المسجد الحرام.'],['1988','تتوحد فروع العائلة في دار واحدة، مقرها مكة المكرمة.'],['The One','مجموعة خلطات صيغت أولاً لأصحاب السمو، وما زالت تحمل أسماءهم.'],['اليوم','فروع داخل المملكة وخارجها. وكل خلطة ما زالت تُصنع في مكة المكرمة.']]}};
function home(){
  var cnt={}, sig=reps(P.filter(function(p){return !p.oos&&p.img.length&&p.k==='perfume'&&p.rc>=5&&p.c.indexOf('viva')<0}).sort(function(a,b){return ((b.best?1:0)-(a.best?1:0))||(b.rc-a.rc)})).filter(function(p){var c=p.c[0]||'x'; cnt[c]=(cnt[c]||0)+1; return cnt[c]<=2}).slice(0,12);
  var priv=P.filter(function(p){return p.p>=5000}).sort(function(a,b){return b.p-a.p}).slice(0,6);
  var forms=[['perfume','floral'],['oil','amber'],['incense','oud'],['set','musk'],['home','woody'],['care','fresh']], HL=HT[lang];
  var h='<div class="view">'+journeyHtml()+
  '<div class="zone-light" data-zone="light" id="afterJourney">'+
   '<section class="sec wrap"><div class="sec-head"><div><span class="eyebrow rv">'+t('sig.eyebrow')+'</span><h2 class="rv" style="margin-top:12px">'+t('sig.h2')+'</h2></div><a class="link rv" href="#shop">'+t('viewall')+'</a></div><div class="rail">'+sig.map(function(p){return card(p,'',true)}).join('')+'</div></section>'+
   '<section class="wrap fam"><div class="sec-head"><div><span class="eyebrow rv">'+t('lbl.scent')+'</span><h2 class="rv" style="margin-top:12px">'+t('mat.h2')+'</h2></div></div><div class="fam-row">'+
     FAMS.map(function(f,i){return '<a class="fam-it rv" style="--d:'+(i*.05)+'s" href="#shop" data-filter=\'{"f":"'+f+'"}\'>'+glyphSvg(f)+'<span>'+t('f.'+f)+'</span></a>'}).join('')+'</div></section>'+
   '<section id="sec-collections" class="sec wrap"><div class="sec-head"><div><span class="eyebrow rv">'+t('col.eyebrow')+'</span><h2 class="rv" style="margin-top:12px">'+t('col.h2')+'</h2></div></div><div class="colls">'+
     COLL.map(function(c,i){var items=P.filter(function(p){return p.c.indexOf(c[0])>-1}); var rep=items.filter(function(p){return p.img.length&&p.k!=='set'}).sort(function(a,b){return b.rc-a.rc})[0]||items[0];
       return '<a class="coll rv" style="--d:'+((i%4)*.06)+'s" href="#shop" data-filter=\'{"c":"'+c[0]+'"}\'><i class="num">'+('0'+(i+1)).slice(-2)+'</i>'+(rep&&img(rep)?'<img loading="lazy" src="'+img(rep)+'" alt="">':'<span></span>')+'<div><h3>'+(lang==='ar'?c[2]:c[1])+'</h3><span class="num">'+items.length+' '+t('creations')+'</span></div></a>'}).join('')+
     '<a class="coll rv" href="#finder" style="background:var(--navy);color:var(--ivory)"><i>'+t('inv.eyebrow')+'</i><span></span><div><h3>'+t('hero.cta1')+'</h3><span style="color:var(--mist)">'+t('inv.h2')+'</span></div></a></div></section>'+
   '<section class="sec wrap" style="padding-top:0"><div class="sec-head"><div><span class="eyebrow rv">'+t('form.eyebrow')+'</span><h2 class="rv" style="margin-top:12px">'+t('form.h2')+'</h2></div></div><div class="flist">'+
     forms.map(function(f,i){var n=P.filter(function(p){return p.k===f[0]}).length; return '<a class="frow2 rv" style="--d:'+(i*.04)+'s" href="#shop" data-filter=\'{"k":"'+f[0]+'"}\'><i class="num">'+('0'+(i+1)).slice(-2)+'</i><h3>'+t('k.'+f[0])+'</h3><span class="num">'+n+' '+t('creations')+'</span><b aria-hidden="true"></b></a>'}).join('')+'</div></section>'+
  '</div>'+
  '<section class="zone-dark quiz-inv" data-zone="dark"><div class="wrap qi"><div class="qi-copy"><span class="eyebrow rv">'+t('inv.eyebrow')+'</span><h2 class="rv" style="--d:.08s">'+t('inv.h2')+'</h2><p class="lead rv" style="--d:.16s">'+t('inv.p')+'</p><a class="btn solid rv" style="--d:.24s;justify-self:start" href="#finder">'+t('inv.cta')+'</a></div>'+
    '<div class="qi-art rv">'+FAMS.map(function(f){return glyphSvg(f)}).join('')+'</div></div></section>'+
  '<section class="private zone-dark" data-zone="dark">'+emblemSvg('watermark')+'<div class="wrap priv-grid"><div class="priv-copy"><span class="eyebrow rv">'+t('priv.eyebrow')+'</span><h2 class="rv" style="--d:.08s">'+t('priv.h2')+'</h2><p class="lead rv" style="--d:.16s">'+t('priv.p')+'</p><a class="btn ghost rv" style="--d:.24s;justify-self:start" href="#shop" data-filter=\'{"price":"5"}\'>'+t('explore')+'</a></div>'+
    '<div class="priv-list">'+priv.map(function(p,i){return '<a class="priv-row rv" style="--d:'+(i*.05)+'s" href="#p-'+p.id+'">'+(img(p)?'<img loading="lazy" src="'+img(p)+'" alt="">':'<span></span>')+'<div><h3>'+nm(p)+'</h3><span>'+t('k1.'+p.k)+'</span></div><b class="num">'+money(p.p)+'</b></a>'}).join('')+'</div></div></section>'+
  '<section id="sec-house" class="zone-light hist" data-zone="light"><div class="wrap hist-grid"><div class="hist-copy"><span class="eyebrow rv">'+HL.e+'</span><h2 class="rv" style="--d:.08s">'+HL.h+'</h2><p class="lead rv" style="--d:.16s">'+HL.p+'</p></div>'+
    '<ol class="hist-list">'+HL.r.map(function(x,i){return '<li class="rv" style="--d:'+(i*.06)+'s"><b class="num">'+x[0]+'</b><span>'+x[1]+'</span></li>'}).join('')+'</ol></div></section>'+
  '<section class="zone-light" data-zone="light"><div class="services">'+[1,2,3,4,5].map(function(i){return '<div class="service"><b>'+t('s'+i)+'</b><span>'+t('s'+i+'p')+'</span></div>'}).join('')+'</div></section>'+
  footer()+'</div>';
  app.innerHTML=h; initJourney();
}

/* ---------- landing: you compose, the page reacts ---------- */
var LQ={
 en:{q:['What are you drawn to?','How should it feel?','Who is it for?'],eye:'Find your scent',w_e:'Makkah, since 1852',w_h:'Enter the world of<br>Abdul Samad Al Qurashi',w_p:'Every presence deserves its scent.',hint:'Move. Click. Stir.',skip:'Enter the boutique',world:'Your world',
  a:[[['oud','Oud'],['musk','Musk'],['floral','Rose'],['amber','Amber'],['spicy','Saffron'],['woody','Sandalwood'],['fresh','Citrus'],['sweet','Vanilla'],['smoke','Bakhoor']],[['1','A whisper'],['2','A presence'],['3','A statement']],[['w','For her'],['m','For him'],['u','For anyone'],['gift','A gift']]]},
 ar:{q:['أي رائحة تحب؟','كيف تحب عطرك؟','لمن العطر؟'],eye:'اكتشف عطرك',w_e:'مكة المكرمة، منذ 1852',w_h:'مرحباً بك في عالم<br>عبدالصمد القرشي',w_p:'لكل حضورٍ عطرٌ يليق به.',hint:'حرّك. اضغط. امزج.',skip:'ادخل المتجر',world:'اخترنا لك',
  a:[[['oud','العود'],['musk','المسك'],['floral','الورد'],['amber','العنبر'],['spicy','الزعفران'],['woody','الصندل'],['fresh','الحمضيات'],['sweet','الفانيليا'],['smoke','البخور']],[['1','خفيف وهادئ'],['2','متوسط'],['3','قوي وفوّاح']],[['w','لها'],['m','له'],['u','للجنسين'],['gift','هدية']]]}};
var LCOL={oud:[.62,.26,.09],musk:[.72,.72,.86],floral:[.9,.34,.48],amber:[1,.62,.14],spicy:[.95,.3,.08],woody:[.72,.56,.34],fresh:[.34,.74,.5],sweet:[1,.74,.56],smoke:[.62,.62,.72],'1':[.7,.74,.9],'2':[.84,.71,.5],'3':[.95,.5,.16],w:[.9,.5,.6],m:[.36,.44,.86],u:[.84,.71,.5],gift:[.95,.74,.3]};
var WPROF={"musk-abdul-samad":[{"musk":3,"floral":1,"fresh":1},[2,3,2],{"w":2,"m":2,"u":3,"gift":2}],"qurashi-blend":[{"spicy":3,"floral":2,"amber":2,"woody":2},[1,3,2],{"w":2,"m":2,"u":3,"gift":3}],"dehn-oud":[{"oud":3,"woody":3,"smoke":1},[1,3,2],{"w":1,"m":2,"u":3,"gift":2}],"safari":[{"fresh":3,"woody":2,"amber":2},[2,3,1],{"w":1,"m":3,"u":2,"gift":2}],"star":[{"floral":3,"amber":2,"fresh":2,"sweet":1},[1,2,3],{"w":3,"m":2,"u":1,"gift":3}],"oudacity":[{"oud":3,"spicy":2,"woody":2,"amber":1},[0,1,3],{"w":1,"m":3,"u":2,"gift":1}],"body-oud":[{"oud":2,"amber":3,"sweet":1,"spicy":1,"musk":1},[2,3,1],{"w":3,"m":1,"u":2,"gift":3}],"viva":[{"sweet":3,"fresh":2,"floral":1},[3,2,1],{"w":3,"m":1,"u":2,"gift":2}],"musk":[{"musk":3,"fresh":2,"sweet":1},[3,1,0],{"w":3,"m":1,"u":2,"gift":1}],"rannat-khilkhal":[{"floral":3,"musk":2,"woody":1},[2,3,1],{"w":3,"m":0,"u":2,"gift":2}],"royal-blends":[{"oud":3,"amber":3,"spicy":2},[0,1,3],{"w":2,"m":2,"u":3,"gift":3}],"taif-rose":[{"floral":3},[1,2,3],{"w":3,"m":1,"u":3,"gift":2}],"perfumery":[{"fresh":3,"woody":2,"smoke":2,"amber":1},[2,2,1],{"w":2,"m":2,"u":3,"gift":1}],"bakhoor":[{"smoke":3,"oud":2},[1,2,3],{"w":2,"m":2,"u":3,"gift":3}]}, NFAM={sweet:['amber'],smoke:['oud','woody']};
var SAND3=[.84,.71,.5], lRaf=0, PICK=null;
var TIERS=[['t1',['musk-abdul-samad','qurashi-blend','rannat-khilkhal','royal-blends']],['t2',['musk','dehn-oud','taif-rose']],['t3',['safari','star','oudacity','body-oud','viva','perfumery']],['t4',['bakhoor','gifts','care-home']]];
var TINT={'musk-abdul-samad':'#5a57b8','qurashi-blend':'#b8862f','rannat-khilkhal':'#6f5fb0','royal-blends':'#1f2a55','musk':'#9fb4d6','dehn-oud':'#5a3a22','taif-rose':'#e58aa6','safari':'#4f6b4a','star':'#1f2a55','oudacity':'#5b3f6e','body-oud':'#7a2f3a','viva':'#e7a0b8','perfumery':'#2f7c7a','bakhoor':'#8a5a3a','gifts':'#7b5fc0','care-home':'#9ea3b3','white-friday':'#232148'};
var WT={en:{enter:'Enter',wf_e:'Limited time',wf_b:'See the offers',t1:'House signatures',t2:'By material',t3:'Perfume worlds',t4:'Gifts and home',h:'The boutique',p:'Sixteen worlds. Enter one.',pick:'Chosen for you',next:'Next world',all:'All',line:'There’s musk. And there’s Abdul Samad.',kv:'Key visual',back:'All worlds',maison:'La Maison',find:'Find your scent',bout:'Boutique'},
        ar:{enter:'تسوّق الآن',wf_e:'لفترة محدودة',wf_b:'تسوّق العروض',t1:'مجموعات الدار',t2:'حسب المكوّن',t3:'مجموعات العطور',t4:'الهدايا والمنزل',h:'المتجر',p:'ست عشرة مجموعة، اختر ما يناسبك.',pick:'اخترنا لك',next:'المجموعة التالية',all:'الكل',line:'في مسك… وفي مسك عبدالصمد',kv:'الصورة الرئيسية',back:'كل المجموعات',maison:'قصتنا',find:'اكتشف عطرك',bout:'المتجر'}};
function worldItems(slug){return P.filter(function(p){return p.c.indexOf(slug)>-1})}
function worldRep(slug){var it=worldItems(slug); return it.filter(function(p){return p.img.length&&p.k!=='set'}).sort(function(a,b){return b.rc-a.rc})[0]||it[0]}
var NICO={
 oud:'<path d="M26 66V46a24 24 0 0 1 48 0V66"/><path d="M38 66V48a12 12 0 0 1 24 0V66"/><path d="M50 50V74"/>',
 musk:'<circle cx="50" cy="50" r="24"/><circle cx="50" cy="50" r="12"/><path d="M50 46V54"/>',
 floral:'<path d="M28 30H72V70H38V42H60V58H49"/>',
 amber:'<path d="M50 22L74 50L50 78L26 50Z"/><path d="M50 38L60 50L50 62L40 50Z"/>',
 spicy:'<path d="M34 26V52L50 72L66 52V26"/><path d="M50 26V72"/>',
 woody:'<path d="M30 36V64"/><path d="M40 28V72"/><path d="M50 26V74"/><path d="M60 28V72"/><path d="M70 36V64"/>',
 fresh:'<circle cx="50" cy="50" r="25"/><path d="M50 25V75"/><path d="M28.3 37.5L71.7 62.5"/><path d="M28.3 62.5L71.7 37.5"/>',
 sweet:'<path d="M50 76V44"/><path d="M50 52C50 36 40 28 28 28"/><path d="M50 52C50 36 60 28 72 28"/><path d="M50 66C50 56 42 50 32 50"/><path d="M50 66C50 56 58 50 68 50"/>',
 smoke:'<path d="M34 76H66"/><path d="M50 68C50 58 38 56 38 46C38 36 62 38 62 28C62 22 56 20 50 20"/>'};
function noteIco(k){return NICO[k]?'<svg class="l-ico" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45"/>'+NICO[k]+'</svg>':''}
function landing(find){
 var L=LQ[lang];
 app.innerHTML='<section class="view land zone-dark" id="land" data-zone="dark"><canvas id="lfx" aria-hidden="true"></canvas><div class="l-words" id="lWords"></div>'+
  '<div class="l-ring" id="lRing"><i></i></div><div class="l-dots" id="lDots"></div><div class="l-q" id="lQ"><span class="l-eye" id="lStep"></span><h1 id="lH"></h1><div class="l-prog" id="lProg"><i></i><i></i><i></i></div></div>'+
  '<div class="l-wel" id="lWel">'+emblemSvg('l-emb')+'<span class="l-eye">'+L.w_e+'</span><h1>'+L.w_h+'</h1><p>'+L.w_p+'</p><div class="l-cta"><button id="lFind" class="l-btn solid">'+L.eye+'</button><a class="l-btn" href="#boutique">'+L.skip+'</a></div></div>'+
  '<a class="l-skip" href="#boutique">'+L.skip+'</a><div class="l-white" id="lWhite"></div><i class="l-cur" id="lCur"></i></section>';
 cancelAnimationFrame(lRaf);
 var sec=$('#land'), cv=$('#lfx'), box=$('#lWords'), hq=$('#lH'), st=$('#lStep'), cur=$('#lCur'), ring=$('#lRing'), dots=$('#lDots'), dotEls=[], fl=null;
 try{fl=window.ASQFluid?window.ASQFluid(cv):null}catch(e){fl=null}
 if(!fl) sec.classList.add('nofx');
 var q=0, ans={}, pal=[[.7,.44,.12],[.3,.24,.74],[.5,.14,.34]], words=[], hov=null, pickW=null, ts=1, wt=0, last=0, W=0,H=0, mx=.5,my=.5,pmx=.5,pmy=.5, moved=false, busy=false, done=false;
 function size(){W=sec.clientWidth;H=sec.clientHeight} size(); window.addEventListener('resize',size);
 function ask(i){ q=i; busy=false; hov=null; pickW=null; if(fl) fl.vd=.9; st.textContent=L.eye; $$('#lProg i').forEach(function(e,k){e.className=k<i?'done':(k===i?'on':'')}); hq.textContent=L.q[i]; $('#lQ').classList.remove('out'); void $('#lQ').offsetWidth; $('#lQ').classList.add('in');
  box.setAttribute('data-n',L.a[i].length); box.innerHTML=L.a[i].map(function(a){return '<button class="l-w" data-v="'+a[0]+'">'+noteIco(a[0])+'<span>'+a[1]+'</span></button>'}).join('');
  words=$$('.l-w',box).map(function(el,k,arr){return {el:el,v:el.getAttribute('data-v'),a:k/arr.length*6.2832-1.5708+(arr.length%2?0:.35),ph:k*1.7,x:0,y:0}});
  dots.innerHTML=words.map(function(){return '<i></i>'}).join(''); dotEls=$$('i',dots); setTimeout(function(){box.classList.add('in'); dots.classList.add('in')},60); }
 function uv(w){return [w.x/W,1-w.y/H]}
 function burst(w){ if(!fl) return; var c=LCOL[w.v]||SAND3,p=uv(w); for(var k=0;k<14;k++){var an=k/14*6.2832; fl.splat(p[0]+Math.cos(an)*.03,p[1]+Math.sin(an)*.03,-Math.sin(an)*260+Math.cos(an)*30,Math.cos(an)*260+Math.sin(an)*30,[c[0]*.04,c[1]*.04,c[2]*.04],.004)} }
 function choose(w){ if(busy) return; busy=true; ans[q]=w.v; pal.push(LCOL[w.v]||SAND3); if(pal.length>3) pal.shift(); if(fl) fl.vd=5; burst(w); pickW=w;
  words.forEach(function(o){o.el.classList.toggle('picked',o===w); o.el.classList.toggle('gone',o!==w)}); $('#lQ').classList.add('out');
  setTimeout(function(){ box.classList.remove('in'); dots.classList.remove('in'); setTimeout(function(){ if(q<2) ask(q+1); else finish() },520) },760); }
 function finish(){ done=true; var note=ans[0], fi=(+(ans[1]||2))-1, wh=ans[2]||'u';
  A={who:(wh==='gift'?'u':wh),fam:NFAM[note]||[note],form:'any',pres:ans[1]||'2',when:wh==='gift'?'gift':'eve',budget:'any'}; RES=null; compute();
  var best=-1, slug=null; Object.keys(WPROF).forEach(function(k){var v=WPROF[k], n=v[0][note]||0; if(!n||!worldItems(k).length) return; var s=n*1.8+v[1][fi]+(v[2][wh]||0)*.9; if(s>best){best=s;slug=k}});
  if(!slug){location.hash='#boutique';return}
  var cand=worldItems(slug).filter(function(p){return p.img.length&&!p.oos}), inW=cand.map(function(p){return {p:p,s:score(p)}}).filter(function(x){return x.s>=0}).sort(function(a,b){return b.s-a.s}).slice(0,3).map(function(x){return x.p.id});
  if(inW.length<3){cand.slice().sort(function(a,b){return b.rc-a.rc}).forEach(function(p){if(inW.length<3&&inW.indexOf(p.id)<0) inW.push(p.id)})}
  PICK={slug:slug,ids:inW}; gcEv('finder-completed','Finder completed: '+slug);
  sec.classList.add('res'); st.textContent=L.world; hq.textContent=collName(slug); box.innerHTML=''; $('#lQ').classList.remove('out'); void $('#lQ').offsetWidth; $('#lQ').classList.add('in');
  if(fl){var c=pal[pal.length-1]; for(var k=0;k<18;k++){var an=k/18*6.2832; fl.splat(.5+Math.cos(an)*.02,.5+Math.sin(an)*.02,Math.cos(an)*120,Math.sin(an)*120,[c[0]*.3,c[1]*.3,c[2]*.3],.008)}}
  setTimeout(function(){ $('#lWhite').classList.add('on'); var t0=performance.now(); (function wf(now){var k=Math.min(1,(now-t0)/900); if(fl) fl.white=k*k; if(k<1) requestAnimationFrame(wf)})(t0); setTimeout(function(){location.hash='#w-'+slug},reduce?50:980) },reduce?300:1700); }
 sec.addEventListener('selectstart',function(e){e.preventDefault()}); sec.addEventListener('contextmenu',function(e){e.preventDefault()}); sec.addEventListener('dblclick',function(e){e.preventDefault(); var s=window.getSelection&&window.getSelection(); if(s&&s.removeAllRanges) s.removeAllRanges()});
 sec.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse') return; var r=sec.getBoundingClientRect(); mx=pmx=(e.clientX-r.left)/W; my=pmy=(e.clientY-r.top)/H; moved=false});
 sec.addEventListener('pointermove',function(e){var r=sec.getBoundingClientRect(); mx=(e.clientX-r.left)/W; my=(e.clientY-r.top)/H; moved=true; if(e.pointerType!=='mouse') return; cur.style.transform='translate('+(e.clientX-r.left)+'px,'+(e.clientY-r.top)+'px)'; cur.classList.add('on')});
 sec.addEventListener('pointerleave',function(){cur.classList.remove('on')});
 box.addEventListener('pointerover',function(e){var b=e.target.closest('.l-w'); if(!b||busy) return; hov=words.filter(function(o){return o.el===b})[0]||null; box.classList.add('hold'); words.forEach(function(o){o.el.classList.toggle('hot',o===hov)}); cur.classList.add('big')});
 box.addEventListener('pointerout',function(e){var b=e.target.closest('.l-w'); if(!b) return; hov=null; box.classList.remove('hold'); words.forEach(function(o){o.el.classList.remove('hot')}); cur.classList.remove('big')});
 box.addEventListener('click',function(e){var b=e.target.closest('.l-w'); if(!b) return; var w=words.filter(function(o){return o.el===b})[0]; if(w) choose(w)});
 function frame(now){
  if(!document.body.contains(sec)){window.removeEventListener('resize',size);return}
  lRaf=requestAnimationFrame(frame);
  var dt=Math.min(.033,(now-(last||now))/1000); last=now; ts+=(((hov&&!busy)?.05:1)-ts)*.12; wt+=dt*ts*.7;
  var port=W<H, rx=port?W*.33:Math.min(W*.36,720), ry=port?H*.31:Math.min(H*.34,370), cx=W/2, cy=H/2;
  var pn=words.length, pc=pn>4?3:(pn===4?2:1), pr=Math.ceil(pn/pc), pt=H*.34, pb=H*.86;
  for(var i=0;i<words.length;i++){var w=words[i], an=w.a+wt*.05; if(port){var gc=i%pc, gr=Math.floor(i/pc), rh=Math.min((pb-pt)/pr,pc===3?W*.3:(pc===2?W*.34:96)), g0=(pt+pb)/2-rh*pr/2; w.x=pc===1?W*.5:W*(pc===3?[.2,.5,.8]:[.3,.7])[gc]; w.y=g0+(gr+.5)*rh+Math.sin(wt*.6)*4} else { w.x=cx+Math.cos(an)*rx*(1+.05*Math.sin(wt*.31+w.ph)); w.y=cy+Math.sin(an)*ry*(1+.05*Math.cos(wt*.27+w.ph))+Math.sin(wt*.6+w.ph)*9 } w.el.style.transform='translate3d('+w.x.toFixed(1)+'px,'+w.y.toFixed(1)+'px,0) translate(-50%,-50%)'; var de=dotEls[i]; if(de){de.style.transform='translate3d('+(cx+Math.cos(an)*rx*.74).toFixed(1)+'px,'+(cy+Math.sin(an)*ry*.74).toFixed(1)+'px,0)'; de.className=(w===hov?'hot':'')}}
  ring.style.width=(rx*1.48)+'px'; ring.style.height=(ry*1.48)+'px'; ring.style.transform='translate(-50%,-50%)';
  if(fl){
   for(var k=0;k<3;k++){var c=pal[k%pal.length], ex=.5+.38*Math.cos(wt*.13+k*2.1), ey=.5+.3*Math.sin(wt*.17+k*1.7), vx=-Math.sin(wt*.13+k*2.1)*60, vy=Math.cos(wt*.17+k*1.7)*60, g=dt*ts*.3; fl.splat(ex,ey,vx*dt*ts*3,vy*dt*ts*3,[c[0]*g,c[1]*g,c[2]*g],.008)}
   if(moved){var dx=mx-pmx, dy=my-pmy, sp=Math.sqrt(dx*dx+dy*dy); if(sp>0){var c2=pal[pal.length-1], g2=Math.min(.09,sp*2.2); fl.splat(mx,1-my,dx*1500,-dy*1500,[c2[0]*g2,c2[1]*g2,c2[2]*g2],.0016)} pmx=mx;pmy=my;moved=false}
   if(hov&&!busy){var hc=LCOL[hov.v]||SAND3,p=uv(hov),sw=now*.004; fl.splat(p[0],p[1],Math.cos(sw)*30,Math.sin(sw)*30,[hc[0]*.018,hc[1]*.018,hc[2]*.018],.004)}
   if(pickW&&!done){var kc=LCOL[pickW.v]||SAND3,kp=uv(pickW); var ka=now*.003; fl.splat(kp[0]+Math.cos(ka)*.03,kp[1]+Math.sin(ka)*.03,-Math.sin(ka)*60,Math.cos(ka)*60,[kc[0]*.01,kc[1]*.01,kc[2]*.01],.005)}
   if(embEl&&sec.classList.contains('wel')){var er=embEl.getBoundingClientRect(), sr=sec.getBoundingClientRect(); if(er.width){var gx=(er.left+er.width/2-sr.left)/sr.width, gy=1-(er.top+er.height/2-sr.top)/sr.height, ga=now*.0011, gg=dt*EMB_G; fl.splat(gx+Math.cos(ga*1.7)*.004,gy+Math.sin(ga*2.3)*.004,Math.cos(ga*.8)*EMB_V,Math.sin(ga*.8)*EMB_V+EMB_V*.35,[.95*gg,.62*gg,.16*gg],EMB_R)}}
   fl.step(dt*.5*(.12+.88*ts));
  }
 }
 var wel=$('#lWel'), embEl=wel&&wel.querySelector('.l-emb'), EMB_G=.3, EMB_V=5, EMB_R=.0014;
 function begin(){ sec.classList.remove('wel'); wel.classList.add('out'); setTimeout(function(){wel.style.display='none'; ask(0)},reduce?0:900) }
 $('#lFind').addEventListener('click',begin);
 sec.addEventListener('pointerover',function(e){if(e.target.closest('.l-btn,.l-skip')) cur.classList.add('big')});
 sec.addEventListener('pointerout',function(e){if(e.target.closest('.l-btn,.l-skip')) cur.classList.remove('big')});
 if(find){wel.style.display='none'; ask(0)} else sec.classList.add('wel');
 lRaf=requestAnimationFrame(frame);
}

/* ---------- boutique: one world at a time ---------- */
var FOC={'bakhoor':[50,100],'body-oud':[48,96],'care-home':[50,100],'dehn-oud':[6,56],'gifts':[0,56],'musk':[0,44],'musk-abdul-samad':[6,58],'oudacity':[2,52],'perfumery':[4,52],'qurashi-blend':[52,98],'rannat-khilkhal':[6,56],'royal-blends':[52,100],'safari':[14,70],'star':[47,95],'taif-rose':[46,100],'viva':[0,66],'white-friday':[0,62]};
function kvM(slug){var f=FOC[slug]||[25,75], w=(f[1]-f[0])/100; return '--ma:'+(w*21/9).toFixed(3)+';--mp:'+(w>=1?50:f[0]/(1-w)).toFixed(1)+'%'}
function worldTile(slug,i,arr){var it=worldItems(slug), kv=KV[slug], L=WT[lang], full=arr.length%2===1&&i===0; return '<a class="wt rv'+(full?' full':'')+'" style="--d:'+(i*.06)+'s" href="#w-'+slug+'"><div class="wt-img" style="'+kvM(slug)+'"><img loading="lazy" src="kv/'+slug+'.webp" alt="" style="--mx:'+kv[2]+'%"><span class="wt-go">'+L.enter+'</span></div><div class="wt-meta"><h3>'+collName(slug)+'</h3><p>'+((KVL[lang]||KVL.en)[slug]||L.line)+'</p><span class="num">'+it.length+' '+t('creations')+'</span></div></a>'}
function boutique(){
 var L=WT[lang];
 app.innerHTML='<div class="view zone-light" data-zone="light"><div class="page-top"><span class="eyebrow">'+L.p+'</span><h1>'+L.h+'</h1></div>'+
  '<a class="wf rv" href="#w-white-friday"><img src="kv/white-friday.webp" alt="" style="'+kvM('white-friday')+'"><div class="wf-copy"><span class="eyebrow">'+L.wf_e+'</span><h2>'+collName('white-friday')+'</h2><p>'+(KVL[lang]||KVL.en)['white-friday']+'</p><em class="wnext-go">'+L.wf_b+'</em></div></a>'+
  TIERS.map(function(tr){return '<section class="tier-sec"><div class="tier-h"><span>'+L[tr[0]]+'</span><i></i></div><div class="wgrid n'+tr[1].length+'">'+tr[1].map(worldTile).join('')+'</div></section>'}).join('')+
  '<section class="zone-light"><div class="services">'+[1,2,3,4,5].map(function(i){return '<div class="service"><b>'+t('s'+i)+'</b><span>'+t('s'+i+'p')+'</span></div>'}).join('')+'</div></section></div>'+footer();
}
var WK='';
var KV={'musk-abdul-samad':['r','ink',30],'qurashi-blend':['l','ink',80],'rannat-khilkhal':['r','ink',22],'royal-blends':['l','white',78],'musk':['r','ink',24],'dehn-oud':['r','ink',16],'taif-rose':['l','ink',80],'safari':['r','ink',20],'star':['l','white',72],'oudacity':['r','white',20],'body-oud':['l','ink',80],'viva':['r','ink',22,68],'perfumery':['r','ink',22,60],'bakhoor':['l','ink',80],'gifts':['r','ink',22],'care-home':['l','ink',80],'white-friday':['r','ink',24,70]};
var WORDER={'viva':[50,47,48,51,49,52,53,54,96,97,279,80]};
var KVL={en:{'qurashi-blend':'The house blend, in three lights.','rannat-khilkhal':'Perfume, oil and musk, under one name.','royal-blends':'Composed for kings, and named for them.','musk':'Every musk of the house, in one place.','dehn-oud':'Pure oud oil and the woods, measured by the tola.','taif-rose':'Picked at dawn in the mountains of Taif.','safari':'Made for open air.','star':'Stars for the night.','oudacity':'Oud, said out loud.','body-oud':'Oud that sits close to the skin.','viva':'Dessert first.','perfumery':'Single ideas, bottled.','bakhoor':'For the mabkhara, and for the guests.','gifts':'Already wrapped.','care-home':'The house scent, on hair and linen.','white-friday':'Everything here is SAR 99.'},
 ar:{'qurashi-blend':'خلطة القرشي في ثلاثة عطور.','rannat-khilkhal':'عطر ودهن ومسك باسم واحد.','royal-blends':'خلطات ملكية فاخرة.','musk':'كل أنواع المسك في مكان واحد.','dehn-oud':'دهن العود الأصيل وأجود الأخشاب.','taif-rose':'ورد طائفي من جبال الطائف.','safari':'عطور للرحلات والهواء الطلق.','star':'عطور تناسب المساء.','oudacity':'عود قوي وجريء.','body-oud':'عود ناعم على البشرة.','viva':'ترى مو للأكل.','perfumery':'عطور مميزة من الدار.','bakhoor':'بخور ومعمول للبيت والضيوف.','gifts':'هدايا جاهزة للإهداء.','care-home':'عطور للشعر والبيت.','white-friday':'كل منتجات العرض بـ 99 ريالاً.'}};
function world(slug){
 var L=WT[lang], it=worldItems(slug); if(!it.length){location.hash='#boutique';return}
 var order=[].concat.apply([],TIERS.map(function(x){return x[1]})), nx=order[(order.indexOf(slug)+1)%order.length], rep=worldRep(slug), kv=KV[slug];
 var kinds=KINDS.filter(function(k){return it.some(function(p){return p.k===k})}); if(kinds.indexOf(WK)<0) WK='';
 var list=reps(it.filter(function(p){return !WK||p.k===WK}).sort(function(a,b){var o=WORDER[slug]; if(o){var x=o.indexOf(a.n), y=o.indexOf(b.n); if(x<0)x=99; if(y<0)y=99; if(x!==y) return x-y} return (a.oos-b.oos)||(b.rc-a.rc)}));
 var picks=(PICK&&PICK.slug===slug?PICK.ids:[]).map(function(i){return byId[i]}).filter(Boolean);
 app.innerHTML='<div class="view zone-light" data-zone="light">'+
  (kv?'<section class="wh kv w-'+slug+' tone-'+kv[1]+'" data-zone="light"><img id="kvImg" src="kv/'+slug+'.webp" alt="" style="--mx:'+kv[2]+'%;'+kvM(slug)+'"><div class="wh-copy side-'+kv[0]+'"'+(kv[3]?' style="--cl:'+kv[3]+'%"':'')+'><span class="eyebrow">'+t('col.eyebrow')+'</span><h1>'+collName(slug)+'</h1><p>'+((KVL[lang]||KVL.en)[slug]||L.line)+'</p></div></section>'
   :'<section class="wh plain" style="--tint:'+TINT[slug]+'"><div class="wh-copy"><span class="eyebrow">'+t('col.eyebrow')+'</span><h1>'+collName(slug)+'</h1><span class="num wh-n">'+it.length+' '+t('creations')+'</span></div>'+(rep&&img(rep)?'<div class="wh-art"><img src="'+img(rep)+'" alt=""></div>':'')+'</section>')+
  (picks.length?'<section class="picks"><div class="tier-h"><span>'+L.pick+'</span><i></i></div><div class="grid g3">'+picks.map(function(p){return card(p)}).join('')+'</div></section>':'')+
  '<div class="wlist"><div class="wbar"><a class="link" href="#boutique">'+L.back+'</a>'+(kinds.length>1?'<div class="wsw">'+['',].concat(kinds).map(function(k){return '<button data-wk="'+k+'" aria-pressed="'+(WK===k)+'">'+(k?t('k.'+k):L.all)+'</button>'}).join('')+'</div>':'<span></span>')+'<span class="num wcount">'+list.length+' '+t('results')+'</span></div>'+
  '<div class="grid">'+list.map(function(p){return card(p)}).join('')+'</div></div>'+
  '<div class="wnext" id="wNext" data-href="#w-'+nx+'" style="--tint:'+TINT[nx]+'"><canvas id="nfx" aria-hidden="true"></canvas><span>'+L.next+'</span><h2>'+collName(nx)+'</h2><p>'+((KVL[lang]||KVL.en)[nx]||L.line)+'</p><a class="wnext-go" href="#w-'+nx+'">'+L.enter+'</a></div></div>'+footer();
 initNext(nx);
}
var nRaf=0, nFl=null, NPAL={'viva':['#f08fb4','#b79be8','#f7a531','#86c063'],'star':['#1f2a55','#c9a45c','#8a8fa8'],'incense':['#8d8a94','#e9a9b6','#c9c6cf'],'musk':['#bcd3e6','#e7a9b6','#d8d4dc'],'taif-rose':['#f2a3bb','#f7c9d6','#d9d6de'],'royal-blends':['#1f2a55','#c9a45c','#7a2f3a'],'perfumery':['#2f8f8a','#7a9a3a','#c9a93a'],'safari':['#d8b98a','#4f6b4a','#9fb6c9'],'musk-abdul-samad':['#5a57b8','#a9a7e0','#c9c6d6']};
function hex3(h){return [parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255]}
function initNext(nx){
 cancelAnimationFrame(nRaf); if(nFl&&nFl.kill){try{nFl.kill()}catch(e){}} nFl=null;
 var sec=$('#wNext'), cv=$('#nfx'); if(!sec||!cv||reduce) return;
 var fl=null; try{fl=window.ASQFluid?window.ASQFluid(cv):null}catch(e){fl=null}
 if(!fl){sec.classList.add('nofx');return}
 nFl=fl; fl.light=1; fl.vort=12; fl.vd=.8; fl.dd=.45; sec.classList.add('fx');
 var pal=(NPAL[nx]||[TINT[nx],'#b9b6c2','#d9d6de']).map(hex3), W=1,H=1, mx=.5,my=.5,pmx=.5,pmy=.5, moved=false, vis=false, last=0, wt=Math.random()*40, over=false;
 function size(){W=sec.clientWidth||1;H=sec.clientHeight||1} size();
 var io=('IntersectionObserver' in window)?new IntersectionObserver(function(en){vis=en[0].isIntersecting},{rootMargin:'120px'}):null; if(io) io.observe(sec); else vis=true;
 sec.addEventListener('pointermove',function(e){var r=sec.getBoundingClientRect(); W=r.width;H=r.height; mx=(e.clientX-r.left)/W; my=(e.clientY-r.top)/H; if(!over){pmx=mx;pmy=my;over=true} moved=true});
 sec.addEventListener('pointerleave',function(){over=false});
 var ptype='mouse'; sec.addEventListener('pointerdown',function(e){ptype=e.pointerType||'mouse'});
 function puff(x,y){for(var k=0;k<18;k++){var an=k/18*6.2832+wt, c=pal[k%pal.length]; fl.splat(x+Math.cos(an)*.012,y+Math.sin(an)*.012*W/H,Math.cos(an)*190-Math.sin(an)*90,Math.sin(an)*190+Math.cos(an)*90,[c[0]*.11,c[1]*.11,c[2]*.11],.0032)}}
 sec.addEventListener('click',function(e){ if(e.target.closest('.wnext-go')) return; if(ptype==='mouse'){location.hash=sec.getAttribute('data-href');return} var r=sec.getBoundingClientRect(); puff((e.clientX-r.left)/r.width,1-(e.clientY-r.top)/r.height)});
 sec.addEventListener('touchstart',function(e){var r=sec.getBoundingClientRect(), c=e.touches[0]; W=r.width;H=r.height; mx=pmx=(c.clientX-r.left)/W; my=pmy=(c.clientY-r.top)/H; over=true; moved=false},{passive:true});
 sec.addEventListener('touchmove',function(e){var r=sec.getBoundingClientRect(), c=e.touches[0]; W=r.width;H=r.height; mx=(c.clientX-r.left)/W; my=(c.clientY-r.top)/H; moved=true},{passive:true});
 function frame(now){
  if(!document.body.contains(sec)){if(io) io.disconnect(); return}
  nRaf=requestAnimationFrame(frame);
  var dt=Math.min(.033,(now-(last||now))/1000); last=now; if(!vis) return; wt+=dt;
  for(var k=0;k<pal.length;k++){var c=pal[k], ph=k*6.2832/pal.length, ex=.5+.36*Math.cos(wt*.11+ph), ey=.5+.3*Math.sin(wt*.15+ph*1.3), g=dt*.42; fl.splat(ex,ey,-Math.sin(wt*.11+ph)*dt*260,Math.cos(wt*.15+ph*1.3)*dt*260,[c[0]*g,c[1]*g,c[2]*g],.01)}
  if(moved){var dx=mx-pmx, dy=my-pmy, sp=Math.sqrt(dx*dx+dy*dy); if(sp>0){var c2=pal[Math.floor(wt*.5)%pal.length], g2=Math.min(.16,sp*3); fl.splat(mx,1-my,dx*2600,-dy*2600,[c2[0]*g2,c2[1]*g2,c2[2]*g2],.0022)} pmx=mx;pmy=my;moved=false}
  fl.step(dt);
 }
 nRaf=requestAnimationFrame(frame);
}
var MS={"en": {"e": "La Maison", "h": "From a single drop<br>to the world", "p": "Every house has a beginning. Ours is small enough to sit on the tip of a glass rod.", "s": "Scroll", "c": [["1852", "Makkah", "It begins with oud and amber.", "In 1852 the Al Qurashi family starts trading oud and amber in Makkah, a city the whole world passes through. Pilgrims arrive from every direction, and they carry the scent home with them.", "ms/raw.webp"], ["1932", "The first shop", "A name above the door.", "Sheikh Abdul Samad Al Qurashi opens the family’s first perfume shop in Makkah and begins blending his own. Soon people stop asking for a perfume. They ask for his.", ""], ["The craft", "By hand", "Measured by the drop.", "Oud oil is aged, weighed and blended by hand. A tola is under twelve grams, and a good one can wait years before it is ready. Nothing is hurried here.", "ms/hands.webp"], ["The sons", "One name", "Four sons, one house.", "His four sons each open a perfume house of their own, then bring them back together under their father’s name. That is the Abdul Samad Al Qurashi the world knows.", ""], ["2008", "Outward", "From Makkah to the world.", "The 150th showroom opens on Tahlia Street in Jeddah. Today the house stands in malls and high streets across the Kingdom, the Gulf and beyond. Its home is still Makkah.", ""]], "f1": "And it lands where it always has.", "f2": "On skin.", "b1": "Find your scent", "b2": "Enter the boutique"}, "ar": {"e": "قصتنا", "h": "من قطرة واحدة<br>إلى العالم", "p": "كل دار عريقة لها بداية. بدايتنا كانت قطرة عود.", "s": "اقرأ القصة", "c": [["1852", "مكة المكرمة", "البداية: عود وعنبر", "في عام 1852 بدأت عائلة القرشي تجارة العود والعنبر في مكة المكرمة. كان الحجاج يأتون من كل مكان، ويعودون إلى بلادهم ومعهم عطر من مكة.", "ms/raw.webp"], ["1932", "المتجر الأول", "أول متجر باسم العائلة", "افتتح الشيخ عبدالصمد القرشي أول متجر للعائلة في مكة المكرمة، وكان يصنع خلطاته بنفسه. ومع الوقت صار الناس يأتون إليه بالاسم ليشتروا عطوره.", ""], ["الصنعة", "عمل يدوي", "عطر يُقاس بالقطرة", "يُعتَّق دهن العود ثم يُوزن ويُمزج باليد. التولة أقل من 12 غراماً، وأفضل الأنواع يحتاج سنوات حتى يجهز. لا شيء هنا يُصنع على عجل.", "ms/hands.webp"], ["الأبناء", "اسم واحد", "أربعة أبناء ودار واحدة", "سار الأبناء الأربعة على طريق والدهم، وافتتح كل واحد منهم متجره للعطور. ثم اجتمعوا من جديد تحت اسم والدهم، وهكذا بدأت عبدالصمد القرشي التي نعرفها اليوم.", ""], ["2008", "إلى العالم", "من مكة المكرمة إلى العالم", "في عام 2008 افتتحت الدار معرضها رقم 150 في شارع التحلية بجدة. واليوم لها فروع في أهم المراكز والشوارع التجارية في المملكة والخليج وخارجهما، وتبقى مكة المكرمة بيتها الأول.", ""]], "f1": "وتنتهي الرحلة في مكانها الطبيعي", "f2": "على بشرتك", "b1": "اكتشف عطرك", "b2": "ادخل المتجر"}};
var msRaf=0, msFl=null;
function maison(){
 var M=MS[lang];
 app.innerHTML='<div class="view ms" id="ms"><section class="ms-hero zone-dark" data-zone="dark"><span class="eyebrow">'+M.e+'</span><h1>'+M.h+'</h1><p>'+M.p+'</p><span class="ms-scroll">'+M.s+'</span></section>'+
  '<div class="ms-body zone-light" data-zone="light" id="msBody"><div class="ms-fx"><canvas id="msFx" aria-hidden="true"></canvas></div><i class="ms-line"></i>'+
  M.c.map(function(c,i){return '<section class="ms-ch'+(i%2?' alt':'')+(c[4]?' has-img':'')+'"><i class="ms-node"></i><div class="ms-year"><b>'+c[0]+'</b><span>'+c[1]+'</span></div><div class="ms-txt"><h2>'+c[2]+'</h2><p>'+c[3]+'</p></div>'+(c[4]?'<figure class="ms-fig"><img loading="lazy" src="'+c[4]+'" alt=""></figure>':'')+'</section>'}).join('')+
  '</div><section class="ms-end zone-dark" data-zone="dark" id="msEnd"><img src="ms/skin.webp" alt=""><i class="ms-land" id="msLand"><b></b><b></b><b></b></i><div class="ms-end-copy"><p>'+M.f1+'</p><h2>'+M.f2+'</h2><div class="l-cta"><a class="l-btn solid" href="#find">'+M.b1+'</a><a class="l-btn" href="#boutique">'+M.b2+'</a></div></div></section>'+
  '<i class="ms-drop" id="msDrop"><svg viewBox="0 0 24 34"><path d="M12 1C12 1 2 15 2 22a10 10 0 0 0 20 0C22 15 12 1 12 1Z"/></svg></i>'+footer()+'</div>';
 initMaison();
}
function initMaison(){
 cancelAnimationFrame(msRaf);
 var root=$('#ms'), drop=$('#msDrop'), hero=$('.ms-hero',root), end=$('#msEnd'), land=$('#msLand'), chs=$$('.ms-ch',root), y=-1, vy=0, far=0, landed=false, t0=performance.now(), eimg=$('img',end), WX=.425, WY=.46;
 function frame(){
  if(!document.body.contains(root)) return; msRaf=requestAnimationFrame(frame);
  var vh=window.innerHeight, rr=root.getBoundingClientRect(), hr=hero.getBoundingClientRect(), er=end.getBoundingClientRect();
  var sw=er.width, sh=er.height, lnEl=root.querySelector('.ms-line'), lx=lnEl?lnEl.getBoundingClientRect().left-rr.left:sw/2, narrow=Math.abs(lx-sw/2)>4, px=sw*.5, py=sh*.47;
  if(eimg.naturalWidth&&narrow){var ar=eimg.naturalWidth/eimg.naturalHeight, rtl=lx>sw/2, wx=rtl?1-WX:WX, dh=sh*.6, dw=dh*ar, need=Math.max(lx/wx,(sw-lx)/(1-wx)); if(dw<need){dw=need;dh=dw/ar} px=lx; py=WY*dh; eimg.style.cssText='width:'+dw.toFixed(1)+'px;height:'+dh.toFixed(1)+'px;inset:auto;left:'+(lx-wx*dw).toFixed(1)+'px;top:0;max-width:none;object-fit:fill;transform:'+(rtl?'scaleX(-1)':'none')+'!important'}
  land.style.left=px.toFixed(1)+'px'; land.style.top=py.toFixed(1)+'px'; end.classList.toggle('side',narrow);
  var start=hr.bottom-rr.top-70, stop=er.top-rr.top+py, target=Math.max(start,Math.min(stop,-rr.top+vh*.5)); if(y<0||performance.now()-t0<700){y=target; far=target} if(-rr.top<vh*.25){far=start; if(y>start){y+=(start-y)*.25}} if(target<far) target=far; else far=target;
  if(eimg.naturalWidth&&!narrow){var sc=Math.max(sw/eimg.naturalWidth,sh/eimg.naturalHeight), dw=eimg.naturalWidth*sc, dh=eimg.naturalHeight*sc, il=Math.max(sw-dw,Math.min(0,sw*.5-WX*dw)), it=Math.max(sh-dh,Math.min(0,sh*.47-WY*dh)); eimg.style.cssText='width:'+dw.toFixed(1)+'px;height:'+dh.toFixed(1)+'px;left:'+il.toFixed(1)+'px;top:'+it.toFixed(1)+'px;inset:auto auto auto auto;left:'+il.toFixed(1)+'px;top:'+it.toFixed(1)+'px;max-width:none;object-fit:fill'}
  if(reduce){y=target} else {var gap=target-y; vy=Math.min(9+Math.max(0,gap-vh*.8)*.06,gap*.03); y+=vy; if(Math.abs(target-y)<.3){y=target;vy=0}}
  var st=Math.max(0,Math.min(1,vy/9)), isLanded=y>=stop-2;
  var dxp=0;
  drop.style.transform='translate3d(calc(-50% + '+dxp.toFixed(1)+'px),'+y.toFixed(1)+'px,0) scale('+(1-Math.abs(st)*.1).toFixed(3)+','+(1+Math.abs(st)*.28).toFixed(3)+')';
  if(isLanded!==landed){landed=isLanded; drop.classList.toggle('landed',landed); land.classList.toggle('on',landed)} if(er.top<vh*.45) end.classList.add('on');
  for(var i=0;i<chs.length;i++){var cr=chs[i].getBoundingClientRect(), ny=cr.top-rr.top+cr.height*.5; if(cr.top<vh*.74) chs[i].classList.add('in'); chs[i].classList.toggle('lit',y>=ny-6)}
 }
 if(reduce) chs.forEach(function(c){c.classList.add('in')});
 if(msFl&&msFl.kill){try{msFl.kill()}catch(e){}} msFl=null;
 var body=$('#msBody'), cv=$('#msFx'), fl=null, MP=[['#c2924f','#e6c07a','#cfccd6'],['#5a57b8','#a9a7e0','#d9d6de'],['#e0a03a','#f2cf8f','#d9d6de'],['#e58aa6','#b79be8','#d9d6de'],['#2f8f8a','#9fb6c9','#d6b67f']].map(function(p){return p.map(hex3)});
 if(!reduce){try{fl=window.ASQFluid?window.ASQFluid(cv):null}catch(e){fl=null}}
 if(fl){ msFl=fl; fl.light=1; fl.vort=8; fl.vd=1.1; fl.dd=.5; body.classList.add('fx');
  var wt=Math.random()*40, lastT=0, mx=.5,my=.5,pmx=.5,pmy=.5,moved=false;
  window.addEventListener('pointermove',function onMv(e){ if(!document.body.contains(body)){window.removeEventListener('pointermove',onMv);return} var r=cv.getBoundingClientRect(); if(!r.width||!r.height) return; mx=(e.clientX-r.left)/r.width; my=(e.clientY-r.top)/r.height; if(my<0||my>1) return; moved=true});
  function msT(e,st){var r=cv.getBoundingClientRect(), c=e.touches[0]; if(!c||!r.width||!r.height) return; var x=(c.clientX-r.left)/r.width, y=(c.clientY-r.top)/r.height; if(y<0||y>1) return; mx=x; my=y; if(st){pmx=x;pmy=y;moved=false} else moved=true}
  window.addEventListener('touchstart',function onTs(e){ if(!document.body.contains(body)){window.removeEventListener('touchstart',onTs);return} msT(e,true)},{passive:true});
  window.addEventListener('touchmove',function onTm(e){ if(!document.body.contains(body)){window.removeEventListener('touchmove',onTm);return} msT(e,false)},{passive:true});
  (function fx(now){ if(!document.body.contains(body)) return; requestAnimationFrame(fx);
   var dt=Math.min(.033,(now-(lastT||now))/1000); lastT=now; var br=body.getBoundingClientRect(), vh=window.innerHeight; if(br.bottom<0||br.top>vh) return; wt+=dt;
   var ci=0, best=1e9; for(var i=0;i<chs.length;i++){var r=chs[i].getBoundingClientRect(), d=Math.abs(r.top+r.height/2-vh/2); if(d<best){best=d;ci=i}}
   var pal=MP[ci%MP.length];
   for(var k=0;k<pal.length;k++){var c=pal[k], ph=k*2.094, ex=.5+.4*Math.cos(wt*.09+ph), ey=.5+.34*Math.sin(wt*.12+ph*1.3), g=dt*.5; fl.splat(ex,ey,-Math.sin(wt*.09+ph)*dt*160,Math.cos(wt*.12+ph*1.3)*dt*160,[c[0]*g,c[1]*g,c[2]*g],.012)}
   if(moved){var dx=mx-pmx, dy=my-pmy, sp=Math.sqrt(dx*dx+dy*dy); if(sp>0){var c2=pal[0], g2=Math.min(.1,sp*2); fl.splat(mx,1-my,dx*1400,-dy*1400,[c2[0]*g2,c2[1]*g2,c2[2]*g2],.002)} pmx=mx;pmy=my;moved=false}
   fl.step(dt*.6);
  })(performance.now()); }
 msRaf=requestAnimationFrame(frame);
}

/* ---------- shop ---------- */
var F={k:'',f:'',g:'',c:'',price:'',sort:'rec',q:'',n:24};
var PR={'1':[0,150],'2':[150,400],'3':[400,1000],'4':[1000,5000],'5':[5000,1e9]};
function filtered(){
  var q=F.q.trim().toLowerCase();
  var l=P.filter(function(p){
    if(F.k&&p.k!==F.k) return false;
    if(F.f&&!((p.f[F.f]||0)>=.2)) return false;
    if(F.g==='w'&&p.g==='m') return false; if(F.g==='m'&&p.g==='w') return false;
    if(F.g&&(p.k==='care'||p.k==='home')) return false;
    if(F.c&&p.c.indexOf(F.c)<0) return false;
    if(F.price){var r=PR[F.price]; if(p.p<r[0]||p.p>=r[1]) return false}
    if(q&&(p.ar+' '+p.en+' '+p.sku).toLowerCase().indexOf(q)<0) return false;
    return true});
  l=reps(l);
  if(F.sort==='low') l.sort(function(a,b){return a.p-b.p}); else if(F.sort==='high') l.sort(function(a,b){return b.p-a.p});
  else if(F.sort==='top') l.sort(function(a,b){return (b.r*Math.log(b.rc+2))-(a.r*Math.log(a.rc+2))});
  else { l.sort(function(a,b){return (a.oos-b.oos)||((b.best?1:0)-(a.best?1:0))||((F.f?(b.f[F.f]||0)-(a.f[F.f]||0):0))||(b.rc-a.rc)});
    if(!F.k&&!q){ var bk={}, order=['perfume','oil','incense','perfume','set','oil','home','care'], out=[], left=l.length, i=0; l.forEach(function(p){(bk[p.k]=bk[p.k]||[]).push(p)});
      while(left>0){ var k=order[i%order.length]; i++; if(bk[k]&&bk[k].length){out.push(bk[k].shift()); left--} else if(i>l.length*9) break } l=out; } }
  return l;
}
function chip(group,val,label){return '<button class="chip" data-f="'+group+'" data-v="'+val+'" aria-pressed="'+(F[group]===val)+'">'+label+'</button>'}
function shop(){
  var title=F.c?collName(F.c):(F.k?t('k.'+F.k):(F.f?t('f.'+F.f):(F.price==='5'?t('priv.eyebrow'):t('shop.h1'))));
  app.innerHTML='<div class="view zone-light" data-zone="light"><div class="page-top"><div class="crumbs"><a href="#home">'+t('nav.home')+'</a><span>/</span><span>'+t('nav.shop')+'</span></div><h1>'+esc(title)+'</h1></div>'+
   '<div class="filters"><div class="frow"><label>'+t('lbl.form')+'</label>'+chip('k','',t('all'))+KINDS.map(function(k){return chip('k',k,t('k.'+k))}).join('')+'</div>'+
   '<div class="frow"><label>'+t('lbl.scent')+'</label>'+chip('f','',t('all'))+FAMS.map(function(f){return chip('f',f,t('f.'+f))}).join('')+'</div>'+
   '<div class="frow">'+chip('g','w',t('forher'))+chip('g','m',t('forhim'))+
     '<select class="fsel" id="fColl" aria-label="'+t('col.eyebrow')+'"><option value="">'+t('anycoll')+'</option>'+COLL.map(function(c){return '<option value="'+c[0]+'"'+(F.c===c[0]?' selected':'')+'>'+(lang==='ar'?c[2]:c[1])+'</option>'}).join('')+'</select>'+
     '<select class="fsel" id="fPrice" aria-label="'+t('anyprice')+'"><option value="">'+t('anyprice')+'</option>'+[1,2,3,4,5].map(function(i){return '<option value="'+i+'"'+(F.price==i?' selected':'')+'>'+t('pr'+i)+'</option>'}).join('')+'</select>'+
     '<select class="fsel" id="fSort" aria-label="Sort">'+['rec','low','high','top'].map(function(s){return '<option value="'+s+'"'+(F.sort===s?' selected':'')+'>'+t('sort.'+s)+'</option>'}).join('')+'</select>'+
     '<input class="fsearch" id="fSearch" type="search" placeholder="'+t('search')+'" value="'+esc(F.q)+'" aria-label="'+t('search')+'"></div></div>'+
   '<div class="shop-meta"><span id="shopCount" class="num"></span></div><div class="grid" id="grid"></div><div class="more" id="moreWrap"></div></div>'+footer();
  drawGrid();
  $('#fColl').onchange=function(){F.c=this.value;F.n=24;shop();observe()};
  $('#fPrice').onchange=function(){F.price=this.value;F.n=24;drawGrid()};
  $('#fSort').onchange=function(){F.sort=this.value;drawGrid()};
  var st; $('#fSearch').oninput=function(){var v=this.value; clearTimeout(st); st=setTimeout(function(){F.q=v;F.n=24;drawGrid()},180)};
}
function drawGrid(){
  var l=filtered(), g=$('#grid'); if(!g) return;
  $('#shopCount').textContent=l.length+' '+t('results');
  g.innerHTML=l.length?l.slice(0,F.n).map(function(p){return card(p)}).join(''):'<div class="empty"><p class="lead">'+t('none')+'</p><button class="btn ghost" data-clear>'+t('clear')+'</button></div>';
  $('#moreWrap').innerHTML=l.length>F.n?'<button class="btn ghost" data-more>'+t('more')+'</button>':'';
}

/* ---------- product ---------- */
function related(p){
  var pool=P.filter(function(x){return x.id!==p.id&&!x.oos&&x.img.length&&!(p.sib&&p.sib.indexOf(x.id)>-1)});
  var tf=topFam(p), out=[], used={};
  function pick(fn){var c=pool.filter(function(x){return !used[x.id]&&fn(x)}).sort(function(a,b){return ((b.c.some(function(c){return p.c.indexOf(c)>-1})?2:0)+(b.f[tf]||0))-((a.c.some(function(c){return p.c.indexOf(c)>-1})?2:0)+(a.f[tf]||0))||b.rc-a.rc})[0]; if(c){used[c.id]=1;out.push(c)}}
  ['oil','perfume','incense','care'].forEach(function(k){ if(k!==p.k) pick(function(x){return x.k===k&&(x.f[tf]||0)>=.15}) });
  pick(function(x){return x.k===p.k&&(x.f[tf]||0)>=.2}); pick(function(x){return (x.f[tf]||0)>=.2});
  return reps(out).slice(0,4);
}
function notesBlock(p){
  var n=lang==='ar'?p.na:p.ne; if((!n||!Object.keys(n).length)) n=lang==='ar'?p.ne:p.na; n=n||{};
  var tiers=['top','heart','base'].filter(function(k){return n[k]&&n[k].length});
  var fam=Object.keys(p.f); if(!tiers.length&&!fam.length) return '';
  var pyr=tiers.length?'<div class="pyr">'+['top','heart','base'].map(function(k){return n[k]?'<div class="tier"><small>'+t(k)+'</small><p>'+n[k].map(esc).join(' · ')+'</p></div>':''}).join('')+'</div>':'<div class="pyr pyr-g">'+glyphSvg(fam[0])+'</div>';
  var mx=Math.max.apply(null,fam.map(function(f){return p.f[f]}).concat([.01]));
  var prof='<div class="profile"><span class="eyebrow">'+t('profile')+'</span>'+fam.map(function(f){return '<div class="bar"><span>'+t('f.'+f)+'</span><i style="--w:'+Math.round(p.f[f]/mx*100)+'%"></i><span class="num">'+Math.round(p.f[f]*100)+'%</span></div>'}).join('')+
    '<div class="presence"><span>'+t('presence')+'</span>'+[1,2,3].map(function(i){return '<u class="'+(i<=p.i?'on':'')+'"></u>'}).join('')+'<span>'+t('pr.'+p.i)+'</span></div></div>';
  return '<section class="block zone-light"><h2>'+t('comp')+'</h2><div class="pyr-wrap">'+pyr+prof+'</div></section>';
}
function product(id){
  var p=byId[id]; if(!p){location.hash='#shop';return}
  var sibs=(p.sib||[]).map(function(i){return byId[i]}).filter(Boolean).sort(function(a,b){return a.p-b.p});
  var title=sibs.length>1?(lang==='ar'?p.base:nm(p)):nm(p), desc=esc(lang==='ar'?(p.da||p.de):(p.de||p.da)), sub=lang==='ar'?p.sub:'';
  var rel=related(p); loadHi(p);
  app.innerHTML='<div class="view zone-light" data-zone="light"><div class="pdp">'+
   '<div class="gal">'+'<div class="gal-thumbs">'+p.img.map(function(f,i){return '<button data-thumb="'+i+'" aria-current="'+(i===0)+'" aria-label="'+(i+1)+'"><img src="'+img(p,i)+'" alt=""></button>'}).join('')+'</div>'+
     '<div class="gal-main" id="galMain">'+(img(p)?'<img id="galImg" src="'+imgH(p)+'" alt="'+esc(title)+'">':emblemSvg())+'</div></div>'+
   '<div class="info"><div class="crumbs"><a href="#home">'+t('nav.home')+'</a><span>/</span><a href="#shop" data-filter=\'{"k":"'+p.k+'"}\'>'+t('k.'+p.k)+'</a>'+(p.c[0]?'<span>/</span><a href="#shop" data-filter=\'{"c":"'+p.c[0]+'"}\'>'+collName(p.c[0])+'</a>':'')+'</div>'+
     '<span class="eyebrow">'+t('k1.'+p.k)+(topFam(p)?' · '+t('f.'+topFam(p)):'')+'</span><h1>'+esc(title)+'</h1>'+(sub?'<p class="sub">'+esc(sub)+'</p>':'')+
     (p.rc?'<div class="rate"><i class="stars" style="--v:'+p.r+'"></i><span class="num">'+p.r.toFixed(1)+' · '+p.rc+' '+t('ratings')+'</span></div>':'')+
     priceHtml(p)+
     (sibs.length>1?'<div><span class="card-kind" style="display:block;margin-bottom:10px">'+t('size')+'</span><div class="sizes">'+sibs.map(function(s){return '<a class="chip" href="#p-'+s.id+'" aria-pressed="'+(s.id===p.id)+'" style="display:inline-grid;place-items:center">'+sizeLabel(s)+'</a>'}).join('')+'</div></div>':'')+
     (p.oos?'<button class="btn ghost" data-notify>'+t('notify')+'</button>':'<div class="buy"><div class="qty"><button data-q="-1" aria-label="-">−</button><span id="qty" class="num">1</span><button data-q="1" aria-label="+">+</button></div><button class="btn solid" data-add="'+p.id+'" data-useqty>'+t('add')+'</button></div>')+
     '<div class="pay"><span>'+t('pay',{x:'<b class="num">'+money(p.p/4)+'</b>'})+'</span></div>'+
     '<ul class="perks"><li>'+t('perk1')+'</li><li>'+t('perk2')+'</li><li>'+t('perk3')+'</li></ul>'+
     (desc?'<p class="desc">'+desc+'</p>':'')+'<span class="card-kind num">'+t('sku')+' '+esc(p.sku)+'</span></div></div>'+
   notesBlock(p)+
   (p.rc?'<section class="block zone-light"><h2>'+t('rev')+'</h2><div class="reviews"><div class="big num">'+p.r.toFixed(1)+'</div><div style="display:grid;gap:10px"><i class="stars" style="--v:'+p.r+';width:130px;height:22px"></i><span class="lead num">'+p.rc+' '+t('ratings')+'</span></div></div></section>':'')+
   (rel.length?'<section class="block zone-light"><div class="sec-head" style="margin-bottom:28px"><div><h2 style="margin:0">'+t('ritual')+'</h2><p class="lead" style="margin-top:10px">'+t('ritual.p')+'</p></div></div><div class="grid" style="padding:0">'+rel.map(function(x){return card(x)}).join('')+'</div></section>':'')+
   '</div>'+footer();
}

/* ---------- finder ---------- */
var A={}, step=0;
var Q=[
 {id:'who',opts:[['w','q1a'],['m','q1b'],['u','q1c']]},
 {id:'fam',multi:3,img:true,hint:'q2h',opts:FAMS.map(function(f){return [f,'f.'+f]})},
 {id:'form',opts:[['perfume','q3a','q3as'],['oil','q3b','q3bs'],['incense','q3c','q3cs'],['any','q3d','q3ds']]},
 {id:'pres',opts:[['1','q4a','q4as'],['2','q4b','q4bs'],['3','q4c','q4cs']]},
 {id:'when',opts:[['day','q5a'],['eve','q5b'],['gift','q5c']]},
 {id:'budget',opts:[['150','q6a'],['400','q6b'],['1000','q6c'],['high','q6d'],['any','q6e']]}
];
function finder(){
  var q=Q[step], sel=A[q.id]||(q.multi?[]:null);
  app.innerHTML='<div class="view finder zone-dark" data-zone="dark"><div class="fprog"><div class="fprog-meta"><span class="num">'+t('q')+' '+(step+1)+' '+t('of')+' '+Q.length+'</span><a href="#home">'+t('skip')+'</a></div><div class="fprog-bar"><i style="width:'+((step)/Q.length*100)+'%"></i></div></div>'+
   '<div class="fstep"><div style="display:grid;gap:12px"><h1>'+t('q'+(step+1))+'</h1>'+(q.hint?'<p class="hint">'+t(q.hint)+'</p>':'')+'</div>'+
   '<div class="opts'+(q.img?' img':'')+'">'+q.opts.map(function(o){var on=q.multi?sel.indexOf(o[0])>-1:sel===o[0];
      return '<button class="opt" data-opt="'+o[0]+'" aria-pressed="'+on+'">'+(q.img?glyphSvg(o[0]):'')+'<b>'+t(o[1])+'</b>'+(o[2]?'<span>'+t(o[2])+'</span>':'')+'</button>'}).join('')+'</div></div>'+
   '<div class="fnav"><button class="link" data-fback '+(step===0?'style="visibility:hidden"':'')+'>'+t('back')+'</button>'+(q.multi?'<button class="btn solid" data-fnext '+(sel.length?'':'disabled')+'>'+t('next')+'</button>':'<span></span>')+'</div></div>';
  requestAnimationFrame(function(){var b=$('.fprog-bar i'); if(b) b.style.width=((step+1)/Q.length*100)+'%'});
  window.scrollTo(0,0);
}
function score(p){
  if(p.oos||!p.img.length) return -1;
  var fams=A.fam||[], s=0, w=0, hit=0;
  fams.forEach(function(f){hit+=(p.f[f]||0)}); var fs=Math.min(1,hit/.6); s+=fs*42; w+=42;
  if(fams.length&&hit<.12) return -1;
  var form=A.form, fm=form==='any'?.7:(p.k===form?1:((form==='perfume'&&p.k==='home')||(A.when==='gift'&&p.k==='set')?.55:0)); s+=fm*20; w+=20;
  if(form!=='any'&&fm===0) s-=14;
  if(p.k==='care') s-=10;
  var g=A.who, gm=(g==='u'||p.g==='u')?(g==='u'&&p.g!=='u'?.7:.85):(p.g===g?1:0); if(g!=='u'&&p.g!=='u'&&p.g!==g) return -1; s+=gm*8; w+=8;
  var pr=+A.pres; s+=(1-Math.abs(p.i-pr)/2)*14; w+=14;
  var b=A.budget, lim={'150':[0,150],'400':[150,400],'1000':[400,1000],'high':[1000,1e9],'any':[0,1e9]}[b], bm=(p.p>=lim[0]*.7&&p.p<=lim[1])?1:(p.p<lim[0]?.5:(p.p<=lim[1]*1.15?.45:0)); if(b!=='any'&&p.p>lim[1]*1.15) return -1; s+=bm*10; w+=10;
  var wn=A.when, om=wn==='day'?(p.i<=2?1:.4):(wn==='eve'?(p.i>=2?1:.4):(p.k==='set'?1:(p.best?.8:.5))); s+=om*6; w+=6;
  s+=Math.min(1,p.rc/60)*(p.r/5)*4; w+=4; if(p.best) s+=1.5;
  return Math.max(0,Math.min(1,s/w));
}
var RES=null;
function compute(){
  var l=P.map(function(p){return {p:p,s:score(p)}}).filter(function(x){return x.s>=0}).sort(function(a,b){return b.s-a.s});
  var seen={}, out=[]; l.forEach(function(x){var key=x.p.sib?x.p.sib.slice().sort().join():x.p.id; var b=(lang==='ar'?x.p.base:x.p.base); if(seen[key]) return; seen[key]=1; out.push(x)});
  if(!out.length){ var keep=A.budget; A.budget='any'; var keepf=A.form; A.form='any'; l=P.map(function(p){return {p:p,s:score(p)}}).filter(function(x){return x.s>=0}).sort(function(a,b){return b.s-a.s}); out=l; A.budget=keep; A.form=keepf; }
  RES=out.slice(0,4); try{sessionStorage.setItem('asq-a',JSON.stringify(A))}catch(e){}
}
function pct(s){return Math.round(62+s*36)}
function match(){
  if(!A.who){ try{var sa=JSON.parse(sessionStorage.getItem('asq-a')||'null'); if(sa&&sa.who) A=sa;}catch(e){} }
  if(!A.who||!A.budget){location.hash='#finder';return}
  if(!RES) compute(); if(!RES.length){location.hash='#shop';return}
  var m=RES[0].p, fams=(A.fam||[]).filter(function(f){return (m.f[f]||0)>=.1}).map(function(f){return t('f.'+f)});
  var n=lang==='ar'?(Object.keys(m.na).length?m.na:m.ne):(Object.keys(m.ne).length?m.ne:m.na); var notes=[].concat(n.top||[],n.heart||[],n.base||[]).slice(0,6);
  var why=[]; if(fams.length) why.push(t('w.fam',{a:fams.join(lang==='ar'?' و':' and ')}));
  if(A.form!=='any'&&m.k===A.form) why.push(t('w.kind',{a:t('k1.'+m.k)})); if(m.k==='set'&&A.when==='gift') why.push(t('w.gift'));
  why.push(t('w.pres',{a:t('pr.'+m.i)})); if(A.budget!=='any') why.push(t('w.budget')); if(m.rc>=5) why.push(t('w.rate',{a:m.r.toFixed(1),b:m.rc}));
  var rel=related(m); loadHi(m);
  app.innerHTML='<div class="view"><section class="match-hero zone-dark" data-zone="dark"><div class="match-art"><div class="ring"></div><img src="'+imgH(m)+'" alt="'+nm(m)+'"></div>'+
    '<div class="match-copy"><span class="eyebrow">'+t('m.eyebrow')+'</span><div class="pct"><b class="num" id="pctNum">0</b><span>% '+t('match')+'</span></div><h1>'+nm(m)+'</h1>'+
    '<span class="card-kind" style="color:var(--mist)">'+t('k1.'+m.k)+(notes.length?' · '+notes.map(esc).join(' · '):'')+'</span>'+
    '<ul class="why">'+why.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'+priceHtml(m)+
    '<div class="cta"><button class="btn solid" data-add="'+m.id+'">'+t('add')+'</button><a class="btn ghost" href="#p-'+m.id+'">'+t('view')+'</a></div>'+
    '<button class="link" data-again style="justify-self:start;margin-top:8px">'+t('again')+'</button></div></section>'+
   '<div class="zone-light" data-zone="light">'+(RES.length>1?'<section class="sec wrap"><div class="sec-head"><h2>'+t('also')+'</h2></div><div class="also">'+RES.slice(1).map(function(x){return card(x.p,'<small class="num">'+pct(x.s)+'% '+t('match')+'</small>')}).join('')+'</div></section>':'')+
   (rel.length?'<section class="sec wrap" style="padding-top:0"><div class="sec-head"><div><h2>'+t('ritual')+'</h2><p class="lead" style="margin-top:10px">'+t('ritual.p')+'</p></div></div><div class="grid" style="padding:0">'+rel.map(function(x){return card(x)}).join('')+'</div></section>':'')+'</div>'+footer()+'</div>';
  var target=pct(RES[0].s), el=$('#pctNum'), t0=null; (function run(ts){ if(!t0) t0=ts||0; var k=reduce?1:Math.min(1,((ts||0)-t0)/1400); el.textContent=Math.round(target*(1-Math.pow(1-k,3))); if(k<1) requestAnimationFrame(run)})(0);
}
function composing(){
  app.innerHTML='<div class="view composing zone-dark" data-zone="dark">'+emblemSvg()+'<p>'+t('composing')+'</p></div>'; window.scrollTo(0,0);
  compute(); setTimeout(function(){location.hash='#match'},reduce?200:1900);
}

/* ---------- bag ---------- */
function saveBag(){try{localStorage.setItem('asq-bag',JSON.stringify(bag))}catch(e){}}
function drawBag(){
  var n=bag.reduce(function(a,b){return a+b.q},0), c=$('#bagCount'); c.hidden=!n; c.textContent=n;
  var sub=bag.reduce(function(a,b){return a+(byId[b.id]?byId[b.id].p*b.q:0)},0);
  $('#bagBody').innerHTML=bag.length?bag.map(function(b){var p=byId[b.id]; if(!p) return ''; return '<div class="bi">'+(img(p)?'<img src="'+img(p)+'" alt="">':'<span></span>')+'<div><h3>'+nm(p)+'</h3><div class="q"><button data-bq="-1" data-id="'+p.id+'" aria-label="-">−</button><span class="num">'+b.q+'</span><button data-bq="1" data-id="'+p.id+'" aria-label="+">+</button></div></div><b class="num">'+money(p.p*b.q)+'</b></div>'}).join(''):'<p class="lead" style="padding:40px 0">'+t('bag.empty')+'</p>';
  $('#bagFoot').innerHTML=bag.length?'<div class="ship"><span>'+(sub>=FREE?t('bag.free'):t('bag.away',{x:money(FREE-sub)}))+'</span><i style="--w:'+Math.min(100,sub/FREE*100)+'%"></i></div><div class="tot"><span>'+t('bag.sub')+'</span><span class="num">'+money(sub)+'</span></div><button class="btn solid" data-checkout>'+t('bag.checkout')+'</button><small>'+t('bag.samples')+' '+t('bag.note')+'</small>':'<a class="btn solid" href="#shop" data-close>'+t('hero.cta2')+'</a>';
}
function addToBag(id,q){gcEv('added-to-bag','Added to bag: '+((byId[id]||{}).en||id));var it=bag.filter(function(b){return b.id===id})[0]; if(it) it.q+=q; else bag.push({id:id,q:q}); saveBag(); drawBag(); toast(t('added')); openBag()}
function openBag(){$('#bag').hidden=false} function closeBag(){$('#bag').hidden=true}
var tt; function toast(m){var el=$('#toast'); el.textContent=m; el.classList.add('on'); clearTimeout(tt); tt=setTimeout(function(){el.classList.remove('on')},2200)}

/* ---------- i18n + router ---------- */
var AF=3;
function applyFont(){document.documentElement.setAttribute('data-af',AF)}
function applyLang(){
  document.documentElement.lang=lang; document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  $$('[data-i18n]').forEach(function(el){el.textContent=t(el.getAttribute('data-i18n'))});
  $('#langBtn').textContent=lang==='ar'?'EN':'ع'; applyFont();
}
var pendingScroll=null, lastRoute='';

/* ---------- help pages and journal (content taken from ASQ's own store) ---------- */
var INFO=null, INF={en:{help:'Customer care',on:'On this page',more:'More help',jr:'Journal',jr_p:'Notes from the house on oud, musk, bakhoor and the art of wearing perfume.',read:'Read the article',all:'All articles',next:'Keep reading',need:'Need a hand?',need_p:'Our customer care team is here for you.',call:'Unified number',mail:'Email',vat_h:'VAT certificate',vat_p:'Abdul Samad Al Qurashi Company is registered for value added tax in the Kingdom of Saudi Arabia.',vat_n:'VAT registration number',cr_n:'Commercial registration',vat_x:'The certificate file itself will be added here once ASQ sends it: the link on the current store no longer opens.',
  facts:[['7 days','to request a return or exchange, from the day you receive your order'],['5 working days','for home delivery, from order confirmation'],['Free delivery','on orders above 250 SAR. 25 SAR below that'],['10 SAR','added per order when paying cash on delivery']]},
 ar:{help:'خدمة العملاء',on:'في هذه الصفحة',more:'صفحات أخرى',jr:'المدونة',jr_p:'مقالات عن العود والمسك والبخور وطرق استخدام العطور.',read:'اقرأ المقال',all:'جميع المقالات',next:'تابع القراءة',need:'تحتاج إلى مساعدة؟',need_p:'فريق خدمة العملاء جاهز لمساعدتك.',call:'الرقم الموحد',mail:'البريد الإلكتروني',vat_h:'شهادة ضريبة القيمة المضافة',vat_p:'شركة عبدالصمد القرشي مسجلة في ضريبة القيمة المضافة في المملكة العربية السعودية.',vat_n:'الرقم الضريبي',cr_n:'السجل التجاري',vat_x:'سيُضاف ملف الشهادة هنا بعد استلامه من الشركة. الرابط في المتجر الحالي لا يعمل.',
  facts:[['7 أيام','لطلب الاسترجاع أو الاستبدال من تاريخ استلام الطلب'],['5 أيام عمل','للتوصيل المنزلي من تاريخ تأكيد الطلب'],['توصيل مجاني','للطلبات التي تزيد على 250 ريالاً، و25 ريالاً لما دونها'],['10 ريالات','رسوم إضافية لكل طلب عند اختيار الدفع عند الاستلام']]}};
var IKEYS=['delivery','terms','privacy','faq'];
function withInfo(fn){ if(INFO) return fn(); app.innerHTML='<div class="view zone-light" data-zone="light"><div class="page-top"></div></div>'; fetch('info.json').then(function(r){return r.json()}).then(function(d){INFO=d; fn(); afterRoute()}).catch(function(){}) }
function afterRoute(){ hdr.classList.remove('on-dark'); hdr.classList.add('on-light'); observe(); }
function iBlocks(bl,ids){var n=0; return bl.map(function(b){
  if(b[0]==='h'){n++; return '<h2'+(ids?' id="is'+n+'"':'')+'>'+esc(b[1])+'</h2>'}
  if(b[0]==='l') return '<ul>'+b[1].map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>';
  if(b[0]==='n') return '<p class="inf-note">'+esc(b[1])+'</p>';
  if(b[0]==='i') return '<img class="inf-img" loading="lazy" src="'+b[1]+'" alt="">';
  return '<p>'+esc(b[1])+'</p>'}).join('')}
function iCare(L){return '<div class="inf-care"><b>'+L.need+'</b><p>'+L.need_p+'</p><span>'+L.call+'</span><a class="ft-wa num" dir="ltr" href="https://wa.me/966920007173" target="_blank" rel="noopener" aria-label="WhatsApp"><svg class="wa-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.700 6.700 0 0 1-2-1.200 7.400 7.400 0 0 1-1.400-1.700c-.1-.200 0-.400.100-.500l.400-.400.200-.400a.500.500 0 0 0 0-.400c0-.100-.600-1.400-.800-1.900s-.400-.400-.600-.400h-.500a.900.900 0 0 0-.700.300 2.800 2.800 0 0 0-.900 2.100 4.900 4.900 0 0 0 1 2.600 11.200 11.200 0 0 0 4.300 3.800c.600.300 1.100.400 1.400.500a3.400 3.400 0 0 0 1.600.100 2.600 2.600 0 0 0 1.700-1.200 2.100 2.100 0 0 0 .100-1.200c0-.100-.200-.200-.400-.300Z"/></svg>920007173</a><span>'+L.mail+'</span><a dir="ltr" href="mailto:csonline@abdulsamadalqurashi.com" target="_blank" rel="noopener">csonline@abdulsamadalqurashi.com</a></div>'}
function iTitle(k){return k==='vat'?(INF[lang]||INF.en).vat_h:((INFO.pages[k][lang]||INFO.pages[k].en).t)}
function iTabs(cur){var L=INF[lang]||INF.en; return '<nav class="itabs" aria-label="'+L.help+'">'+IKEYS.map(function(k){return '<a href="#i-'+k+'"'+(k===cur?' class="on" aria-current="page"':'')+'>'+esc(iTitle(k))+'</a>'}).join('')+'</nav>'}
function iTabsFix(){var n=app.querySelector('.itabs'), o=n&&n.querySelector('.on'); if(o&&n.scrollWidth>n.clientWidth+2) n.scrollLeft=o.offsetLeft-(n.clientWidth-o.offsetWidth)/2}
function iMore(L,cur){return '<div class="inf-more"><span>'+L.more+'</span>'+IKEYS.concat(['vat']).filter(function(k){return k!==cur}).map(function(k){return '<a href="#i-'+k+'">'+esc(iTitle(k))+'</a>'}).join('')+'<a href="#journal">'+L.jr+'</a></div>'}
function info(k){ withInfo(function(){
  var L=INF[lang]||INF.en; if(k!=='vat'&&!INFO.pages[k]) k='faq';
  var top='<div class="view zone-light" data-zone="light"><div class="page-top inf-top">'+(k==='vat'?'<div class="crumbs"><a href="#home">'+t('nav.home')+'</a><span>/</span><span>'+L.help+'</span></div>':'<span class="itabs-e">'+L.help+'</span>'+iTabs(k))+'<h1>'+esc(iTitle(k))+'</h1></div>';
  var body;
  if(k==='vat'){
    body='<div class="inf wrap"><aside class="inf-side">'+iMore(L,k)+'</aside><article class="inf-body"><p class="inf-lead">'+L.vat_p+'</p><div class="inf-facts two"><div><b class="num" dir="ltr">300295357100003</b><span>'+L.vat_n+'</span></div><div><b class="num" dir="ltr">4031003673</b><span>'+L.cr_n+'</span></div></div><p class="inf-note">'+L.vat_x+'</p></article></div>';
  } else if(k==='faq'){
    var P=INFO.pages.faq[lang]||INFO.pages.faq.en;
    body='<div class="inf wrap"><aside class="inf-side">'+iCare(L)+'</aside><article class="inf-body inf-faq">'+P.q.map(function(q,i){return '<details'+(i===0?' open':'')+'><summary><i class="num">'+(i<9?'0':'')+(i+1)+'</i><span>'+esc(q[0])+'</span><em></em></summary><div>'+q[1].map(function(x){return '<p>'+esc(x)+'</p>'}).join('')+'</div></details>'}).join('')+'</article></div>';
  } else {
    var P2=INFO.pages[k][lang]||INFO.pages[k].en, n=0;
    var toc=P2.b.filter(function(b){return b[0]==='h'}).map(function(b){n++; return '<a href="#" data-sec="is'+n+'">'+esc(b[1])+'</a>'}).join('');
    body=(k==='delivery'?'<div class="wrap"><div class="inf-facts">'+L.facts.map(function(f){return '<div><b>'+f[0]+'</b><span>'+f[1]+'</span></div>'}).join('')+'</div></div>':'')+
      '<div class="inf wrap"><aside class="inf-side"><div class="inf-toc"><span>'+L.on+'</span>'+toc+'</div></aside><article class="inf-body">'+iBlocks(P2.b,true)+(k==='delivery'?iCare(L):'')+'</article></div>';
  }
  app.innerHTML=top+body+footer()+'</div>'; iTabsFix();
  Array.prototype.forEach.call(app.querySelectorAll('[data-sec]'),function(a){a.addEventListener('click',function(e){e.preventDefault(); var el=document.getElementById(a.getAttribute('data-sec')); if(el) window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-96,behavior:'smooth'})})});
})}
function jCard(a,big){var x=a[lang]||a.en; return '<a class="jr-card'+(big?' big':'')+'" href="#j-'+a.id+'"><div class="jr-ph"><img loading="lazy" src="'+a.img+'" alt=""></div><div class="jr-tx"><span class="num">'+esc(x.d)+'</span><h3>'+esc(x.t)+'</h3>'+(big?'<p>'+esc(x.x)+'</p>':'')+'<em>'+(INF[lang]||INF.en).read+'</em></div></a>'}
function journal(){ withInfo(function(){ var L=INF[lang]||INF.en, A=INFO.articles;
  app.innerHTML='<div class="view zone-light" data-zone="light"><div class="page-top inf-top"><h1>'+L.jr+'</h1><p class="jr-lead">'+L.jr_p+'</p></div><div class="wrap jr">'+jCard(A[0],true)+'<div class="jr-grid">'+A.slice(1).map(function(a){return jCard(a)}).join('')+'</div></div>'+footer()+'</div>'; iTabsFix();
})}
function article(id){ withInfo(function(){ var L=INF[lang]||INF.en, A=INFO.articles, i=0; A.forEach(function(a,n){if(a.id===id) i=n}); var a=A[i], x=a[lang]||a.en;
  var nx=[A[(i+1)%A.length],A[(i+2)%A.length],A[(i+3)%A.length]];
  app.innerHTML='<div class="view zone-light" data-zone="light"><div class="page-top inf-top jr-head"><div class="crumbs"><a href="#journal">'+L.jr+'</a><span>/</span><span class="num">'+esc(x.d)+'</span></div><h1>'+esc(x.t)+'</h1></div>'+
   '<div class="wrap"><div class="jr-hero"><img src="'+a.img+'" alt=""></div><article class="inf-body jr-body">'+iBlocks(x.b,false)+'<a class="jr-back" href="#journal">'+L.all+'</a></article>'+
   '<div class="jr-next"><span>'+L.next+'</span><div class="jr-grid">'+nx.map(function(n){return jCard(n)}).join('')+'</div></div></div>'+footer()+'</div>'; iTabsFix();
})}
/* ---------- visit counter (only where gc.js is loaded) ---------- */
var gcLast='', gcT=0;
function gcSend(v){ try{ if(window.goatcounter&&goatcounter.count) goatcounter.count(v) }catch(e){} }
function gcEv(k,title){ gcSend({event:true,path:k,title:title||k}) }
function gcPage(h){ h=h||'home'; if(h===gcLast) return; gcLast=h; clearTimeout(gcT);
  gcT=setTimeout(function(){ var p=h.indexOf('p-')===0?byId[h.slice(2)]:null, h1=app.querySelector('h1'), ti=p?(p.en||p.ar):h==='home'?'Landing page':h==='find'?'Find your scent':(h1?h1.textContent.replace(/\s+/g,' ').trim():h);
    gcSend({path:'/'+h,title:(ti||h).slice(0,120)}) },700) }
(function(){ var sec=0, marks=[[60,'stayed-1-min','Stayed over 1 minute'],[180,'stayed-3-min','Stayed over 3 minutes'],[600,'stayed-10-min','Stayed over 10 minutes']];
  setInterval(function(){ if(document.visibilityState&&document.visibilityState!=='visible') return; sec+=5; while(marks.length&&sec>=marks[0][0]){var m=marks.shift(); gcEv(m[1],m[2])} },5000) })();
function route(){
  var h=(location.hash||'#home').slice(1); $('#mmenu').hidden=true; closeBag(); hdr.classList.remove('hide'); document.body.classList.remove('hdr-hide');
  var keepScroll=false;
  if(h==='collections') h='boutique'; if(h==='house') h='maison'; if(h==='finder'||h==='match'||h==='composing') h='find';
  if(h==='shop') shop(); else if(h==='boutique') boutique(); else if(h==='maison') maison(); else if(h.indexOf('w-')===0) world(h.slice(2));
  else if(h.indexOf('p-')===0) product(h.slice(2)); else if(h.indexOf('i-')===0) info(h.slice(2)); else if(h==='journal') journal(); else if(h.indexOf('j-')===0) article(h.slice(2)); else landing(h==='find');
  var dark=!!$('.view.zone-dark'); hdr.classList.remove('solid'); document.body.classList.toggle('is-land',!!$('#land')); hdr.classList.toggle('on-dark',dark); hdr.classList.toggle('on-light',!dark);
  if(pendingScroll){var el=document.getElementById(pendingScroll); pendingScroll=null; if(el){setTimeout(function(){el.scrollIntoView()},60)}}
  else if(!keepScroll) window.scrollTo(0,0);
  lastRoute=h; observe(); gcPage(h);
}
window.addEventListener('hashchange',route);

document.addEventListener('click',function(e){
  var el=e.target.closest('[data-kv],[data-wk],[data-jskip],[data-filter],[data-add],[data-f],[data-more],[data-clear],[data-opt],[data-fback],[data-fnext],[data-again],[data-close],[data-bq],[data-q],[data-thumb],[data-checkout],[data-notify],#langBtn,#bagBtn,#menuBtn,#searchBtn,#galMain');
  if(!el) return;
  if(el.hasAttribute('data-wk')){WK=el.getAttribute('data-wk'); var sy=window.scrollY; world((location.hash||'').slice(3)); window.scrollTo(0,sy); observe(); return}
  if(el.hasAttribute('data-jskip')){var dw=$('#afterJourney')||$('#sec-house'); if(dw) window.scrollTo({top:dw.getBoundingClientRect().top+window.scrollY-40,behavior:'smooth'}); return}
  if(el.hasAttribute('data-filter')){ var f=JSON.parse(el.getAttribute('data-filter')); F={k:'',f:'',g:'',c:'',price:'',sort:'rec',q:'',n:24}; for(var k in f) F[k]=f[k]; if(location.hash==='#shop'){e.preventDefault(); route()} return }
  if(el.hasAttribute('data-add')){ e.preventDefault(); var q=el.hasAttribute('data-useqty')?(+($('#qty')||{}).textContent||1):1; addToBag(el.getAttribute('data-add'),q); return }
  if(el.hasAttribute('data-f')){ var g=el.getAttribute('data-f'), v=el.getAttribute('data-v'); F[g]=(F[g]===v&&g==='g')?'':v; F.n=24; $$('[data-f="'+g+'"]').forEach(function(b){b.setAttribute('aria-pressed',F[g]===b.getAttribute('data-v'))}); drawGrid(); return }
  if(el.hasAttribute('data-more')){F.n+=24; drawGrid(); return}
  if(el.hasAttribute('data-clear')){F={k:'',f:'',g:'',c:'',price:'',sort:'rec',q:'',n:24}; shop(); return}
  if(el.hasAttribute('data-opt')){ var qq=Q[step], v2=el.getAttribute('data-opt');
    if(qq.multi){ var s=A[qq.id]||(A[qq.id]=[]), i=s.indexOf(v2); if(i>-1) s.splice(i,1); else if(s.length<qq.multi) s.push(v2); el.setAttribute('aria-pressed',s.indexOf(v2)>-1); var nx=$('[data-fnext]'); if(nx) nx.disabled=!s.length; }
    else { A[qq.id]=v2; $$('.opt').forEach(function(o){o.setAttribute('aria-pressed',o===el)}); setTimeout(advance,reduce?0:360) } return }
  if(el.hasAttribute('data-fnext')){advance(); return}
  if(el.hasAttribute('data-fback')){ if(step>0){step--; finder()} return}
  if(el.hasAttribute('data-again')){A={};step=0;RES=null; try{sessionStorage.removeItem('asq-a')}catch(x){} location.hash='#finder'; return}
  if(el.hasAttribute('data-bq')){ var id=el.getAttribute('data-id'), it=bag.filter(function(b){return b.id===id})[0]; if(it){it.q+=+el.getAttribute('data-bq'); if(it.q<=0) bag=bag.filter(function(b){return b!==it}); saveBag(); drawBag()} return}
  if(el.hasAttribute('data-q')){ var qe=$('#qty'); qe.textContent=Math.max(1,Math.min(9,(+qe.textContent)+(+el.getAttribute('data-q')))); return}
  if(el.hasAttribute('data-thumb')){ var p=byId[(location.hash||'').slice(3)]; if(p){ var gk=ik(p,+el.getAttribute('data-thumb')), gi=$('#galImg'); gi.setAttribute('data-k','H'+gk); gi.src=IC['H'+gk]||IC['T'+gk]||PX; $$('[data-thumb]').forEach(function(b){b.setAttribute('aria-current',b===el)}) } return}
  if(el.id==='galMain'){el.classList.toggle('zoom'); return}
  if(el.hasAttribute('data-checkout')){toast(t('bag.note')); return}
  if(el.hasAttribute('data-notify')){toast(t('notify')); return}
  if(el.hasAttribute('data-close')){closeBag(); return}
  if(el.id==='langBtn'){ lang=lang==='ar'?'en':'ar'; try{localStorage.setItem('asq-lang2',lang)}catch(x){} applyLang(); var y=window.scrollY; route(); drawBag(); if((location.hash||'#home')==='#home') window.scrollTo(0,y); return}
  if(el.id==='bagBtn'){openBag(); return}
  if(el.id==='menuBtn'){var m=$('#mmenu'); m.hidden=!m.hidden; return}
  if(el.id==='searchBtn'){ if(location.hash!=='#shop'){location.hash='#shop'} setTimeout(function(){var s=$('#fSearch'); if(s) s.focus()},120); return}
});
function advance(){ if(step<Q.length-1){step++; finder()} else { RES=null; location.hash='#composing' } }
document.addEventListener('keydown',function(e){ if(e.key==='Escape'){closeBag(); $('#mmenu').hidden=true} });

/* ---------- boot ---------- */
applyLang();
var loaded=false, loaderDone=false;
function start(){ if(!loaded||!loaderDone) return; }
fetch('products.json').then(function(r){return r.json()}).then(function(d){
  P=d; P.forEach(function(p){byId[p.id]=p});
  try{var sb=JSON.parse(localStorage.getItem('asq-bag')||'[]'); if(Array.isArray(sb)) bag=sb.filter(function(b){return b&&byId[b.id]}).map(function(b){return {id:String(b.id),q:Math.max(1,Math.min(99,parseInt(b.q,10)||1))}})}catch(e){}
  try{ if(!sessionStorage.getItem('asq-in')){ sessionStorage.setItem('asq-in','1'); if(location.hash&&location.hash!=='#home') history.replaceState(null,'',location.pathname+location.search) } }catch(e){}
  if(location.hash==='#finder'){step=0}
  route(); drawBag(); for(var ti=0;ti<NT;ti++) loadPack('t'+ti,'T');
}).catch(function(){ app.innerHTML='<div class="page-top"><h1>ASQ</h1><p class="lead">The catalogue could not load. Reload the page.</p></div>' });
['click','pointerdown','touchstart','touchend'].forEach(function(ev){ window.addEventListener(ev,function(e){ if(document.body.classList.contains('ready')) return; e.stopPropagation(); if(ev==='click') e.preventDefault() },true) });
runLoader(); setTimeout(function(){document.body.classList.add('ready')},9000);
})();
