// Shared by the single-product pages: the phone menu, contact links and live stock.
// <main data-item="..."> names the product by its id in products.js.
{
const $=i=>document.getElementById(i),id=document.querySelector('main').dataset.item;
const menu=o=>{$('menu').setAttribute('aria-expanded',o);$('links').classList.toggle('open',o)};
$('menu').onclick=()=>menu($('menu').getAttribute('aria-expanded')!='true');
$('links').addEventListener('click',()=>menu(false));
document.addEventListener('click',e=>{if(!e.target.closest('nav'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&$('links').classList.contains('open')){menu(false);$('menu').focus()}});
// If the inventory can't be reached the button stays, and the order itself is checked later.
fetch('/api/stock',{method:'POST',headers:{'Content-Type':'application/json'},body:'{"list":{}}'}).then(r=>r.ok?r.json():null).then(r=>{
 const word=r?.stock?.[id];if(word!='out'&&word!='none')return;
 $('add').hidden=true;$('gone').hidden=false;$('gone').textContent=word=='out'?'Sold out right now. Message us to ask when it’s back.':'Not available right now.'}).catch(()=>{});
}
