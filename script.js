const products = [
  {id:1,name:"Pebble wireless speaker",category:"Tech",price:2499,tag:"Bestseller",image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85"},
  {id:2,name:"Form ceramic vase",category:"Home",price:1299,tag:"New",image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=85"},
  {id:3,name:"Everyday carry tote",category:"Style",price:899,tag:"Everyday pick",image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=85"},
  {id:4,name:"Studio headphones",category:"Tech",price:3299,tag:"Popular",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85"},
  {id:5,name:"Soft glow table lamp",category:"Home",price:1899,tag:"",image:"https://images.unsplash.com/photo-1507504031003-b417219a0 febrero?auto=format&fit=crop&w=700&q=85".replace("0 febrero","0")},
  {id:6,name:"Minimal wrist watch",category:"Style",price:2199,tag:"New",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85"},
  {id:7,name:"Daily notes journal",category:"Home",price:499,tag:"Little joy",image:"https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=85"},
  {id:8,name:"Pocket instant camera",category:"Tech",price:4599,tag:"Limited",image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=85"}
];
const money = n => "₹" + n.toLocaleString("en-IN");
let activeCategory = "All";
let cart = JSON.parse(localStorage.getItem("novacart-bag") || "[]");
const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

function renderProducts(){
  let list = products.filter(p => (activeCategory==="All" || p.category===activeCategory) && p.name.toLowerCase().includes(searchInput.value.toLowerCase()));
  if(sortSelect.value==="low") list.sort((a,b)=>a.price-b.price);
  if(sortSelect.value==="high") list.sort((a,b)=>b.price-a.price);
  grid.innerHTML = list.length ? list.map(p=>`<article class="product-card">
    <div class="product-photo"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="tag">${p.tag || p.category}</span><button class="quick-add" data-add="${p.id}">＋ Add to bag</button></div>
    <div class="product-info"><div><h3 class="product-name">${p.name}</h3><p class="product-category">${p.category} · NovaCart edit</p></div><span class="product-price">${money(p.price)}</span></div>
  </article>`).join("") : `<p class="empty-cart">No products found. Try another search.</p>`;
}
function saveCart(){localStorage.setItem("novacart-bag",JSON.stringify(cart));renderCart();}
function addToCart(id){const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});saveCart();showToast("Added to your bag ✳");}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();}
function renderCart(){
  const count=cart.reduce((s,x)=>s+x.qty,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("drawerCount").textContent=`(${count})`;
  document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><h3>${p.name}</h3><p>${money(p.price)}</p><div class="qty-controls"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">＋</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Remove ${p.name}">×</button></div>`}).join(""):`<p class="empty-cart">Your bag is taking a little break.<br>Find something lovely to add.</p>`;
  document.getElementById("subtotal").textContent=money(cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0));
}
function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2200);}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("backdrop").classList.add("show");document.getElementById("cartDrawer").setAttribute("aria-hidden","false");}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("backdrop").classList.remove("show");document.getElementById("cartDrawer").setAttribute("aria-hidden","true");}

document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)addToCart(Number(b.dataset.add));});
searchInput.addEventListener("input",renderProducts);sortSelect.addEventListener("change",renderProducts);
document.getElementById("cartItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]");const r=e.target.closest("[data-remove]");if(q)changeQty(Number(q.dataset.qty),Number(q.dataset.delta));if(r){cart=cart.filter(x=>x.id!==Number(r.dataset.remove));saveCart();}});
document.getElementById("openCart").addEventListener("click",openCart);document.getElementById("closeCart").addEventListener("click",closeCart);document.getElementById("backdrop").addEventListener("click",closeCart);
document.getElementById("checkoutButton").addEventListener("click",()=>{if(!cart.length){showToast("Your bag is empty");return;}showToast("Demo checkout — connect a payment gateway to accept orders.");});
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletterMessage").textContent="You're on the list — welcome to NovaCart! ✳";e.target.reset();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart();});
renderProducts();renderCart();
