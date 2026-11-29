(()=>{
const WA='201157285930'; // رقم واتساب الطلبات
const API='https://script.google.com/macros/s/AKfycbxrPChZ6KYaQfCQPjByRLArpdyay7SrkkhMEZhchQlVuLSmbuiGmqW01CnkS4YGD-vZ/exec'; // رابط قاعدة الطلبات (Google Apps Script) لتفعيل حفظ الطلبات والمتابعة بالرقم
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fmt=n=>n.toLocaleString('ar-EG')+' ج.م';
const COLORS={beige:'#E3D8C5',olive:'#4B5A3C',orange:'#FF8F3A',sand:'#b9a98c',dark:'#2f3826',paper:'#efe7d7'};
/* رسومات القطع بالـSVG */
function garment(type,c){
  const d='rgba(39,48,31,.28)';
  const G={
   tee:`<path d="M38 18 L12 36 L22 56 L36 49 L36 124 L84 124 L84 49 L98 56 L108 36 L82 18 Q60 34 38 18Z" fill="${c}"/><path d="M38 18 Q60 34 82 18" fill="none" stroke="${d}" stroke-width="3"/>`,
   hoodie:`<path d="M36 24 L10 44 L16 92 L32 90 L34 126 L86 126 L88 90 L104 92 L110 44 L84 24 Q60 12 36 24Z" fill="${c}"/><path d="M42 26 Q60 54 78 26" fill="${d}"/><rect x="42" y="92" width="36" height="22" rx="6" fill="${d}"/><path d="M56 48 v16 M64 48 v16" stroke="${d}" stroke-width="2.5"/>`,
   coat:`<path d="M40 14 L12 34 L16 112 L32 108 L34 132 L86 132 L88 108 L104 112 L108 34 L80 14 L60 40Z" fill="${c}"/><path d="M60 40 L60 132" stroke="${d}" stroke-width="3"/><path d="M40 14 L60 40 L50 52 L36 30Z M80 14 L60 40 L70 52 L84 30Z" fill="${d}"/><circle cx="54" cy="76" r="2.6" fill="${d}"/><circle cx="54" cy="96" r="2.6" fill="${d}"/><circle cx="66" cy="76" r="2.6" fill="${d}"/><circle cx="66" cy="96" r="2.6" fill="${d}"/>`,
   dress:`<path d="M46 12 L40 40 L26 134 Q60 144 94 134 L80 40 L74 12 Q60 26 46 12Z" fill="${c}"/><path d="M40 40 Q60 52 80 40 L82 52 Q60 64 38 52Z" fill="${d}"/><path d="M34 100 Q60 112 86 100" fill="none" stroke="${d}" stroke-width="2.5"/>`,
   pants:`<path d="M34 12 H86 L92 130 H66 L60 54 L54 130 H28Z" fill="${c}"/><path d="M34 22 H86" stroke="${d}" stroke-width="4"/>`,
   scarf:`<path d="M22 34 Q60 6 98 34 L98 54 Q60 30 22 54Z" fill="${c}"/><path d="M70 46 L96 50 L88 120 L66 116Z" fill="${c}"/><path d="M72 62 L92 66 M71 74 L91 78 M70 86 L90 90" stroke="${d}" stroke-width="2.4"/>`,
   bag:`<path d="M40 50 Q40 14 60 14 Q80 14 80 50" fill="none" stroke="${c}" stroke-width="6"/><rect x="20" y="48" width="80" height="72" rx="12" fill="${c}"/><rect x="20" y="62" width="80" height="8" fill="${d}"/><circle cx="60" cy="82" r="6" fill="${d}"/>`
  };
  return G[type]||'';
}
const P=[
 {id:1,img:'coat',n:'جاكيت زيتون',t:'coat',cat:'women',p:1450,bg:'beige',c:'olive',tag:'جديد',d:'جاكيت طويل بقصّة واسعة وجيوب مخفية. قطن مبطّن خفيف.'},
 {id:2,img:'dress',n:'فستان شمس',t:'dress',cat:'women',p:980,bg:'olive',c:'orange',d:'فستان منسدل بخامة كتان ناعمة. يليق بأي خروجة.'},
 {id:3,img:'tee',n:'تيشيرت رملي',t:'tee',cat:'men',p:390,bg:'olive',c:'beige',d:'قطن ١٠٠٪ بوزن تقيل ومريح. قصّة أوفرسايز.'},
 {id:4,img:'hoodie',n:'هودي دافي',t:'hoodie',cat:'men',p:850,bg:'beige',c:'olive',tag:'الأكثر طلباً',d:'هودي بخامة ميلتون مبطّنة بالفرو من جوه.'},
 {id:5,img:'pants',n:'بنطلون واسع',t:'pants',cat:'men',p:720,bg:'paper',c:'sand',d:'بنطلون كتان واسع بحزام مرن ومريح طول اليوم.'},
 {id:6,img:'scarf',n:'إيشارب خطوط',t:'scarf',cat:'acc',p:260,bg:'olive',c:'orange',d:'إيشارب خفيف بخطوط، بيكمل أي لوك.'},
 {id:7,img:'bag',n:'شنطة توت',t:'bag',cat:'acc',p:540,bg:'beige',c:'dark',tag:'محدود',d:'شنطة قماش سميك بجيب داخلي بسوستة.'},
 {id:8,img:'dress2',n:'فستان بيج',t:'dress',cat:'women',p:1100,bg:'olive',c:'beige',d:'فستان ميدي بقصّة A وخامة بتتنفس.'}
];
let cart=JSON.parse(localStorage.getItem('zayy-cart')||'[]');
const save=()=>localStorage.setItem('zayy-cart',JSON.stringify(cart));
const col=k=>COLORS[k]||k;
/* رسم SVG داخل العناصر */
function paintSvgs(root=document){root.querySelectorAll('svg[data-g]').forEach(s=>{s.innerHTML=garment(s.dataset.g,s.dataset.c)})}
paintSvgs();
/* المنتجات */
const grid=$('#grid');
grid.innerHTML=P.map((x,i)=>`<article class="card reveal" data-cat="${x.cat}" data-id="${x.id}" style="--i:${i%4}">
 ${x.tag?`<span class="tag">${x.tag}</span>`:''}
 <div class="card__img" style="background:${col(x.bg)}"><img src="${IMG[x.img]}" alt="${x.n}"></div>
 <div class="card__info"><div><h3>${x.n}</h3><small class="price">${fmt(x.p)}</small></div><button class="add" data-add="${x.id}" aria-label="أضف للسلة">+</button></div></article>`).join('');
/* فلترة */
$('#filters').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;
  $$('#filters .chip').forEach(c=>c.classList.toggle('is-on',c===b));
  $$('.card').forEach(c=>{const ok=b.dataset.f==='all'||c.dataset.cat===b.dataset.f;c.classList.toggle('gone',!ok)});});
/* السلة */
const drawer=$('#drawer'),overlay=$('#overlay');
function openCart(o=true){drawer.classList.toggle('on',o);overlay.classList.toggle('on',o);drawer.setAttribute('aria-hidden',!o)}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2000)}
function addToCart(item){const k=cart.find(i=>i.key===item.key);k?k.q++:cart.push({...item,q:1});save();render();syncBtn();
  const b=$('#cartBtn');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');toast('اتضافت للسلة ✓')}
function render(){
  $('#cartCount').textContent=cart.reduce((a,i)=>a+i.q,0).toLocaleString('ar-EG');
  $('#cartTotal').textContent=fmt(cart.reduce((a,i)=>a+i.q*i.p,0));
  $('#cartList').innerHTML=cart.length?cart.map((i,x)=>`<div class="item"><div class="th" style="background:${col(i.bg)}">${i.img?`<img src="${IMG[i.img]}" alt="">`:`<svg viewBox="0 0 120 140">${garment(i.t,col(i.c))}</svg>`}</div>
   <div><b>${i.n}</b><small>${i.size?'مقاس '+i.size+' • ':''}${fmt(i.p)}</small><div class="qty"><button data-q="${x}" data-d="1">+</button><span>${i.q.toLocaleString('ar-EG')}</span><button data-q="${x}" data-d="-1">−</button></div></div>
   <button class="rm" data-rm="${x}" aria-label="حذف">✕</button></div>`).join(''):'<div class="empty">السلة فاضية. اختار قطعة تعجبك.</div>';
}
$('#cartList').addEventListener('click',e=>{const q=e.target.closest('[data-q]'),r=e.target.closest('[data-rm]');
  if(q){const it=cart[q.dataset.q];it.q+=+q.dataset.d;if(it.q<1)cart.splice(q.dataset.q,1)}
  if(r)cart.splice(r.dataset.rm,1);save();render();syncBtn()});
$('#cartBtn').onclick=()=>openCart();$('#closeCart').onclick=()=>openCart(false);overlay.onclick=()=>{openCart(false);closeModal()};
const F={name:$('#fName'),phone:$('#fPhone'),gov:$('#fGov'),addr:$('#fAddr')};
const getPay=()=>($('#pay input:checked')||{}).value||'';
const getCt=()=>($('#contact input:checked')||{}).value||'';
const phoneOk=v=>/^(\+?20|0)?1[0125]\d{8}$/.test(v.replace(/[\s-]/g,''));
function formState(){
  const miss=[];
  if(F.name.value.trim().length<2)miss.push('الاسم');
  if(!phoneOk(F.phone.value))miss.push('رقم موبايل صحيح');
  if(!getCt())miss.push('طريقة التواصل');
  if(F.gov.value.trim().length<2)miss.push('المحافظة');
  if(F.addr.value.trim().length<8)miss.push('العنوان بالتفصيل');
  if(!getPay())miss.push('طريقة الدفع');
  if(!cart.length)miss.push('منتج في السلة');
  return miss}
function syncBtn(){const m=formState();$('#checkout').disabled=m.length>0;
  $('#hint').textContent=m.length?'ناقص: '+m.join('، '):'تمام، اضغط عشان تبعت الطلب على واتساب.';
  localStorage.setItem('zayy-form',JSON.stringify({n:F.name.value,p:F.phone.value,g:F.gov.value,a:F.addr.value,pay:getPay(),ct:getCt()}))}
try{const s=JSON.parse(localStorage.getItem('zayy-form')||'{}');F.name.value=s.n||'';F.phone.value=s.p||'';F.gov.value=s.g||'';F.addr.value=s.a||'';[['#pay input',s.pay],['#contact input',s.ct]].forEach(([q,v])=>{if(v){const r=[...document.querySelectorAll(q)].find(i=>i.value===v);if(r)r.checked=true}})}catch(e){}
$('#cform').addEventListener('input',syncBtn);$('#cform').addEventListener('change',syncBtn);
async function nextOrderNo(){
  const d=new Date(new Date().toLocaleString('en-US',{timeZone:'Africa/Cairo'})),p=x=>String(x).padStart(2,'0');
  const day=String(d.getFullYear()).slice(2)+p(d.getMonth()+1)+p(d.getDate());
  let seq=1;try{const s=JSON.parse(localStorage.getItem('aa-seq')||'{}');if(s.d===day)seq=s.n+1}catch(e){}
  if(API){for(let i=0;i<30;i++){try{const r=await (await fetch(API+'?no='+day+String(seq).padStart(4,'0'))).json();if(r&&r.found){seq++;continue}}catch(e){}break}}
  try{localStorage.setItem('aa-seq',JSON.stringify({d:day,n:seq}))}catch(e){}
  return day+String(seq).padStart(4,'0')}
const payBox=$('#payBox');
function syncPayBox(){const v=getPay();payBox.hidden=!(v==='محفظة إلكترونية'||v==='إنستا باي');$('#payLbl').textContent=v==='إنستا باي'?'إنستا باي':'محفظة إلكترونية'}
$('#pay').addEventListener('change',syncPayBox);
$('#payCopy').onclick=()=>{(navigator.clipboard?navigator.clipboard.writeText('01157285930'):Promise.reject()).then(()=>toast('اتنسخ ✓'),()=>toast('01157285930'))};
$('#checkout').onclick=async()=>{if(formState().length)return;$('#checkout').disabled=true;const wnd=window.open('','_blank');
  const L='━━━━━━━━━━━━━━',n=x=>x.toLocaleString('en-US'),no=await nextOrderNo();
  const items=cart.map((i,x)=>`*${x+1}) ${i.n}*\nالمقاس: ${i.size||'-'}  |  الكمية: ${i.q}\nالسعر: ${n(i.q*i.p)} ج.م`).join('\n\n');
  const tot=cart.reduce((a,i)=>a+i.q*i.p,0),cnt=cart.reduce((a,i)=>a+i.q,0);
  const msg=`🛍️ *طلب جديد من Double A*\nرقم الطلب: #${no}\n${L}\n\n${items}\n\n${L}\nعدد القطع: ${cnt}\n*الإجمالي: ${n(tot)} ج.م*\nالدفع: ${getPay()}${/محفظ|إنستا/.test(getPay())?' (التحويل على 01157285930، هبعت صورة التحويل)':''}\n${L}\n\n📍 *بيانات التوصيل*\nالاسم: ${F.name.value.trim()}\nرقم الموبايل: ${F.phone.value.trim()}\nالتواصل: ${getCt()==='واتساب فقط'?'واتساب فقط':'مكالمة هاتفية'}\nالمحافظة: ${F.gov.value.trim()}\nالعنوان: ${F.addr.value.trim()}`;
  const url=`https://wa.me/${WA}?text=`+encodeURIComponent(msg),name=F.name.value.trim();
  try{const o=JSON.parse(localStorage.getItem('zayy-orders')||'[]');o.push({no,t:Date.now(),tot,url});localStorage.setItem('zayy-orders',JSON.stringify(o.slice(-20)))}catch(e){}
  if(API){try{fetch(API,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify({no,name,phone:F.phone.value.trim(),contact:getCt(),gov:F.gov.value.trim(),addr:F.addr.value.trim(),pay:getPay(),total:tot,items:cart.map(i=>i.n+' ('+(i.size||'-')+') x'+i.q).join(' | ')})})}catch(e){}}
  if(wnd)wnd.location.href=url;else window.open(url,'_blank');
  F.name.value=F.phone.value=F.gov.value=F.addr.value='';document.querySelectorAll('#pay input,#contact input').forEach(i=>i.checked=false);
  cart=[];save();render();syncBtn();syncPayBox();openCart(false);
  $('#modalBox').innerHTML=`<div class="thanks"><div class="thanks__icon">✓</div><h3>شكراً ليك يا ${name.split(' ')[0]}!</h3>
   <p>طلبك اتجهز وفتحنالك واتساب. <b>لازم تضغط إرسال</b> هناك عشان الطلب يوصلنا.</p>
   <div class="thanks__no"><small>رقم طلبك للمتابعة</small><b id="orderNo">#${no}</b></div>
   <p class="thanks__hint">احتفظ بالرقم ده واكتبه لنا لو عايز تسأل عن طلبك. هنكلمك على رقمك لتأكيد العنوان والتوصيل.</p>
   <div class="thanks__btns"><a class="btn btn--orange" href="${url}" target="_blank" rel="noopener">افتح واتساب تاني</a><button class="btn btn--ghost" id="copyNo">انسخ الرقم</button></div>
   <button class="thanks__close" id="mx2">إغلاق</button></div>`;
  modal.classList.add('on');
  $('#mx2').onclick=closeModal;
  $('#copyNo').onclick=()=>{(navigator.clipboard?navigator.clipboard.writeText('#'+no):Promise.reject()).then(()=>toast('اتنسخ ✓'),()=>toast('رقم طلبك: #'+no))}};
$('#waLink').href=`https://wa.me/${WA}?text=`+encodeURIComponent('أهلاً Double A، عندي استفسار');
/* المعاينة السريعة */
const modal=$('#modal');let size='M';
function closeModal(){modal.classList.remove('on')}
grid.addEventListener('click',e=>{
  const a=e.target.closest('[data-add]');
  if(a){const x=P.find(p=>p.id==a.dataset.add);return addToCart({key:x.id+'-M',id:x.id,img:x.img,n:x.n,p:x.p,t:x.t,bg:x.bg,c:x.c,size:'M'})}
  const c=e.target.closest('.card');if(!c)return;const x=P.find(p=>p.id==c.dataset.id);size='M';
  $('#modalBox').innerHTML=`<div class="modal__img" style="background:${col(x.bg)}"><img src="${IMG[x.img]}" alt="${x.n}"></div>
  <div class="modal__body"><button id="mx" style="justify-self:end;font-size:22px" aria-label="إغلاق">✕</button><h3>${x.n}</h3><b class="price" style="font-size:24px">${fmt(x.p)}</b><p>${x.d}</p>
  <div class="sizes" id="sizes">${['S','M','L','XL'].map(s=>`<button class="${s==='M'?'is-on':''}">${s}</button>`).join('')}</div>
  <button class="btn btn--orange" id="mAdd">ضيف للسلة</button></div>`;
  modal.classList.add('on');
  $('#mx').onclick=closeModal;
  $('#sizes').onclick=ev=>{const b=ev.target.closest('button');if(!b)return;size=b.textContent;$$('#sizes button').forEach(z=>z.classList.toggle('is-on',z===b))};
  $('#mAdd').onclick=()=>{addToCart({key:x.id+'-'+size,id:x.id,img:x.img,n:x.n,p:x.p,t:x.t,bg:x.bg,c:x.c,size});closeModal()};
});
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();openCart(false)}});
/* متابعة الطلب بالرقم (تظهر لما API يتفعّل) */
if(!API){$('#trackNo').disabled=true;$('#trackForm button').disabled=true;$('#trackOut').textContent='قريبًا: المتابعة برقم الطلب هتشتغل هنا قريب. احتفظ برقم طلبك.'}
if(API){
  $('#trackForm').onsubmit=async e=>{e.preventDefault();let v=$('#trackNo').value.trim().toUpperCase().replace(/^#/,'');const out=$('#trackOut');out.textContent='جاري البحث...';
    try{const r=await (await fetch(API+'?no='+encodeURIComponent(v))).json();out.innerHTML=r&&r.found?`<b>طلب #${v}</b><br>الحالة: <span class="st">${r.status||'قيد المراجعة'}</span>${r.note?'<br>'+r.note:''}`:'مفيش طلب بالرقم ده. اتأكد من الرقم وحاول تاني.'}catch(err){out.textContent='حصلت مشكلة في الاتصال، حاول بعد شوية.'}}}
/* لوك النهارده */
$$('[data-hero]').forEach(i=>i.src=IMG[i.dataset.hero]);
const li=$('#lookImg'),thumbs=$('#thumbs');let lk=P[0],lsz='M';
thumbs.innerHTML=P.map(x=>`<button data-k="${x.id}" aria-label="${x.n}"><img src="${IMG[x.img]}" alt="${x.n}"></button>`).join('');
function lookDraw(){li.src=IMG[lk.img];li.alt=lk.n;$('#lookName').textContent=lk.n;$('#lookPrice').textContent=fmt(lk.p);
  $$('#thumbs button').forEach(b=>b.classList.toggle('is-on',b.dataset.k==lk.id));li.classList.remove('pop');void li.offsetWidth;li.classList.add('pop')}
lookDraw();
thumbs.onclick=e=>{const b=e.target.closest('button');if(!b)return;lk=P.find(p=>p.id==b.dataset.k);lookDraw()};
$('#lookSizes').onclick=e=>{const b=e.target.closest('button');if(!b)return;lsz=b.textContent;$$('#lookSizes button').forEach(z=>z.classList.toggle('is-on',z===b))};
$('#lookAdd').onclick=()=>addToCart({key:lk.id+'-'+lsz,id:lk.id,img:lk.img,n:lk.n,p:lk.p,t:lk.t,bg:lk.bg,c:lk.c,size:lsz});
/* ظهور عند التمرير */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
/* عدّادات */
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const n=+e.target.dataset.n,t0=performance.now();
  (function f(t){const k=Math.min(1,(t-t0)/1600);e.target.textContent=Math.round(n*(1-Math.pow(1-k,3))).toLocaleString('ar-EG')+(n>100?'+':'');if(k<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
$$('[data-n]').forEach(b=>co.observe(b));
/* مؤشر مخصص + أزرار مغناطيسية + بارالاكس */
addEventListener('pointermove',e=>{const hero=$('#heroArt'),r=hero.getBoundingClientRect(),x=(e.clientX-innerWidth/2)/innerWidth,y=(e.clientY-innerHeight/2)/innerHeight;
  if(r.bottom>0)$$('.hero__card').forEach(c=>{const d=+c.dataset.depth;c.style.translate=`${x*d}px ${y*d}px`})});
$$('.magnetic').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
/* ميل ثلاثي الأبعاد للكروت */
if(matchMedia('(hover:hover)').matches)grid.addEventListener('pointermove',e=>{const c=e.target.closest('.card');if(!c)return;const r=c.getBoundingClientRect();
  c.style.transform=`perspective(700px) rotateY(${((e.clientX-r.left)/r.width-.5)*-10}deg) rotateX(${((e.clientY-r.top)/r.height-.5)*8}deg) translateY(-4px)`});
grid.addEventListener('pointerout',e=>{const c=e.target.closest('.card');if(c)c.style.transform=''});
/* إخفاء الشريط عند النزول */
let ly=0;addEventListener('scroll',()=>{const y=scrollY;$('#nav').classList.toggle('hide',y>ly&&y>200);ly=y},{passive:true});
/* شاشة التحميل */
addEventListener('load',()=>setTimeout(()=>$('#loader').classList.add('done'),700));
setTimeout(()=>$('#loader').classList.add('done'),2500);
$$('.hero .reveal').forEach((el,i)=>setTimeout(()=>el.classList.add('in'),900+i*150));
render();syncBtn();
})();
