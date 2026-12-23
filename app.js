'use strict';
// CAMBIA este número por el WhatsApp real de la tienda (código de país 51 + número de 9 dígitos).
const WHATSAPP = '51999999999'; // Número de ejemplo. No publiques sin cambiarlo.
// Sustituye las imágenes de demostración por fotos propias con permiso de uso.
const products = [
  {id:1,name:'Blazer Essential',category:'Mujer',price:189,size:'S / M / L',badge:'NUEVO',image:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=85'},
  {id:2,name:'Camisa Oxford',category:'Hombre',price:119,size:'S / M / L / XL',badge:'POPULAR',image:'https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=700&q=85'},
  {id:3,name:'Polera Minimal',category:'Unisex',price:99,size:'S / M / L',badge:'',image:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=85'},
  {id:4,name:'Vestido Aura',category:'Mujer',price:159,size:'S / M / L',badge:'NUEVO',image:'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=85'},
  {id:5,name:'Chaqueta Urban',category:'Hombre',price:219,size:'M / L / XL',badge:'',image:'https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=700&q=85'},
  {id:6,name:'Camiseta Classic',category:'Unisex',price:69,size:'S / M / L / XL',badge:'',image:'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=700&q=85'},
  {id:7,name:'Conjunto Relax',category:'Mujer',price:179,size:'S / M / L',badge:'',image:'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=85'},
  {id:8,name:'Sobrecamisa Terra',category:'Hombre',price:149,size:'S / M / L / XL',badge:'',image:'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=700&q=85'}
];
const currency = amount => `S/ ${amount.toFixed(2)}`;
const byId = id => document.getElementById(id);
const storeKey = 'nova-demo-cart';
let cart = {};
try {const saved = JSON.parse(localStorage.getItem(storeKey) || '{}'); if(saved && typeof saved === 'object' && !Array.isArray(saved)){cart = Object.fromEntries(Object.entries(saved).filter(([id,qty]) => products.some(p=>p.id===Number(id)) && Number.isInteger(qty) && qty>0 && qty<=99));}} catch(e){cart={};}
let activeFilter = 'Todos';
function renderProducts(){
  byId('products').innerHTML=products.filter(p=>activeFilter==='Todos'||p.category===activeFilter).map(p=>`
    <article class="product"><div class="product-image"><img src="${p.image}" alt="Imagen de referencia de ${p.name}" loading="lazy" onerror="this.style.display='none'">${p.badge?`<span class="pill">${p.badge}</span>`:''}</div>
    <div class="prod-info"><div class="prod-type">${p.category} · ${p.size}</div><h3 class="prod-name">${p.name}</h3><div class="prod-price">${currency(p.price)}</div><button type="button" class="add" data-add="${p.id}">+ Añadir a la bolsa</button></div></article>`).join('');
}
function save(){try{localStorage.setItem(storeKey,JSON.stringify(cart));}catch(e){} renderCart();}
function renderCart(){
  const entries=Object.entries(cart).map(([id,qty])=>({p:products.find(p=>p.id===Number(id)),qty})).filter(e=>e.p);
  const count=entries.reduce((acc,e)=>acc+e.qty,0),sum=entries.reduce((acc,e)=>acc+e.qty*e.p.price,0);
  byId('count').textContent=count; byId('subtotal').textContent=currency(sum);byId('checkout').disabled=!count;
  byId('cartItems').innerHTML=entries.length? entries.map(({p,qty})=>`<div class="cart-entry"><div><strong>${p.name}</strong><p>${currency(p.price)} · ${p.category}</p></div><div class="qty"><button type="button" data-qty="${p.id}" data-delta="-1" aria-label="Quitar una unidad de ${p.name}">−</button><span>${qty}</span><button type="button" data-qty="${p.id}" data-delta="1" aria-label="Añadir una unidad de ${p.name}">+</button></div></div>`).join(''):'<p>Tu bolsa está vacía. ¡Explora la colección!</p>';
}
function notify(msg){const el=byId('toast');el.textContent=msg;el.classList.add('show');clearTimeout(notify.t);notify.t=setTimeout(()=>el.classList.remove('show'),2200);}
function toggleCart(open){const el=byId('cart');el.classList.toggle('open',open);el.setAttribute('aria-hidden',String(!open));el.inert=!open;byId('overlay').hidden=!open;document.body.style.overflow=open?'hidden':'';if(open)byId('cartClose').focus();else byId('cartOpen').focus();}
function chatUrl(message){return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;}
byId('products').addEventListener('click',e=>{const btn=e.target.closest('[data-add]');if(!btn)return;const id=btn.dataset.add;cart[id]=Math.min(99,(cart[id]||0)+1);save();notify('Producto añadido a la bolsa');});
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{activeFilter=b.dataset.filter;document.querySelectorAll('.filter').forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on));});renderProducts();}));
byId('cartItems').addEventListener('click',e=>{const b=e.target.closest('[data-qty]');if(!b)return;const id=b.dataset.qty;cart[id]=Math.max(0,Math.min(99,(cart[id]||0)+Number(b.dataset.delta)));if(cart[id]===0)delete cart[id];save();});
byId('cartOpen').addEventListener('click',()=>toggleCart(true));byId('cartClose').addEventListener('click',()=>toggleCart(false));byId('overlay').addEventListener('click',()=>toggleCart(false));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&byId('cart').classList.contains('open'))toggleCart(false);});
byId('checkout').addEventListener('click',()=>{const entries=Object.entries(cart).map(([id,qty])=>({p:products.find(p=>p.id===Number(id)),qty})).filter(e=>e.p);if(!entries.length)return;const total=entries.reduce((s,e)=>s+e.qty*e.p.price,0);const text=['Hola, quiero consultar disponibilidad y realizar este pedido:',...entries.map(({p,qty})=>`• ${p.name} x${qty} (${currency(p.price*qty)})`),`Subtotal referencial: ${currency(total)}`,'¿Me confirmas tallas disponibles, envío y medios de pago?'].join('\n');window.open(chatUrl(text),'_blank','noopener,noreferrer');});
byId('contactLink').addEventListener('click',e=>{e.preventDefault();window.open(chatUrl('Hola, quisiera información sobre la colección VELORA.'),'_blank','noopener,noreferrer');});
byId('year').textContent=new Date().getFullYear();renderProducts();renderCart();
