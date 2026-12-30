// Replace the sample prices, descriptions and WhatsApp number before launch.
const WHATSAPP_NUMBER = "2348087597966"; // Use your number with country code, no + or spaces.
const products = [
  {id:1,name:"Big Attitude",size:"100ml",price:25000,notes:"A confident statement scent. Add your fragrance notes here."},
  {id:2,name:"Ameer",size:"100ml",price:30000,notes:"An expressive fragrance with a memorable character."},
  {id:3,name:"Oud Collection",size:"100ml",price:25000,notes:"A rich, distinctive oud-inspired fragrance."},
  {id:4,name:"Vanilla Essence",size:"50ml",price:15000,notes:"A warm, comforting fragrance with a soft vanilla character."},
  {id:5,name:"Lavender Mist",size:"50ml",price:15000,notes:"A fresh aromatic fragrance for everyday moments."},
  {id:6,name:"Citrus & Woods",size:"50ml",price:15000,notes:"Bright citrus balanced with a woody finish."}
];
let cart=[];
const naira=n=>"₦"+Number(n).toLocaleString("en-NG");
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("contactWhatsApp").href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello KESSELLE, I'd like to enquire about your fragrances.")}`;
function renderProducts(){
 document.getElementById("products").innerHTML=products.map(p=>`<article><div class="product-image"><div class="mini-cap"></div><div class="mini-bottle">KESSELLE</div></div><div class="product-info"><h3>${p.name}</h3><p>${p.notes}</p><div class="product-meta"><span class="price">${p.price?naira(p.price):"Price on request"} · ${p.size}</span><button class="add" onclick="addToCart(${p.id})">ADD TO BAG +</button></div></div></article>`).join("");
}
function addToCart(id){const p=products.find(x=>x.id===id);const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({...p,qty:1});renderCart();openCart();}
function renderCart(){
 document.getElementById("cartCount").textContent=cart.reduce((s,p)=>s+p.qty,0);
 document.getElementById("cartItems").innerHTML=cart.length?cart.map(p=>`<div class="cart-row"><div><strong>${p.name}</strong><br>${p.size} · Qty ${p.qty}<br>${p.price?naira(p.price*p.qty):"Price on request"}</div><button onclick="removeItem(${p.id})">REMOVE</button></div>`).join(""):'<p class="empty">Your bag is waiting for something beautiful.</p>';
 document.getElementById("cartTotal").textContent=cart.some(p=>!p.price)?"Confirm on WhatsApp":naira(cart.reduce((s,p)=>s+p.price*p.qty,0));
}
function removeItem(id){cart=cart.filter(p=>p.id!==id);renderCart();}
function openCart(){document.getElementById("cartPanel").classList.add("open");document.getElementById("overlay").classList.add("open");}
function closeCart(){document.getElementById("cartPanel").classList.remove("open");document.getElementById("overlay").classList.remove("open");}
document.getElementById("openCart").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;document.getElementById("overlay").onclick=closeCart;
document.getElementById("checkout").onclick=()=>{if(!cart.length){alert("Your bag is empty.");return;}const lines=cart.map(p=>`${p.name} (${p.size}) x ${p.qty}${p.price?" — "+naira(p.price*p.qty):""}`).join("\n");const total=cart.every(p=>p.price)?`\nSubtotal: ${naira(cart.reduce((s,p)=>s+p.price*p.qty,0))}`:"\nPlease confirm current prices.";const msg=`Hello KESSELLE, I'd like to place an order:\n${lines}${total}\nPlease share availability and delivery details.`;window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank","noopener");};
renderProducts();renderCart();
