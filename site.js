{
const {email:EMAIL,phone:PHONE}=SITE,items=PRODUCTS.map(p=>({id:p.id,k:p.type,d:p.drawing,s:p.scale,mw:p.microwaveSafe,n:p.name,u:p.use,per:p.perPack,cents:Math.round(p.price*100),size:p.size,box:p.perCase,no:p.available===false,page:p.page}));
const usd=c=>(c/100).toLocaleString('en-US',{style:'currency',currency:'USD'});
const $=i=>document.getElementById(i),F=['name','contact','zip','place','extra'];
const cats=[['all','All products'],['plate','Plates'],['bowl','Bowls'],['cup','Cups'],['clam','Clamshells']];
const cmp=[['Made from','Fiber left over from pressing sugarcane','Polystyrene, a plastic made from oil and gas','Wood fiber, often with a thin plastic lining'],
['Hot food','Commonly used for hot meals','Can soften with very hot or oily food','Depends on the lining'],
['Microwave','Fine for reheating when marked microwave safe','Only if the label says so','Only if the label says so'],
['After use','Commercial compost, where fiber tableware is accepted','Landfill in most places','The lining often rules out paper recycling and compost'],
['Local rules','Some cities ask for certified compostable items','Banned for food service in several US states','Rules vary by city']];
const who=[['Restaurants and takeout','Hinged boxes for full meals, plus bowls for sides and soups.','box',['c88','c99','b12'],'trade'],
['Caterers and events','Compartment plates and dinner plates for buffets and big crowds.','three',['p10c','p10','b8'],'trade'],
['Indian restaurants and weddings','A nine-compartment plate that holds a whole thali.','thali',['thali9','b8','cup8'],'trade'],
['Cafes and food trucks','Hot cups, plus boxes for sandwiches and snacks.','cup',['cup12','cup16','c69'],'trade'],
['Schools and cafeterias','Trays that keep each part of a meal in its own place.','tray',['tray5','b8'],'trade'],
['Homes and parties','Packs for birthdays, picnics and camping trips.','plate',['p9','b12','cup8'],'home']];
let st={mode:'home',kind:'all',list:{}},stock={},placed=null,busy=false,down=false;
const P='#fffaf0',S='#d8d0b4',M='#ece5cf',sh='#10281a';
const rr=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const well=(x,y,w,h,r=10)=>rr(x,y,w,h,r,S)+rr(x+3,y+4,w-3,h-4,r-1,M);
const art={
plate:`<circle cx="107" cy="109" r="76" fill="${sh}" opacity=".25"/><circle cx="100" cy="100" r="76" fill="${P}"/><circle cx="100" cy="100" r="55" fill="${S}"/><circle cx="102" cy="102" r="53" fill="${M}"/>`,
three:`<circle cx="107" cy="109" r="78" fill="${sh}" opacity=".25"/><circle cx="100" cy="100" r="78" fill="${P}"/><g fill="${M}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M36 95A64 64 0 0 1 164 95z"/><path d="M36 106H95V164A64 64 0 0 1 36 106z"/><path d="M105 106H164A64 64 0 0 1 105 164z"/></g>`,
bowl:`<ellipse cx="106" cy="152" rx="66" ry="11" fill="${sh}" opacity=".25"/><path d="M26 82Q34 150 78 152h44q44-2 52-70z" fill="${P}"/><path d="M112 152h10q44-2 52-70h-20q-6 54-42 70z" fill="${S}"/><ellipse cx="100" cy="82" rx="74" ry="20" fill="${P}"/><ellipse cx="100" cy="84" rx="65" ry="15" fill="${S}"/><ellipse cx="102" cy="87" rx="58" ry="11" fill="${M}"/>`,
longbox:rr(35,27,144,162,12,'#10281a40')+rr(28,18,144,80,12,P)+rr(28,102,144,80,12,P)+rr(36,94,128,12,2,S)+well(40,29,120,57)+well(40,113,120,57),
box:rr(63,19,88,172,12,'#10281a40')+rr(56,10,88,86,12,P)+rr(56,100,88,86,12,P)+rr(63,92,74,12,2,S)+well(67,21,66,62)+well(67,113,66,62),
thali:`<circle cx="108" cy="110" r="86" fill="${sh}" opacity=".25"/><circle cx="100" cy="100" r="86" fill="${P}"/><g fill="${M}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><circle cx="100" cy="100" r="31"/><ellipse cx="82" cy="43" rx="14" ry="17" transform="rotate(-14 82 43)"/><ellipse cx="118" cy="43" rx="14" ry="17" transform="rotate(14 118 43)"/>`+[0,1,2,3,4,5].map(n=>{const a=(-47+n*46.2)*Math.PI/180,b=a+.70,q=(t,d)=>(100+d*Math.cos(t)).toFixed(1)+' '+(100+d*Math.sin(t)).toFixed(1);return`<path d="M${q(a+.05,42)}L${q(a,74)}A74 74 0 0 1 ${q(b,74)}L${q(b-.05,42)}A42 42 0 0 0 ${q(a+.05,42)}z"/>`}).join('')+'</g>',
cup:`<ellipse cx="108" cy="181" rx="44" ry="8" fill="${sh}" opacity=".25"/><path d="M50 30h100L136 172q-1 9-10 9H74q-9 0-10-9z" fill="#c99a62"/><path d="M118 30h32L136 172q-1 9-10 9h-20z" fill="#a87a45"/>`+[62,75,88,101,114,127,139].map(x=>`<path d="M${x} 36 ${100+(x-100)*.72} 176" stroke="#8d6232" stroke-width="2.500" opacity=".55"/>`).join('')+`<ellipse cx="100" cy="30" rx="54" ry="12" fill="${P}"/><ellipse cx="100" cy="31" rx="46" ry="8" fill="${S}"/>`,
tray:rr(21,43,172,130,14,'#10281a40')+rr(14,34,172,130,14,P)+well(26,46,44,46)+well(77,46,44,46)+well(128,46,46,46)+well(26,99,88,53)+well(121,99,53,53)};
const pic=i=>`<svg viewBox="0 0 200 200" aria-hidden="true"><g class="a"><g transform="translate(100 100) scale(${i.s}) translate(-100 -100)">${art[i.d]}</g></g></svg>`;
const unit=n=>n==1?'pack':'packs';
function peek(k){const a=k=='all'?['plate','bowl','cup','box']:[{plate:'thali',clam:'longbox'}[k]||k];$('peek').className='n'+a.length;$('peek').innerHTML=a.map(d=>pic({d,s:.92})).join('')}
$('kind').innerHTML=cats.map(([v,t])=>`<button data-v="${v}" id="k-${v}">${t}<span>${items.filter(i=>v=='all'||i.k==v).length}</span></button>`).join('');
for(const e of['pointerover','focusin'])$('kind').addEventListener(e,x=>{const b=x.target.closest('button');if(b)peek(b.dataset.v)});
$('kind').addEventListener('pointerleave',()=>peek(st.kind));
$('cmp').tBodies[0].innerHTML=cmp.map(([h,a,b,c])=>`<tr><th scope="row">${h}</th><td class="us" data-l="Bagasse">${a}</td><td data-l="Foam">${b}</td><td data-l="Lined paper plates">${c}</td></tr>`).join('');
$('who').innerHTML=who.map(([h,t,d],n)=>`<article>${pic({d,s:.85})}<div><h3>${h}</h3><p>${t}</p><button data-w="${n}" aria-label="Start a list for ${h}">Start this list</button></div></article>`).join('');
$('who').onclick=e=>{const w=who[e.target.dataset.w];if(!w)return;st.mode=w[4];w[3].filter(i=>items.some(p=>p.id==i&&!off(p))).forEach(i=>st.list[i]??=1);all();$('order').scrollIntoView()};
function grid(){
 if(!cats.some(c=>c[0]==st.kind))st.kind='all';
 for(const g of['mode','kind'])for(const b of $(g).children)b.setAttribute('aria-pressed',b.dataset.v==st[g]);
 peek(st.kind);const all=st.kind=='all',sets=cats.slice(1).filter(c=>all||c[0]==st.kind).map(([k,n])=>[n,items.filter(i=>i.k==k)]).filter(s=>s[1].length);
 $('grid').innerHTML=sets.map(([n,sel])=>`<section>${all?`<h3>${n}</h3>`:''}<div class="few n${sel.length}" style="--n:${Math.min(sel.length,4)}">${sel.map(card).join('')}</div></section>`).join('')}
// Items that can't be ordered stay on the page, but never count as part of an order. The inventory decides which
// ('none': not matched to a product there). `available` in products.js is used only while the inventory can't be reached.
// Sold-out items are left out of an order too, but a business can still ask for a quote on them.
const gone=i=>st.mode=='home'&&stock[i.id]=='out',off=i=>gone(i)||(stock[i.id]?stock[i.id]=='none':i.no);
// Items without a price can be on a wholesale list, but not on an order.
const listed=i=>st.list[i.id]&&!off(i)&&(st.mode=='trade'||i.cents);
const card=i=>{const home=st.mode=='home',q=gone(i)||home&&!i.cents?0:st.list[i.id];return`<article><h4>${i.page?`<a href="${i.page}">${i.n}</a>`:i.n}</h4><p>${i.u}</p>${i.size?`<p class="size">${i.size}</p>`:''}${i.mw?'<p class="mw"><svg width="24" height="18" viewBox="0 0 24 18" aria-hidden="true"><rect x="1" y="1" width="22" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 7q2-2.500 4 0t4 0M5 12q2-2.500 4 0t4 0M18 5v8" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/></svg>Microwave safe</p>':''}${pic(i)}<div class="buy">${off(i)&&!gone(i)?'<b class="off">Not available right now</b>':`<b>${st.mode=='home'?`<strong${i.cents?'':' class="ask"'}>${i.cents?usd(i.cents):'Ask for price'}</strong>`:''}${i.per?i.per+' per pack':st.mode=='trade'?'Ask for pack size':''}${st.mode=='trade'&&i.box?`<br>${i.box.toLocaleString('en-US')} per case`:''}</b>${q?`<div class="step"><button id="less-${i.id}" data-id="${i.id}" data-n="-1" aria-label="One ${unit(1)} fewer, ${i.n}">−</button><span>${q}</span><button id="add-${i.id}" data-id="${i.id}" data-n="1" aria-label="One ${unit(1)} more, ${i.n}">+</button></div>`:gone(i)?'<button class="btn" disabled>Sold out</button>':home&&!i.cents&&WA?`<a class="btn" href="https://wa.me/${WA}?text=${encodeURIComponent('Hello, what is the price of your '+i.n+'?')}" target="_blank" rel="noopener" aria-label="Ask for the price, ${i.n}">Ask us</a>`:`<button class="btn" id="add-${i.id}" data-id="${i.id}" data-n="1" aria-label="Add ${i.n}">Add</button>`}`}</div></article>`};
const sum=()=>items.reduce((t,i)=>t+i.cents*(listed(i)?st.list[i.id]:0),0);
const ask=()=>items.some(i=>listed(i)&&!i.cents);
function list(){
 const on=items.filter(listed);
 const out=items.filter(i=>st.list[i.id]&&off(i)).map(i=>`<div class="off"><span>${i.n} is ${gone(i)?'sold out':'not available right now'}, so it’s not included.</span><button type="button" data-x="${i.id}" aria-label="Remove ${i.n}">Remove</button></div>`).join('');
 $('list').innerHTML=out+(on.length?on.map(i=>`<div><span>${i.n}</span><input type="number" min="1" max="9999" id="q-${i.id}" data-id="${i.id}" value="${st.list[i.id]}" aria-label="Number of ${unit(2)}, ${i.n}">${unit(st.list[i.id])}${st.mode=='home'?`<b>${i.cents?usd(i.cents*st.list[i.id]):'Ask'}</b>`:''}<button type="button" data-x="${i.id}" aria-label="Remove ${i.n}">Remove</button></div>`).join('')+(st.mode=='home'?'':'<p>We’ll reply with a price for this quantity.</p>'):'<p>Nothing added yet. <a href="#range">Pick from the range</a>, or just write to us below.</p>')}
const WA=SITE.whatsapp&&PHONE?PHONE.replace(/\D/g,''):'';
const dollars=c=>c%100?usd(c):'$'+(c/100).toLocaleString('en-US');
const zones=DELIVERY.minimums,far=zones.at(-1).upToMiles;
const local=DELIVERY.local,meet=DELIVERY.meet;
const cost=z=>`delivery is ${z.fee===0?'free':z.fee?dollars(z.fee*100):'available'} on orders of ${dollars(z.minimum*100)} or more.`;
const rules=[local&&`In ${local.town} (${local.zips.join(', ')}), ${cost(local)}`,...zones.map(z=>`Up to ${z.upToMiles} miles from Canton, ${cost(z)}`),
'We’ll confirm the delivery day with you.',
meet&&`Farther away, up to ${meet.upToMiles} miles, orders of ${dollars(meet.minimum*100)} or more can ask to meet us at a pickup point closer to you. We agree the place before you pay.`,
DELIVERY.pickup&&`Pick up in ${DELIVERY.pickup} with no minimum.`,'We don’t ship.'].filter(Boolean).join(' ');
document.querySelectorAll('[data-rules]').forEach(p=>p.textContent=rules);
// Questions with nothing on the list can always be sent.
const delivery=()=>items.some(listed)?deliveryCheck({zip:$('zip').value,cents:sum(),unpriced:ask(),quote:st.mode=='trade',pickup:st.pickup},DELIVERY,ZIP_POINTS):null;
const about=d=>`about ${Math.max(1,Math.round(d.miles))} ${Math.round(d.miles)>1?'miles':'mile'}`;
const told=d=>({
'no-zip':()=>'Enter your 5-digit delivery ZIP code to see if we deliver to you.',
'unknown-zip':()=>'We couldn’t find that ZIP code. Please check it, and use a street address ZIP, not a PO box. If it’s right, call or email us.',
'too-far':()=>`Sorry, that ZIP code is too far for us. We deliver up to ${far} miles from Canton and don’t ship.`,
'under-meet':()=>`We deliver up to ${far} miles from Canton, and your ZIP code is ${about(d)} away. Add ${usd(d.short)} more to ask us to meet you at a pickup point closer to you.`,
meet:()=>`We don’t deliver to your ZIP code, but we may be able to meet you at a pickup point closer to you. Send this as a request, and we’ll agree the place before you pay.`,
'under-minimum':()=>d.fee===0?`Delivery to you is free on orders of ${dollars(d.minimum)} or more. Add ${usd(d.short)} more to send this order.`:`The minimum order for your ZIP code is ${dollars(d.minimum)}. Add ${usd(d.short)} more to send this order.`,
unpriced:()=>`We deliver to you, and your order meets the ${dollars(d.minimum)} minimum. We’ll reply with the missing prices and confirm the delivery day.`,
pickup:()=>`Pick up in ${DELIVERY.pickup}, with no minimum order. We’ll send you the address and a time when we confirm.`,
quote:()=>'We deliver to your ZIP code. We’ll reply with a price and confirm delivery.',
ok:()=>d.fee===0?`Delivery to you is free, and your order meets the ${dollars(d.minimum)} minimum. We’ll confirm the delivery day with you.`:`We deliver to you, and your order meets the ${dollars(d.minimum)} minimum. We’ll confirm the delivery day with you.`}[d.reason]());
function msg(){
 const on=items.filter(listed),home=st.mode=='home'&&on.length>0,d=delivery(),few=home?on.filter(i=>stock[i.id]=='short'):[],wait=home&&on.some(i=>stock[i.id]=='ask'),stop=!!few.length||!!d&&!d.ok;
 const said=few.length?`We have some, but not ${few.map(i=>st.list[i.id]+' '+unit(st.list[i.id])+' of '+i.n).join(' or ')}. Try a smaller number, or message us about a larger order.`:d?told(d)+(d.payable&&wait?' We’ll check stock for you before you pay.':''):'';
 if($('check').textContent!=said)$('check').textContent=said;
 for(const b of $('how').children)b.setAttribute('aria-pressed',!!b.dataset.v==!!st.pickup);
 $('where').hidden=!!st.pickup;$('instead').hidden=!DELIVERY.pickup||!['under-minimum','under-meet','meet','too-far','unknown-zip'].includes(d?.reason);
 $('check').className=stop?'stop':'';$('copy').disabled=stop;
 const c=on.length;$('count').textContent=c?`Order (${c})`:'Order';
 const tax=Math.round(sum()*TAX_PERCENT/100),fee=d?.ok?d.fee:null; // null: no charge set, so nothing is shown
 $('total').hidden=!home;$('total').innerHTML=home?[['Subtotal',sum()],[`Sales tax (${TAX_PERCENT}%)`,tax],...(fee==null?[]:[['Delivery',fee]]),['Total',sum()+tax+(fee||0)]].map(([t,n])=>`<div><dt>${t}</dt><dd>${t=='Delivery'&&!n?'Free':usd(n)}</dd></div>`).join(''):'';
 $('buy').hidden=!home||down;$('talk').hidden=home&&!down;$('oops').hidden=!(home&&down);
 $('send').disabled=stop||busy;$('send').textContent=busy?'Placing your order…':d?.ok&&(!d.payable||wait)?'Send request':'Place order';
 $('then').textContent=d?.ok&&(!d.payable||wait)?'You don’t pay now. We’ll contact you first.':'You’ll get an order number and pay by Zelle.';
 $('reachme').textContent=home?'Phone number':'Phone or email';
 const v=i=>$(i).value.trim();
 $('msg').value=['Hello Captain Planet LLC,','',on.length?st.mode=='home'?'I’d like to order:':'I’d like a wholesale quote for:':'I have a question about your products.',...on.map(i=>`- ${i.n}: ${st.list[i.id]} ${unit(st.list[i.id])}${i.per?` (${(st.list[i.id]*i.per).toLocaleString('en-US')} pieces)`:''}${st.mode=='home'?', '+(i.cents?usd(i.cents*st.list[i.id]):'please send price'):''}`),on.length&&st.mode=='home'&&`Subtotal before tax: ${usd(sum())}${ask()?' (without items to be priced)':''}`,'',st.pickup?`Pickup in ${DELIVERY.pickup}`:(v('place')||v('zip'))&&(d?.reason=='meet'?'My area: ':'Deliver to: ')+[v('place'),v('zip')].filter(Boolean).join(' ')+(d?.ok?` (${about(d)} away)`:''),d?.ok&&d.fee!=null&&d.reason!='quote'&&`Delivery: ${d.fee?usd(d.fee):'free'}`,d?.reason=='meet'&&'Request: can we meet at a pickup point closer to me? I’ll wait to pay until we agree the place.',v('extra'),v('name')&&'Name: '+v('name'),v('contact')&&'Contact: '+v('contact')].filter((x,n,a)=>x||n==1||(n>2&&x===''&&/^(- |Subtotal)/.test(a[n-1]||''))).join('\n');
 $('say').textContent='';save();
 for(const b of[$('wa')]){if(stop){b.setAttribute('aria-disabled','true');b.removeAttribute('href')}else b.removeAttribute('aria-disabled')}
 if(stop)$('mail').setAttribute('aria-disabled','true');else $('mail').removeAttribute('aria-disabled');if(!mailing){$('mail').disabled=false;$('mail').textContent='Send email'}
 if(stop)return;
 if(WA)$('wa').href=`https://wa.me/${WA}?text=${encodeURIComponent($('msg').value)}`;
}
const all=()=>{grid();list();msg();look()};
const KEY='captain-planet-order-2';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({mode:st.mode,list:st.list,placed}))}catch{}};
const load=()=>{try{const o=JSON.parse(localStorage.getItem(KEY));if(!o)return;if(o.mode=='trade')st.mode='trade';if(o.placed?.number&&Date.now()-o.placed.at<864e5)placed=o.placed;for(const p of items){const q=Math.floor(o.list?.[p.id]);if(q>0)st.list[p.id]=Math.min(q,9999)}}catch{}};
// ---- Placing an order. worker.mjs checks everything again and works out the total.
const post=async(path,body)=>{const r=await fetch(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});return{status:r.status,body:await r.json()}};
const wants=()=>Object.fromEntries(items.filter(listed).map(i=>[i.id,st.list[i.id]]));
// Asks the inventory what is left. If it can't be reached, nothing is marked sold out and the order itself is checked later.
let timer,turn=0,asked='';
function look(){
 if(JSON.stringify(wants())==asked)return;clearTimeout(timer);
 timer=setTimeout(async()=>{const want=wants(),mine=++turn;try{const r=await post('/api/stock',{list:want});if(mine!=turn||r.status!=200)return;asked=JSON.stringify(want);const old=JSON.stringify(stock),was=items.map(off).join();stock=r.body.stock;if(JSON.stringify(stock)!=old){const at=document.activeElement?.id;grid();if(items.map(off).join()!=was)list();msg();if(at&&document.activeElement?.id!=at)$(at)?.focus()}}catch{}},350)}
// Coming back to an open page asks again, so it doesn't keep showing old stock.
document.addEventListener('visibilitychange',()=>{if(!document.hidden){asked='';look()}});
function done(){
 const p=placed,z=p?.zelle;$('done').hidden=!p;document.querySelector('#order .split').hidden=!!p;document.querySelector('#order [data-rules]').hidden=!!p;$('order').querySelector('h2').textContent=p?p.payable?'Thank you. Your order is saved.':'Thank you. We have your request.':'Your order';if(!p)return;
 const help=WA?`<a href="https://wa.me/${WA}?text=${encodeURIComponent(`Hello, I have a question about ${p.number}.`)}" target="_blank" rel="noopener">Message us on WhatsApp</a>`:'';
 $('done').innerHTML=`<div class="slip"><p>${p.payable?'Order':'Request'} number</p><b class="num">${p.number}</b><p>Total with tax${p.fee?' and delivery':''}</p><b class="num">${usd(p.total)}</b></div>`+(p.payable?`<div class="slip pay"><h3>Pay ${usd(p.total)} by Zelle</h3>${z?.qr?`<figure><img src="${z.qr}" alt="Zelle QR code for ${z.name}" width="240" height="240"><figcaption class="onphone">Or scan this code from another device.</figcaption></figure>`:'<p>We’ll send our Zelle QR code to your phone.</p>'}<ol>${z?.qr?`<li><span class="onphone">Open your bank’s app, choose Zelle, and send ${usd(p.total)} to</span><span class="ondesk">Scan this code with your bank’s app, or send ${usd(p.total)} with Zelle to</span> <strong>${z.contact}</strong>. <button type="button" id="copyto">Copy email</button></li><li>Check that the name shown is <strong>${z.name}</strong>.</li>`:''}<li>Write <strong>${p.number}</strong> in the payment note.</li><li>We’ll contact you to confirm your ${p.pickup?'pickup time and address':'delivery day'} once the payment arrives.</li></ol><p>We’re holding your items until ${new Date(p.at+864e5).toLocaleString('en-US',{weekday:'long',hour:'numeric',minute:'2-digit'})}.</p></div>`:`<div class="slip pay"><h3>Please don’t pay yet</h3><p>${p.meet?'We’ll call or message you to agree a place to meet, and then send you the payment details.':'We’ll check stock, then call or message you with the payment details.'}</p></div>`)+`<div class="row">${help}<button class="btn line" type="button" id="again">Start a new order</button></div>`;
 const cp=$('copyto');if(cp)cp.onclick=async()=>{try{await navigator.clipboard.writeText(z.contact);cp.textContent='Copied'}catch{getSelection().selectAllChildren(cp.previousElementSibling);cp.textContent='Selected, now copy it'}};
 $('again').onclick=()=>{placed=null;done();all();$('range').scrollIntoView()}}
let key=null,sent='';
$('send').onclick=async()=>{
 if(busy)return;const v=i=>$(i).value.trim(),digits=v('contact').replace(/\D/g,'').length;
 for(const[i,bad,why]of[['name',!v('name'),'Please enter your name.'],['contact',digits<10||digits>15,'Please enter your phone number with area code.'],['place',!st.pickup&&delivery().reason=='ok'&&!v('place'),'Please enter the address to deliver to.']]){$(i).setCustomValidity(bad?why:'');if(bad){$(i).reportValidity();return}}
 const order={list:wants(),name:v('name'),contact:v('contact'),pickup:!!st.pickup,zip:v('zip'),address:v('place'),note:v('extra')},same=JSON.stringify(order);
 // A second try of the same order keeps its key, so it can't be saved twice.
 if(same!=sent){sent=same;key=crypto.randomUUID()}
 busy=true;msg();let r;try{r=await post('/api/order',{...order,key})}catch{r={status:0}}busy=false;
 if(r.status==200){placed={...r.body,at:Date.now()};st.list={};key=null;sent='';asked='';all();done();$('order').scrollIntoView();$('done').focus({preventScroll:true})}
 else if(r.body?.error=='stock'){stock={...stock,...r.body.stock};asked='';all();$('list').scrollIntoView({block:'center'})}
 else{down=true;msg();$('oops').scrollIntoView({block:'center'})}};
for(const f of['name','contact','place','extra'])$(f).addEventListener('input',()=>$(f).setCustomValidity(''));
for(const g of['mode','kind'])$(g).onclick=e=>{const v=e.target.closest('button')?.dataset.v;if(v){st[g]=v;all()}};
$('grid').onclick=e=>{const b=e.target.closest('[data-id]');if(!b)return;const i=b.dataset.id,q=(st.list[i]||0)+ +b.dataset.n;q>0?st.list[i]=Math.min(q,9999):delete st.list[i];all();($(b.id)||$('add-'+i)).focus()};
$('list').addEventListener('input',e=>{st.list[e.target.dataset.id]=Math.min(9999,Math.max(1,Math.floor(+e.target.value)||1));msg();look()});
$('list').addEventListener('change',list);
$('list').onclick=e=>{const x=e.target.dataset.x;if(x){delete st.list[x];all()}};
$('form').onsubmit=e=>e.preventDefault();
F.forEach(f=>$(f).addEventListener('input',msg));
$('how').hidden=!DELIVERY.pickup;$('pick').textContent=`Pick up in ${DELIVERY.pickup}`;$('instead').textContent=`Pick up in ${DELIVERY.pickup} instead`;
$('how').onclick=e=>{const b=e.target.closest('button');if(b){st.pickup=!!b.dataset.v;msg()}};
$('instead').onclick=()=>{st.pickup=true;msg();$('pick').focus()};
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{st.mode=b.dataset.go;all();$('range').scrollIntoView()});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('msg').value);$('say').textContent='Copied. Paste it into an email or text to us.'}catch{$('msg').select();$('say').textContent='Message selected. Press Ctrl+C or Cmd+C to copy it.'}};
// While the order can't be sent yet, these buttons lead to the reason instead of doing nothing.
const why=()=>{$('check').scrollIntoView({block:'center'});const d=delivery();if(d&&!d.ok&&!st.pickup)$('zip').focus({preventScroll:true})};
$('wa').addEventListener('click',()=>{if(!$('wa').href)why()});
// The shop sends the email itself (worker.mjs), so it doesn't matter which email app a customer has, if any.
let mailing=false;
$('mail').onclick=async()=>{
 if(mailing)return;if($('mail').getAttribute('aria-disabled'))return why();
 const v=i=>$(i).value.trim(),c=v('contact'),digits=c.replace(/\D/g,'').length;
 for(const[i,bad,say]of[['name',!v('name'),'Please enter your name.'],['contact',!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c)&&(digits<10||digits>15),'Please enter your email, or your phone number with area code, so we can reply.'],['extra',!items.some(listed)&&!v('extra'),'Please write your question here.']]){$(i).setCustomValidity(bad?say:'');if(bad){$(i).reportValidity();return}}
 mailing=true;$('mail').disabled=true;$('mail').textContent='Sending…';$('say').textContent='';
 const text=$('msg').value;let r;try{r=await post('/api/message',{text,name:v('name'),contact:c,trap:$('trap').value})}catch{r={status:0}}
 mailing=false;const ok=r.status==200;$('mail').textContent=ok?'Email sent':'Send email';$('mail').disabled=ok&&$('msg').value==text;
 $('say').textContent=ok?`Sent. We’ll reply to ${c}.`:r.status==429?'Please wait a minute, then try again.':`We couldn’t send your email just now. Please use WhatsApp, or press Copy message and send it to ${EMAIL}.`};
$('mail').hidden=!EMAIL;$('wa').hidden=!WA;
const links=[EMAIL&&['mailto:'+EMAIL,EMAIL],PHONE&&['tel:'+PHONE.replace(/[^+\d]/g,''),PHONE]].filter(Boolean);
for(const box of[$('reach'),$('foot')]){box.replaceChildren(...links.map(([h,t])=>{const a=document.createElement('a');a.href=h;a.textContent=t;return a}))}
if(!links.length)$('reach').textContent='Email and phone will appear here before launch.';
const menu=o=>{$('menu').setAttribute('aria-expanded',o);$('links').classList.toggle('open',o)};
$('menu').onclick=()=>menu($('menu').getAttribute('aria-expanded')!='true');
$('links').addEventListener('click',()=>menu(false));
document.addEventListener('click',e=>{if(!e.target.closest('nav'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&$('links').classList.contains('open')){menu(false);$('menu').focus()}});
// hero drawing
const leaf=(x,y,w,h,c)=>`<path d="M${x} ${y}Q${x+w*.45} ${y-h} ${x+w} ${y+h*.35} ${x+w*.5} ${y-h*.45} ${x} ${y+14}z" fill="${c}"/>`;
$('far').innerHTML=[-290,-190,-90,20,130,235,590,700,790,900,1010,1090].map((x,n)=>{const y=170+n%3*45;return`<rect x="${x}" y="${y}" width="13" height="350"/>`+leaf(x+6,y+8,100,80,'#2f7d4c')+leaf(x+6,y+8,-100,86,'#2f7d4c')+leaf(x+6,y+70,n%2?90:-90,60,'#2f7d4c')}).join('');
$('canes').innerHTML=[[-250,190],[-50,130],[110,170],[495,150],[745,120],[840,190],[1040,150]].map(([x,y],n)=>{let o=`<g class="sway"><rect x="${x}" y="${y}" width="28" height="${512-y}" rx="6" fill="url(#cn)"/>`;for(let k=y+48;k<490;k+=70)o+=`<rect x="${x-3}" y="${k}" width="34" height="8" rx="4" fill="#e0a3c6"/>`;return o+leaf(x+14,y+6,150,115,'#69b45a')+leaf(x+14,y+6,-150,110,'#4b9a4c')+leaf(x+14,y+20,70,150,'#7cc06a')+leaf(x+14,y+130,n%2?125:-125,80,'#7cc06a')+'</g>'}).join('');
const bowl=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-104 0Q-94 84-36 86H36Q94 84 104 0z" fill="url(#pu)"/><path d="M26 86H36Q94 84 104 0H80Q74 66 26 86z" fill="#bdb594" opacity=".6"/><ellipse rx="104" ry="22" fill="#fffdf3"/><ellipse cy="2" rx="93" ry="17" fill="url(#inn)"/></g>`;
const box=y=>`<g transform="translate(925 ${y})"><path d="M-118 0H118L104 44Q102 52 92 52H-92Q-102 52-104 44z" fill="url(#pu)"/><path d="M66 0H118L104 44Q102 52 92 52H54z" fill="#bdb594" opacity=".5"/><path d="M-118 0-104-34Q-101-42-91-42H91Q101-42 104-34L118 0z" fill="#f4eed9"/><path d="M-122-4H122V6H-122z" fill="#fffdf3"/><path d="M-22 6H22V14q0 7-7 7H-15q-7 0-7-7z" fill="#cfc7a8"/></g>`;
$('extra2').innerHTML=[460,436,412].map(y=>bowl(-110,y)).join('')+[494,400].map(box).join('');
$('stack').innerHTML=[0,1,2,3,4,5].map(n=>{const y=545-n*19;return`<path d="M110 ${y-12}Q150 ${y+22} 230 ${y+24}H430Q510 ${y+22} 550 ${y-12}z" fill="#bdb594"/><ellipse cx="330" cy="${y-14}" rx="222" ry="34" fill="url(#pu)"/>`}).join('')+'<ellipse cx="330" cy="438" rx="165" ry="21" fill="url(#inn)"/>';
const hot=window.claude?.hot,start=d=>{if(d?.st){st=d.st;F.forEach(f=>$(f).value=d.f?.[f]||'')}all()};
hot?.snapshot?.(()=>({st,f:Object.fromEntries(F.map(f=>[f,$(f).value]))}));
load();
// A product page links here with ?add=<id>. Put one pack on the list, then drop it from the address so a refresh doesn't matter.
{const u=new URL(location),a=u.searchParams.get('add');if(a){if(items.some(p=>p.id==a)){st.mode='home';st.list[a]??=1}u.searchParams.delete('add');history.replaceState(null,'',u)}}
done();all();hot?.ready?hot.ready(start):start(hot?.data);
}
