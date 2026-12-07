
// ALBERTO - External JS
const products=[
{name:"Alberto Vintage 1940",cat:"vintage",price:18500,img:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600",desc:"Classic vintage leather strap, handcrafted brass dial."},
{name:"Heritage Classic Gold",cat:"vintage",price:24500,img:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600",desc:"Gold plated vintage watch with Roman numerals."},
{name:"Royal Luxury Chrono",cat:"luxury",price:85000,img:"https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600",desc:"Luxury chronograph, sapphire glass, steel body."},
{name:"Diamond Elite",cat:"luxury",price:125000,img:"https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=600",desc:"Premium luxury with diamond bezel and Italian leather."},
{name:"Alberto Smart Fit Pro",cat:"smart",price:32500,img:"https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600",desc:"AMOLED, Heart Rate, GPS, 10 Days Battery."},
{name:"Smart Pulse X2",cat:"smart",price:28900,img:"https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600",desc:"Bluetooth calling, SpO2, Waterproof Smart Watch."},
{name:"Grand Wall Clock Oak",cat:"clock",price:15500,img:"https://images.unsplash.com/photo-1563866921222-9c3b2c2f1a5a?w=600",desc:"Brown wooden wall clock, silent movement."},
{name:"Modern Beige Clock",cat:"clock",price:9800,img:"https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=600",desc:"Minimal beige wall clock for living room."},
];

function renderProducts(filter='all'){
  let grid=document.getElementById('productGrid'); grid.innerHTML='';
  let list=products.filter(p=>filter=='all'||p.cat==filter);
  list.forEach(p=>{
    grid.innerHTML+=`<div class="col-md-3 col-sm-6 fade-section"><div class="card-watch" onclick="openProduct('${p.name}')"><img src="${p.img}"><div class="p-3"><span class="badge-line">${p.cat.toUpperCase()}</span><h5 class="mt-2">${p.name}</h5><p class="text-muted small">${p.desc.substring(0,45)}...</p><div class="d-flex justify-content-between align-items-center"><span class="price">Rs. ${p.price.toLocaleString()}</span><button class="btn-brown" style="padding:6px 15px;font-size:13px">View</button></div></div></div></div>`;
  });
  let pt=document.getElementById('priceTable'); pt.innerHTML='';
  products.forEach(p=>{ pt.innerHTML+=`<tr><td>${p.name}</td><td>${p.cat}</td><td>Rs. ${p.price.toLocaleString()}</td><td>2 Years</td></tr>`});
}
function filterProducts(cat,btn){
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active')); btn.classList.add('active');
  renderProducts(cat);
}
function openProduct(name){
  let p=products.find(x=>x.name==name);
  document.getElementById('mTitle').innerText=p.name;
  document.getElementById('mImg').src=p.img;
  document.getElementById('mDesc').innerText=p.desc;
  document.getElementById('mPrice').innerText='Rs. '+p.price.toLocaleString();
  document.getElementById('mCat').innerText=p.cat;
  new bootstrap.Modal(document.getElementById('productModal')).show();
}
renderProducts();

// VISITOR COUNT
let v=localStorage.getItem('alberto_visits')||1200; v=parseInt(v)+1; localStorage.setItem('alberto_visits',v); document.getElementById('visitorCount').innerText=v;

// MENU ACTIVE ON CLICK
document.querySelectorAll('.nav-link').forEach(l=>{ l.addEventListener('click',function(){ document.querySelectorAll('.nav-link').forEach(x=>x.classList.remove('active')); this.classList.add('active'); })});

// LOADER FADE OUT
window.addEventListener('load',()=>{ setTimeout(()=>{ let l=document.getElementById('loader'); l.style.opacity='0'; setTimeout(()=>l.style.display='none',1000); },1200); });

// TICKER - Date, Time, Location
let userLoc="Karachi, Pakistan";
function updateTicker(){
  let now=new Date();
  document.getElementById('tickerText').innerText=`📅 ${now.toLocaleDateString()}  ⏰ ${now.toLocaleTimeString()}  📍 Location: ${userLoc}  |  ALBERTO - Timeless Elegance  |  Free Delivery All Over Pakistan  |  Call: +92 21 34567890   `;
}
setInterval(updateTicker,1000); updateTicker();
if(navigator.geolocation){ navigator.geolocation.getCurrentPosition(pos=>{ userLoc=`Lat: ${pos.coords.latitude.toFixed(2)}, Lng: ${pos.coords.longitude.toFixed(2)}`; },()=>{ userLoc="Karachi, Pakistan"; }); }

