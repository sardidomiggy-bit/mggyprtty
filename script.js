/* ---------- 1. PRODUCTS ----------
   To ADD a product, copy one line and change it. Give it a NEW id number.
     id       : unique number (next free number is the last id + 1)
     name     : what shows on the card
     group    : the K-pop group (this fills the group dropdown automatically)
     category : must be exactly Albums, Photocards, Lightsticks or Accessories
     price    : number only (pesos), no symbol
     stock    : how many are available (0 = shows "Sold out")
     emoji    : the fallback picture (shown when there is no img, or the image fails to load)
     img      : (optional) a real photo, e.g. img:"images/born-pink.jpg"
                Put the file in an "images" folder next to index.html.
     desc     : short description
     tag      : (optional) small badge like "New" or "Bestseller"
   Prices and stock here are made up for the demo. */
const products=[
{id:1,img:"images/1.jpg",name:"BLACKPINK – BORN PINK (Studio Album, 2022)",group:"BLACKPINK",category:"Albums",price:1050,stock:6,emoji:"🖤",desc:"Second studio album featuring Pink Venom and Shut Down. Includes photobook and photocard.",tag:"Bestseller"},
{id:2,img:"images/2.jpg",name:"BLACKPINK – THE ALBUM (Studio Album, 2020)",group:"BLACKPINK",category:"Albums",price:950,stock:3,emoji:"💗",desc:"First full album with How You Like That, Lovesick Girls and Ice Cream."},
{id:3,img:"images/3.jpg",name:"BLACKPINK – KILL THIS LOVE (Mini Album, 2019)",group:"BLACKPINK",category:"Albums",price:780,stock:4,emoji:"🔪",desc:"Mini album with the title track Kill This Love."},
{id:4,img:"images/4.jpg",name:"BLACKPINK – SQUARE UP (Mini Album, 2018)",group:"BLACKPINK",category:"Albums",price:740,stock:2,emoji:"⬛",desc:"Mini album with the title track DDU-DU DDU-DU."},
{id:5,img:"images/5.jpg",name:"TWICE – Between 1&2 (Mini Album, 2022)",group:"TWICE",category:"Albums",price:820,stock:5,emoji:"🍭",desc:"Mini album led by the title track Talk that Talk."},
{id:6,img:"images/6.jpg",name:"TWICE – Formula of Love: O+T=<3 (Studio Album, 2021)",group:"TWICE",category:"Albums",price:980,stock:2,emoji:"🧪",desc:"Full-length album with the title track SCIENTIST."},
{id:7,img:"images/7.jpg",name:"TWICE – READY TO BE (Mini Album, 2023)",group:"TWICE",category:"Albums",price:840,stock:4,emoji:"🍬",desc:"Mini album with the title track SET ME FREE.",tag:"New"},
{id:8,img:"images/8.jpg",name:"TWICE – With YOU-th (Mini Album, 2024)",group:"TWICE",category:"Albums",price:860,stock:5,emoji:"🌈",desc:"Mini album with the title track ONE SPARK.",tag:"New"},
{id:9,img:"images/9.jpg",name:"aespa – Drama (Mini Album, 2023)",group:"aespa",category:"Albums",price:790,stock:5,emoji:"🪐",desc:"Mini album with the title track Drama."},
{id:10,img:"images/10.jpg",name:"aespa – MY WORLD (Mini Album, 2023)",group:"aespa",category:"Albums",price:780,stock:0,emoji:"🌌",desc:"Mini album with the title track Spicy."},
{id:11,img:"images/11.jpg",name:"aespa – Armageddon (Studio Album, 2024)",group:"aespa",category:"Albums",price:930,stock:6,emoji:"☄️",desc:"First full album with the title track Supernova.",tag:"New"},
{id:12,img:"images/12.jpg",name:"aespa – Savage (Mini Album, 2021)",group:"aespa",category:"Albums",price:750,stock:3,emoji:"🦋",desc:"Mini album with the title track Savage."},
{id:13,img:"images/13.jpg",name:"IVE – LOVE DIVE (Single Album, 2022)",group:"IVE",category:"Albums",price:620,stock:7,emoji:"💎",desc:"Single album with the hit title track LOVE DIVE."},
{id:14,img:"images/14.jpg",name:"IVE – I've IVE (Studio Album, 2023)",group:"IVE",category:"Albums",price:920,stock:4,emoji:"💍",desc:"First full album with the title track I AM.",tag:"Fan favorite"},
{id:15,img:"images/15.jpg",name:"IVE – I've MINE (EP, 2023)",group:"IVE",category:"Albums",price:800,stock:1,emoji:"💖",desc:"Second EP with the title track Off The Record."},
{id:16,img:"images/16.jpg",name:"IVE – ELEVEN (Single Album, 2021)",group:"IVE",category:"Albums",price:600,stock:5,emoji:"1️⃣",desc:"Debut single album with the title track ELEVEN."},
{id:17,img:"images/17.jpg",name:"LE SSERAFIM – ANTIFRAGILE (Mini Album, 2022)",group:"LE SSERAFIM",category:"Albums",price:780,stock:5,emoji:"🔥",desc:"Mini album with the title track ANTIFRAGILE."},
{id:18,img:"images/18.jpg",name:"LE SSERAFIM – UNFORGIVEN (Studio Album, 2023)",group:"LE SSERAFIM",category:"Albums",price:900,stock:3,emoji:"🖤",desc:"First full album with the title track UNFORGIVEN."},
{id:19,img:"images/19.jpg",name:"LE SSERAFIM – EASY (Mini Album, 2024)",group:"LE SSERAFIM",category:"Albums",price:810,stock:6,emoji:"🎧",desc:"Mini album with the title track EASY.",tag:"New"},
{id:20,img:"images/20.jpg",name:"LE SSERAFIM – FEARLESS (Mini Album, 2022)",group:"LE SSERAFIM",category:"Albums",price:720,stock:4,emoji:"🛡️",desc:"Debut mini album with the title track FEARLESS."},
{id:21,img:"images/21.jpg",name:"NewJeans – Get Up (EP, 2023)",group:"NewJeans",category:"Albums",price:760,stock:4,emoji:"🐰",desc:"EP featuring Super Shy and ETA.",tag:"Bestseller"},
{id:22,img:"images/22.jpg",name:"NewJeans – New Jeans (Debut EP, 2022)",group:"NewJeans",category:"Albums",price:740,stock:2,emoji:"👖",desc:"Debut EP featuring Attention, Hype Boy and Cookie."},
{id:23,img:"images/23.jpg",name:"NewJeans – OMG (Single Album, 2023)",group:"NewJeans",category:"Albums",price:640,stock:6,emoji:"📞",desc:"Single album featuring Ditto and OMG."},
{id:24,img:"images/24.jpg",name:"Red Velvet – Chill Kill (Studio Album, 2023)",group:"Red Velvet",category:"Albums",price:890,stock:3,emoji:"🍓",desc:"Third studio album with the title track Chill Kill."},
{id:25,img:"images/25.jpg",name:"Red Velvet – The ReVe Festival 2022: Feel My Rhythm",group:"Red Velvet",category:"Albums",price:820,stock:2,emoji:"🎀",desc:"Mini album with the title track Feel My Rhythm."},
{id:26,img:"images/26.jpg",name:"Red Velvet – Perfect Velvet (Studio Album, 2017)",group:"Red Velvet",category:"Albums",price:860,stock:3,emoji:"🌹",desc:"Second studio album with the title track Peek-A-Boo."},
{id:27,img:"images/27.jpg",name:"Girls' Generation – FOREVER 1 (Studio Album, 2022)",group:"Girls' Generation",category:"Albums",price:950,stock:4,emoji:"🌟",desc:"Seventh studio album celebrating the group's 15th anniversary, with the title track FOREVER 1."},
{id:28,img:"images/28.jpg",name:"Girls' Generation – Holiday Night (Studio Album, 2017)",group:"Girls' Generation",category:"Albums",price:880,stock:2,emoji:"🎄",desc:"Sixth studio album with the title track All Night."},
{id:29,img:"images/29.jpg",name:"ITZY – CHECKMATE (Mini Album, 2022)",group:"ITZY",category:"Albums",price:720,stock:5,emoji:"♟️",desc:"Mini album with the title track SNEAKERS."},
{id:30,img:"images/30.jpg",name:"ITZY – GUESS WHO (Mini Album, 2021)",group:"ITZY",category:"Albums",price:700,stock:1,emoji:"🎵",desc:"Mini album with the title track MAFIA In the morning."},
{id:31,img:"images/31.jpg",name:"ITZY – BORN TO BE (Mini Album, 2024)",group:"ITZY",category:"Albums",price:740,stock:6,emoji:"👑",desc:"Mini album with the title track Born to Be.",tag:"New"},
{id:32,img:"images/32.jpg",name:"BABYMONSTER – BABYMONS7ER (Mini Album, 2024)",group:"BABYMONSTER",category:"Albums",price:860,stock:6,emoji:"😈",desc:"Debut mini album featuring SHEESH.",tag:"New"},
{id:33,img:"images/33.jpg",name:"(G)I-DLE – I NEVER DIE (Studio Album, 2022)",group:"(G)I-DLE",category:"Albums",price:880,stock:3,emoji:"🌙",desc:"First full album with the title track TOMBOY."},
{id:34,img:"images/34.jpg",name:"(G)I-DLE – I feel (Mini Album, 2023)",group:"(G)I-DLE",category:"Albums",price:800,stock:0,emoji:"🖤",desc:"Mini album with the title track Queencard."},
{id:35,img:"images/35.jpg",name:"STAYC – STEREOTYPE (Mini Album, 2021)",group:"STAYC",category:"Albums",price:650,stock:5,emoji:"🧸",desc:"Mini album with the title track STEREOTYPE."},
{id:36,img:"images/36.jpg",name:"ILLIT – SUPER REAL ME (Mini Album, 2024)",group:"ILLIT",category:"Albums",price:700,stock:7,emoji:"🧲",desc:"Debut mini album with the title track Magnetic.",tag:"New"},
{id:37,img:"images/37.jpg",name:"BLACKPINK Official Lightstick (Hammer Bong)",group:"BLACKPINK",category:"Lightsticks",price:2650,stock:3,emoji:"🔨",desc:"The iconic hammer-shaped official lightstick. Batteries not included.",tag:"Fan favorite"},
{id:38,img:"images/38.jpg",name:"TWICE Candy Bong Z Official Lightstick",group:"TWICE",category:"Lightsticks",price:2850,stock:2,emoji:"🍭",desc:"Candy-shaped official lightstick with Bluetooth connection for concert light shows.",tag:"Fan favorite"},
{id:39,img:"images/39.jpg",name:"aespa Official Light Stick",group:"aespa",category:"Lightsticks",price:2400,stock:4,emoji:"🪐",desc:"Official aespa lightstick for concerts and fan events. Batteries not included."},
{id:40,img:"images/40.jpg",name:"IVE Official Light Stick",group:"IVE",category:"Lightsticks",price:2350,stock:3,emoji:"💎",desc:"Official IVE lightstick for concerts and fan events. Batteries not included."},
{id:41,img:"images/41.jpg",name:"LE SSERAFIM Official Light Stick",group:"LE SSERAFIM",category:"Lightsticks",price:2450,stock:2,emoji:"🔥",desc:"Official LE SSERAFIM lightstick for concerts and fan events. Batteries not included."},
{id:42,img:"images/42.jpg",name:"Red Velvet Official Light Stick",group:"Red Velvet",category:"Lightsticks",price:2300,stock:1,emoji:"🍓",desc:"Official Red Velvet lightstick for concerts and fan events. Batteries not included."},
{id:43,img:"images/43.jpg",name:"Girls' Generation Official Light Stick",group:"Girls' Generation",category:"Lightsticks",price:2200,stock:3,emoji:"🌸",desc:"Pastel-pink official lightstick in the group's signature color. Batteries not included."},
{id:44,img:"images/44.jpg",name:"A5 Photocard Collect Book (Binder)",group:"K-pop",category:"Photocards",price:320,stock:9,emoji:"📒",desc:"A5 binder with protective sleeves to organize your photocard collection."},
{id:45,img:"images/45.jpg",name:"Toploader Pack for Photocards (25 pcs)",group:"K-pop",category:"Photocards",price:150,stock:14,emoji:"🪪",desc:"Rigid toploaders that protect photocards from bends and scratches."},
{id:46,img:"images/46.jpg",name:"Soft Card Sleeves (100 pcs)",group:"K-pop",category:"Photocards",price:90,stock:20,emoji:"✨",desc:"Clear soft sleeves for inner protection before using a toploader or binder."},
{id:47,img:"images/47.jpg",name:"Photocard Holder Keychain",group:"K-pop",category:"Photocards",price:180,stock:8,emoji:"🔑",desc:"Clear keychain holder to display your bias on your bag."},
{id:48,img:"images/48.jpg",name:"Photocard Deco Sticker Sheets (6 sheets)",group:"K-pop",category:"Photocards",price:95,stock:15,emoji:"🌸",desc:"Cute heart and star stickers for decorating toploaders and binders."},
{id:49,img:"images/49.jpg",name:"Mini Polaroid Photo Frame Set (10 pcs)",group:"K-pop",category:"Photocards",price:200,stock:9,emoji:"🖼️",desc:"Paper frames for displaying photos and cards on your wall."},
{id:50,img:"images/50.jpg",name:"Lightstick Display Stand (Acrylic)",group:"K-pop",category:"Accessories",price:500,stock:5,emoji:"🏆",desc:"Acrylic stand that keeps your lightstick upright and on display."},
{id:51,img:"images/51.jpg",name:"Lightstick Carry Bag",group:"K-pop",category:"Accessories",price:420,stock:6,emoji:"👜",desc:"Padded bag to carry your lightstick safely to concerts."},
{id:52,img:"images/62.jpg",name:"Lightstick Neck Strap",group:"K-pop",category:"Accessories",price:160,stock:12,emoji:"🎀",desc:"Adjustable strap so you can keep your lightstick close during concerts."},
{id:53,img:"images/52.jpg",name:"Pink Heart Bead Bracelet",group:"K-pop",category:"Accessories",price:140,stock:12,emoji:"💝",desc:"Adjustable beaded bracelet in soft pink for fan meetups."},
{id:54,img:"images/53.jpg",name:"Album Display Shelf",group:"K-pop",category:"Accessories",price:680,stock:3,emoji:"📚",desc:"Wall shelf for showing off your album collection."},
{id:55,img:"images/54.jpg",name:"Album Protective Sleeves (20 pcs)",group:"K-pop",category:"Accessories",price:110,stock:18,emoji:"💿",desc:"Clear outer sleeves to keep your album covers scratch-free."},
{id:56,img:"images/55.jpg",name:"Fan Cheer Slogan Banner",group:"K-pop",category:"Accessories",price:220,stock:7,emoji:"📣",desc:"Fan-made cheering banner. Bring it to concerts and fan meetings."},
{id:57,img:"images/56.jpg",name:"MGY BLOOM Tote Bag",group:"K-pop",category:"Accessories",price:380,stock:8,emoji:"👝",desc:"Canvas tote with the MGY BLOOM logo, roomy enough for albums.",tag:"New"},
{id:58,img:"images/57.jpg",name:"MGY BLOOM Sticker Pack",group:"K-pop",category:"Accessories",price:120,stock:16,emoji:"🌟",desc:"Waterproof sticker pack for laptops and bottles."},
{id:59,img:"images/58.jpg",name:"KATSEYE – SIS (Soft Is Strong) (EP, 2024)",group:"KATSEYE",category:"Albums",price:780,stock:6,emoji:"🐱",desc:"EP from the global girl group formed through HYBE x Geffen's Dream Academy, featuring Touch.",tag:"New"},
{id:60,img:"images/59.jpg",name:"KATSEYE – Beautiful Chaos (EP, 2025)",group:"KATSEYE",category:"Albums",price:820,stock:5,emoji:"🌪️",desc:"EP from KATSEYE featuring the song Gabriela.",tag:"New"},
{id:61,img:"images/60.jpg",name:"UNIS – WE UNIS (Mini Album, 2024)",group:"UNIS",category:"Albums",price:720,stock:6,emoji:"🌐",desc:"Debut mini album from UNIS, featuring the title track Superwoman.",tag:"New"},
{id:62,img:"images/61.jpg",name:"UNIS – CURIOUS (Mini Album, 2024)",group:"UNIS",category:"Albums",price:740,stock:5,emoji:"🔮",desc:"Mini album from UNIS with the title track Curious."}
];
let cart={};let currentFilter="All";let animateNext=true;
/* Category buttons shown under the search box. Names must match the product 'category' values. */
const categories=["All","Albums","Photocards","Lightsticks","Accessories"];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* Picture helpers: use the photo (p.img) if the product has one, otherwise the emoji.
   If the image file is missing or the name is wrong, the emoji is shown instead. */
function imgFail(el){const s=document.createElement("span");s.textContent=el.dataset.emoji;el.replaceWith(s)}
function pic(p){return p.img?`<img src="${esc(p.img)}" alt="${esc(p.name)}" data-emoji="${esc(p.emoji)}" loading="lazy" onerror="imgFail(this)">`:`<span>${p.emoji}</span>`}
function thumb(p){return p.img?`<img class="thumb" src="${esc(p.img)}" alt="" data-emoji="${esc(p.emoji)}" onerror="imgFail(this)">`:p.emoji+" "}
function fmt(n){return "₱"+n.toLocaleString("en-PH")}
/* ---------- 2. VOUCHERS & SHIPPING ----------
   FREE_SHIP : order amount (after discount) that gets free shipping
   SHIP_FEE  : shipping price below that amount */
const FREE_SHIP=1500,SHIP_FEE=99;
/* Voucher list. To add one, copy a line and change it.
     code : what the customer types (use CAPITAL letters)
     type : "pct" = percent off | "amt" = fixed peso amount off | "ship" = free shipping
     value: the percent or the peso amount (not needed for "ship")
     min  : minimum order amount needed (0 = none)
     big / label / desc : text shown on the voucher card */
const VOUCHERS=[
 {code:"MGY10",big:"10%",label:"OFF",desc:"10% off your whole order",type:"pct",value:10,min:0},
 {code:"BLOOM50",big:"₱50",label:"OFF",desc:"₱50 off orders ₱500 and up",type:"amt",value:50,min:500},
 {code:"FREESHIP",big:"Free",label:"Shipping",desc:"Free shipping on orders ₱800 and up",type:"ship",min:800},
 {code:"KPOP15",big:"15%",label:"OFF",desc:"15% off orders ₱2,000 and up",type:"pct",value:15,min:2000}
];
let voucher=null;
function renderVoucherCards(){
 $("voucherList").innerHTML=VOUCHERS.map(v=>`<div class="v-card"><div class="v-off"><b>${v.big}</b><span>${v.label}</span></div><div class="v-body"><span class="v-code">${v.code}</span><p>${v.desc}</p><button class="v-copy" onclick="copyCode('${v.code}')">Copy code</button></div></div>`).join("");
}
function copyCode(code){
 try{navigator.clipboard.writeText(code)}catch(e){}
 toast("Code "+code+" copied! Paste it in your cart ♡");
}
function totals(){
 const items=Object.entries(cart).filter(([,q])=>q>0);
 const sub=items.reduce((s,[id,q])=>s+products.find(p=>p.id==id).price*q,0);
 let disc=0;
 if(voucher&&sub>=voucher.min){
  if(voucher.type==="pct")disc=Math.round(sub*voucher.value/100);
  else if(voucher.type==="amt")disc=Math.min(voucher.value,sub);
 }
 const after=sub-disc;
 let ship=!items.length?0:(after>=FREE_SHIP?0:SHIP_FEE);
 if(voucher&&voucher.type==="ship"&&sub>=voucher.min)ship=0;
 return{items,sub,disc,after,ship,total:after+ship};
}
function applyVoucher(raw){
 const code=String(raw||"").trim().toUpperCase();
 if(!code){toast("Enter a voucher code first");return}
 const v=VOUCHERS.find(x=>x.code===code);
 if(!v){toast("Sorry, that voucher code isn't valid");return}
 const t=totals();
 if(t.sub<v.min){toast("Add "+fmt(v.min-t.sub)+" more to use "+v.code);return}
 voucher=v;toast("Voucher "+v.code+" applied! ♡");renderCart();
}
function removeVoucher(){voucher=null;renderCart()}

function cartQty(id){return cart[id]||0}
function renderFilters(){$("filters").innerHTML=categories.map(c=>`<button class="filter-chip ${c===currentFilter?'active':''}" onclick="setFilter('${c}')">${c}</button>`).join("")}
function setFilter(c){currentFilter=c;animateNext=true;renderFilters();renderProducts()}
function badge(p){
 if(p.stock===0)return '<span class="badge out">Sold out</span>';
 if(p.stock<=2)return '<span class="badge low">Only '+p.stock+' left</span>';
 if(p.tag)return '<span class="badge">'+esc(p.tag)+'</span>';
 return "";
}
/* ---------- 3. SHOP DISPLAY ----------
   renderProducts() redraws the cards whenever you search, filter or sort.
   To change how a card looks, edit the HTML inside this function (and style.css). */
function renderProducts(){
 const q=$("search").value.toLowerCase().trim(),g=$("groupSel").value,s=$("sort").value;
 let shown=products.filter(p=>(currentFilter==="All"||p.category===currentFilter)&&(g==="All"||p.group===g)&&(`${p.name} ${p.group} ${p.category}`.toLowerCase().includes(q)));
 if(s==="low")shown.sort((a,b)=>a.price-b.price);
 else if(s==="high")shown.sort((a,b)=>b.price-a.price);
 else if(s==="az")shown.sort((a,b)=>a.name.localeCompare(b.name));
 const anim=animateNext;animateNext=false;
 $("resultCount").textContent=shown.length+" item"+(shown.length===1?"":"s");
 $("products").innerHTML=shown.map((p,i)=>`<article class="product ${anim?'animate':''}" style="--i:${Math.min(i,14)}">${badge(p)}
 <div class="product-img${p.img?" has-img":""}">${pic(p)}</div><div class="product-info"><span class="category">${esc(p.group)} · ${p.category}</span><h3>${esc(p.name)}</h3><p>${esc(p.desc||"Collect a little piece of your favorite group ✨")}</p><div class="price">${fmt(p.price)}</div>
 <div class="stock ${p.stock>0?'available':'unavailable'}">${p.stock>0?'● Available · '+p.stock+' in stock':'● Unavailable · Out of stock'}</div>
 <div class="btn-row">${p.stock===0
  ?'<button class="add-btn" disabled>Unavailable</button>'
  :`<button class="add-btn" onclick="addToCart(${p.id})">Add to Cart ♡</button><button class="buy-btn" onclick="buyNow(${p.id})">Buy Now ⚡</button>`}</div></div></article>`).join("")||'<p class="empty">No items found. Try another search or filter ♡</p>';
}
function bumpCart(){const b=document.querySelector(".cart-btn");b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump")}
/* ---------- 4. CART & CHECKOUT ----------
   addToCart = Add to Cart button | buyNow = Buy Now button (opens checkout right away)
   totals() works out subtotal, voucher discount, shipping and final total. */
function addToCart(id){const p=products.find(x=>x.id===id);if(cartQty(id)>=p.stock){toast("Sorry, no more stock available!");return}cart[id]=(cart[id]||0)+1;updateCartCount();bumpCart();renderProducts();toast(p.name+" added to cart!")}
function buyNow(id){
 const p=products.find(x=>x.id===id);
 if(p.stock===0)return;
 if(cartQty(id)===0)cart[id]=1;
 updateCartCount();bumpCart();renderProducts();openCart();
 toast("Almost yours! Fill in your details to check out ♡");
 setTimeout(()=>{const f=$("checkoutArea");if(f)f.scrollIntoView({behavior:"smooth",block:"start"})},250);
}
function updateCartCount(){$("cartCount").textContent=Object.values(cart).reduce((a,b)=>a+b,0)}
function openCart(){renderCart();$("cartOverlay").classList.add("open")}
function closeCart(){$("cartOverlay").classList.remove("open")}
function outsideClose(e,id){if(e.target.id===id)$(id).classList.remove("open")}
function changeQty(id,delta){const p=products.find(x=>x.id===id);let next=cartQty(id)+delta;if(next<=0)delete cart[id];else if(next<=p.stock)cart[id]=next;else toast("Stock limit reached!");updateCartCount();if(voucher&&totals().sub<voucher.min){toast(voucher.code+" removed: order is below "+fmt(voucher.min));voucher=null}renderCart();renderProducts()}
function renderCart(){
 const t=totals(),cont=$("cartContents"),checkout=$("checkoutArea");
 if(!t.items.length){voucher=null;cont.innerHTML='<p style="text-align:center;color:#9b8aa0;padding:24px">Your cart is empty. Add something cute! ♡</p>';checkout.innerHTML="";return}
 const prevCode=$("voucherInput")?$("voucherInput").value:"";
 const pct=Math.min(100,Math.round(t.after/FREE_SHIP*100));
 const shipMsg=(t.ship===0)?"🎉 You've got free shipping!":"Add "+fmt(FREE_SHIP-t.after)+" more for free shipping";
 const chips=VOUCHERS.map(v=>`<button type="button" class="v-chip" ${t.sub<v.min?'disabled title="Spend '+fmt(v.min)+' to use"':''} onclick="applyVoucher('${v.code}')">${v.code}</button>`).join("");
 cont.innerHTML='<div class="cart-list">'+t.items.map(([id,q])=>{let p=products.find(x=>x.id==id);return `<div class="cart-item"><div><b>${thumb(p)}${esc(p.name)}</b><br><small>${fmt(p.price)} each</small></div><div class="qty"><button onclick="changeQty(${id},-1)">−</button><b>${q}</b><button onclick="changeQty(${id},1)">+</button></div></div>`}).join("")+'</div>'
 +`<div class="ship-bar">${shipMsg}<div class="track"><div class="fill" style="width:${pct}%"></div></div></div>
 <div class="cart-v"><div class="v-row"><input id="voucherInput" placeholder="Voucher code" value="${esc(voucher?voucher.code:prevCode)}" onkeydown="if(event.key==='Enter'){event.preventDefault();applyVoucher(this.value)}"><button type="button" onclick="applyVoucher($('voucherInput').value)">Apply</button></div>
 <div class="v-chips">${chips}</div>
 ${voucher&&t.sub>=voucher.min?`<div class="v-applied"><span>✓ ${voucher.code} applied · ${voucher.desc}</span><button type="button" onclick="removeVoucher()">Remove</button></div>`:""}</div>
 <div style="margin-top:10px"><div class="sum-row"><span>Subtotal</span><span>${fmt(t.sub)}</span></div>
 ${t.disc?`<div class="sum-row disc"><span>Voucher ${voucher.code}</span><span>−${fmt(t.disc)}</span></div>`:""}
 <div class="sum-row"><span>Shipping</span><span>${t.ship?fmt(t.ship):"FREE"}</span></div></div>
 <div class="total"><span>Total</span><span id="grandTotal">${fmt(t.total)}</span></div>`;
 if(!checkout.querySelector("form")){
  checkout.innerHTML=`<form onsubmit="placeOrder(event)"><h3>Checkout Details</h3><input id="customerName" placeholder="Full name" required><input id="customerPhone" type="tel" placeholder="Phone number" required><textarea id="customerAddress" placeholder="Complete delivery address" required></textarea><div><b>Payment Method</b></div><div class="pay-options"><label><input type="radio" name="payment" value="Cash on Delivery" checked onchange="paymentInfo()"> Cash on Delivery</label><label><input type="radio" name="payment" value="GCash" onchange="paymentInfo()"> GCash</label></div><div id="paymentNote" class="notice">Pay cash when your order arrives.</div><button class="checkout" id="placeBtn" type="submit"></button><div class="notice">Demo checkout only. No actual payment or delivery will be made.</div></form>`;
 }
 $("placeBtn").textContent="Place Order · "+fmt(t.total);
}
function paymentInfo(){let method=document.querySelector('input[name="payment"]:checked').value;$("paymentNote").textContent=method==="GCash"?"GCash selected. In a real shop, the seller would provide a payment QR code or account details. This demo does not accept real payments.":"Pay cash when your order arrives."}
/* placeOrder runs when the customer presses 'Place Order'. This is a DEMO:
   it only reduces stock and shows a message, nothing is really sent or paid. */
function placeOrder(e){
 e.preventDefault();const t=totals();if(!t.items.length)return;
 for(const [id,q] of t.items){const p=products.find(x=>x.id==id);if(q>p.stock){toast("Stock changed. Please review your cart.");cart[id]=p.stock;updateCartCount();renderCart();renderProducts();return}}
 const name=$("customerName").value;
 const method=document.querySelector('input[name="payment"]:checked').value;
 t.items.forEach(([id,q])=>{products.find(x=>x.id==id).stock-=q});
 const orderNo=Math.floor(10000+Math.random()*90000);
 const vline=t.disc?`\nVoucher ${voucher.code}: -${fmt(t.disc)}`:(voucher&&voucher.type==="ship"&&t.ship===0?`\nVoucher ${voucher.code}: free shipping`:"");
 cart={};voucher=null;updateCartCount();renderProducts();renderCart();closeCart();
 alert(`Order placed successfully! ♡\nOrder #${orderNo}\nCustomer: ${name}\nPayment: ${method}${vline}\nShipping: ${t.ship?fmt(t.ship):"FREE"}\nTotal: ${fmt(t.total)}\nThank you for shopping at MGY BLOOM!`);
}
function toast(msg){let t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("show"),2200)}
const groups=[...new Set(products.map(p=>p.group))].filter(g=>g!=="K-pop").sort();
$("groupSel").innerHTML=["All"].concat(groups,["K-pop"]).map(g=>`<option value="${g}">${g==="All"?"All groups":g==="K-pop"?"Fan accessories (all groups)":g}</option>`).join("");
renderFilters();renderProducts();renderVoucherCards();

/* ---------- 5. LIGHT / DARK MODE ----------
   The sun/moon button in the header switches the theme and remembers your choice.
   - The colors for each mode are in style.css (top of the file: :root = dark, :root[data-theme="light"] = light).
   - To make light the default for new visitors, edit the small script in the <head> of index.html. */
function applyTheme(t,save){
 const light=t==="light";
 document.documentElement.dataset.theme=light?"light":"dark";
 const b=$("themeBtn");
 b.textContent=light?"🌙":"☀️";
 b.setAttribute("aria-label",light?"Switch to dark mode":"Switch to light mode");
 b.title=light?"Switch to dark mode":"Switch to light mode";
 const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=light?"#fff8fc":"#0b0810";
 const c=document.querySelector('meta[name="color-scheme"]');if(c)c.content=light?"light":"dark";
 if(save){try{localStorage.setItem("mgy_theme",light?"light":"dark")}catch(e){}}
}
$("themeBtn").addEventListener("click",()=>{
 const next=document.documentElement.dataset.theme==="light"?"dark":"light",root=document.documentElement;
 if(!matchMedia("(prefers-reduced-motion: reduce)").matches){root.classList.add("theme-anim");setTimeout(()=>root.classList.remove("theme-anim"),450)}
 applyTheme(next,true);
 toast(next==="light"?"Light mode ☀️":"Dark mode 🌙");
});
applyTheme(document.documentElement.dataset.theme,false);

/* ---------- 6. BACKGROUND MUSIC ----------
   Play order: MY_SONGS first, then the YouTube song, then the 3 built-in beats (backup).
   Press the next button in the player to move to the next track.
   - YOUR OWN FILES : put audio or VIDEO files in a "music" folder next to index.html and list them in
     MY_SONGS below. Only the sound of a video (.mp4) plays, no picture is shown.
     Only use music you have the rights to play.
   - YOUTUBE SONG   : change YT_ID. The id is the part after "youtu.be/" or "v=" in the link.
     YouTube may refuse to play when this file is opened straight from a folder; then it is skipped.
   - Browsers only allow sound after the visitor clicks/taps once, so music starts on the first click. */
const MY_SONGS=[
  {name:"PLAYLISTS", src:"music/playlist.mp4"}   // <- add more like: ,{name:"Second Song", src:"music/second.mp3"}
];
const YT_ID="IdZEv52a1ig"; // <- change this to use a different YouTube song
/* false = YouTube song plays sound only (video box hidden, 🎬 button peeks at it). true = video box pops up. */
const SHOW_YT_VIDEO=false;
/* Built-in beats made by the browser. bpm = speed. The x . patterns are drum/bass steps (x = hit, . = rest). */
const SYNTH_TRACKS=[
 {name:"Bloom Pop",bpm:112,prog:[[57,"m"],[53,"M"],[48,"M"],[55,"M"]],
  kick:"x...x...x...x...",clap:"....x.......x...",hat:"..x...x...x...x.",bass:"x..x..x.x..x..x.",stab:"..x...x...x..x..",
  lead:[0,-1,2,-1,1,-1,2,3,-1,2,-1,1,0,-1,1,-1]},
 {name:"Midnight Dance",bpm:124,prog:[[53,"m"],[49,"M"],[56,"M"],[51,"M"]],
  kick:"x...x...x...x...",clap:"....x.......x..x",hat:"x.x.x.x.x.x.x.xx",bass:"x.x.x.xxx.x.x.xx",stab:"x..x..x...x..x..",
  lead:[2,-1,-1,3,2,-1,1,-1,0,-1,-1,1,2,-1,3,-1]},
 {name:"Soft Pink",bpm:92,prog:[[48,"M7"],[57,"m7"],[53,"M7"],[55,"7"]],
  kick:"x.....x...x.....",clap:"........x.......",hat:"..x...x...x...x.",bass:"x.....x...x..x..",stab:"x...........x...",
  lead:[0,-1,-1,2,-1,-1,1,-1,-1,2,-1,3,-1,-1,-1,-1]}
];
const CHORDS={M:[0,4,7,12],m:[0,3,7,12],M7:[0,4,7,11],m7:[0,3,7,10],"7":[0,4,7,10]};
const YT_TRACK={name:"Your song (YouTube)",yt:true};
let ytReady=false,ytFailed=false,ytPlayer=null,ytWant=false;
const ALL_TRACKS=MY_SONGS.concat([YT_TRACK],SYNTH_TRACKS);
const FALLBACK=ALL_TRACKS.findIndex(t=>!t.yt&&!t.src); // first built-in beat, used if a song can't load
let ctx=null,master=null,noiseBuf=null,audioEl=null,musicOn=false,musicStarted=false,musicIdx=0,synthIdx=0,synthOn=true,step=0,nextT=0,vol=0.55,userOff=false;
try{userOff=localStorage.getItem("mgy_music")==="off"}catch(e){}
const mtof=m=>440*Math.pow(2,(m-69)/12);
function env(g,t,a,peak,end){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,end)}
function tone(type,f,t,dur,peak,lp){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;let n=o;if(lp){const fl=ctx.createBiquadFilter();fl.type="lowpass";fl.frequency.value=lp;o.connect(fl);n=fl}n.connect(g);g.connect(master);env(g,t,0.012,peak,t+dur);o.start(t);o.stop(t+dur+0.05)}
function lead(f,t,dur){const o=ctx.createOscillator(),g=ctx.createGain(),l=ctx.createOscillator(),lg=ctx.createGain();o.type="triangle";o.frequency.value=f;l.frequency.value=5.5;lg.gain.value=f*0.008;l.connect(lg);lg.connect(o.frequency);o.connect(g);g.connect(master);env(g,t,0.02,0.16,t+dur);o.start(t);l.start(t);o.stop(t+dur+0.05);l.stop(t+dur+0.05)}
function kick(t){const o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.setValueAtTime(160,t);o.frequency.exponentialRampToValueAtTime(42,t+0.12);o.connect(g);g.connect(master);env(g,t,0.004,0.95,t+0.3);o.start(t);o.stop(t+0.35)}
function noise(t,dur,type,freq,peak){const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noiseBuf;f.type=type;f.frequency.value=freq;s.connect(f);f.connect(g);g.connect(master);env(g,t,0.004,peak,t+dur);s.start(t);s.stop(t+dur+0.05)}
function playStep(n,t){
 const tr=SYNTH_TRACKS[synthIdx],s=n%16,bar=Math.floor(n/16)%4,root=tr.prog[bar][0],ch=CHORDS[tr.prog[bar][1]],spb=60/tr.bpm/4;
 if(tr.kick[s]==="x")kick(t);
 if(tr.clap[s]==="x")noise(t,0.18,"bandpass",1700,0.42);
 if(tr.hat[s]==="x")noise(t,0.05,"highpass",7500,0.17);
 if(tr.bass[s]==="x")tone("sawtooth",mtof(root-12+(s%8===6?12:0)),t,spb*1.8,0.34,420);
 if(tr.stab[s]==="x")ch.slice(0,3).forEach(i=>tone("sawtooth",mtof(root+12+i),t,spb*2.4,0.05,2200));
 const L=tr.lead[s];if(L>=0)lead(mtof(root+12+ch[Math.min(L,ch.length-1)]),t,spb*1.7);
}
function tick(){if(!synthOn||!ctx||ctx.state!=="running")return;const spb=60/SYNTH_TRACKS[synthIdx].bpm/4;while(nextT<ctx.currentTime+0.18){playStep(step,nextT);nextT+=spb;step=(step+1)%64}}
function ensureAudio(){
 if(ctx)return;
 ctx=new (window.AudioContext||window.webkitAudioContext)();
 master=ctx.createGain();master.gain.value=0;
 const comp=ctx.createDynamicsCompressor();master.connect(comp);comp.connect(ctx.destination);
 noiseBuf=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
 const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 setInterval(tick,30);
}
function loadYT(){
 if(ytPlayer||ytFailed||window.YT&&YT.Player===undefined&&false)return;
 const go=()=>{
  try{
   ytPlayer=new YT.Player("ytPlayer",{width:240,height:135,videoId:YT_ID,
    playerVars:{playsinline:1,rel:0,controls:1,loop:1,playlist:YT_ID,origin:location.protocol.startsWith("http")?location.origin:undefined},
    events:{onReady:()=>{ytReady=true;ytPlayer.setVolume(Math.round(vol*100));if(ytWant&&musicOn)ytPlayer.playVideo()},
     onStateChange:e=>{if(e.data===YT.PlayerState.PLAYING){musicOn=true;musicStarted=true;musicUI()}},
     onError:()=>ytFallback("YouTube blocked this video here")}});
  }catch(e){ytFallback("YouTube player couldn't start")}
 };
 if(window.YT&&YT.Player)return go();
 window.onYouTubeIframeAPIReady=go;
 const s=document.createElement("script");s.src="https://www.youtube.com/iframe_api";s.onerror=()=>ytFallback("Couldn't reach YouTube");document.head.appendChild(s);
 setTimeout(()=>{if(!ytReady&&!ytFailed)ytFallback("YouTube didn't load")},8000);
}
function ytFallback(msg){
 if(ytFailed)return;ytFailed=true;ytWant=false;
 document.getElementById("ytWrap").classList.add("hide");
 toast(msg+" – playing built-in beats instead");
 if(ALL_TRACKS[musicIdx].yt){musicIdx=FALLBACK;if(musicOn){ensureAudio();ctx.resume();loadTrack(FALLBACK);master.gain.setTargetAtTime(vol*0.55,ctx.currentTime,0.1)}}
 musicUI();
}
function loadTrack(i){
 musicIdx=i;const tr=ALL_TRACKS[i];
 if(tr.yt){
  synthOn=false;if(audioEl)audioEl.pause();
  if(ctx)master.gain.setTargetAtTime(0,ctx.currentTime,0.05);
  ytWant=true;loadYT();
  if(ytReady){ytPlayer.setVolume(Math.round(vol*100));ytPlayer.playVideo()}
  return;
 }
 if(ytPlayer&&ytReady){try{ytPlayer.pauseVideo()}catch(e){}}
 ytWant=false;
 if(tr.src){
  synthOn=false;
  if(!audioEl)audioEl=new Audio();
  audioEl.src=tr.src;audioEl.loop=true;audioEl.volume=vol;
  audioEl.onerror=()=>{toast("Couldn't load "+tr.name);nextTrack()};
  audioEl.play().catch(()=>{});  // start the file right away (needed when you press the next-track button)
 }else{
  if(audioEl)audioEl.pause();
  synthOn=true;synthIdx=SYNTH_TRACKS.indexOf(tr);step=0;nextT=ctx.currentTime+0.06;
 }
}
function musicUI(){
 if(ALL_TRACKS[musicIdx].yt&&ytFailed)musicIdx=FALLBACK;
 const pl=document.getElementById("player"),tr=ALL_TRACKS[musicIdx];
 pl.classList.toggle("playing",musicOn);pl.classList.toggle("idle",!musicStarted&&!userOff);
 document.getElementById("pPlay").textContent=musicOn?"⏸":"▶";
 document.getElementById("pPlay").setAttribute("aria-label",musicOn?"Pause music":"Play music");
 document.getElementById("pTitle").textContent=musicOn?"♪ "+tr.name:(musicStarted||userOff?"Paused · "+tr.name:"Tap to play the music");
}
async function playMusic(){
 if(ALL_TRACKS[musicIdx].yt&&!ytFailed){
  musicOn=true;musicStarted=true;userOff=false;
  try{localStorage.setItem("mgy_music","on")}catch(e){}
  if(SHOW_YT_VIDEO)document.getElementById("ytWrap").classList.remove("hide");
  loadTrack(musicIdx);musicUI();return true;
 }
 if(ALL_TRACKS[musicIdx].yt)musicIdx=FALLBACK;
 try{ensureAudio();await ctx.resume()}catch(e){return false}
 if(ctx.state!=="running")return false;
 loadTrack(musicIdx);
 master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(vol*0.55,ctx.currentTime,0.15);
 if(!synthOn){try{await audioEl.play()}catch(e){toast("Tap play again to start the music");return false}}
 musicOn=true;musicStarted=true;userOff=false;
 try{localStorage.setItem("mgy_music","on")}catch(e){}
 musicUI();return true;
}
function pauseMusic(manual){
 musicOn=false;ytWant=false;
 if(ytPlayer&&ytReady){try{ytPlayer.pauseVideo()}catch(e){}}
 if(manual){userOff=true;try{localStorage.setItem("mgy_music","off")}catch(e){}}
 if(ctx){master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(0,ctx.currentTime,0.08);setTimeout(()=>{if(!musicOn&&ctx)ctx.suspend()},350)}
 if(audioEl)audioEl.pause();
 musicUI();
}
function nextTrack(){
 musicIdx=(musicIdx+1)%ALL_TRACKS.length;
 if(ALL_TRACKS[musicIdx].yt&&ytFailed)musicIdx=(musicIdx+1)%ALL_TRACKS.length;
 const isYT=!!ALL_TRACKS[musicIdx].yt;
 if(!isYT)document.getElementById("ytWrap").classList.add("hide");else if(musicOn&&SHOW_YT_VIDEO)document.getElementById("ytWrap").classList.remove("hide");
 if(musicOn){if(!isYT){ensureAudio();ctx.resume()}loadTrack(musicIdx);if(!isYT)master.gain.setTargetAtTime(vol*0.55,ctx.currentTime,0.1)}
 musicUI();if(musicOn)toast("Now playing: "+ALL_TRACKS[musicIdx].name)}
document.getElementById("pVid").addEventListener("click",()=>{if(ALL_TRACKS[musicIdx].yt&&!ytFailed){document.getElementById("ytWrap").classList.toggle("hide")}else toast("Video is only shown for the YouTube song")});
document.getElementById("pPlay").addEventListener("click",()=>musicOn?pauseMusic(true):playMusic());
document.getElementById("pNext").addEventListener("click",nextTrack);
document.getElementById("pVol").addEventListener("input",e=>{vol=e.target.value/100;if(ctx&&musicOn)master.gain.setTargetAtTime(vol*0.55,ctx.currentTime,0.05);if(audioEl)audioEl.volume=vol;if(ytPlayer&&ytReady)ytPlayer.setVolume(Math.round(vol*100))});
// Browsers block sound until the visitor interacts, so the music starts on the first tap, click or key press.
function firstGesture(e){
 if(musicStarted||userOff)return;
 if(e.target&&e.target.closest&&e.target.closest("#player"))return;
 playMusic().then(ok=>{if(ok)["pointerdown","keydown","touchend"].forEach(ev=>document.removeEventListener(ev,firstGesture))});
}
["pointerdown","keydown","touchend"].forEach(ev=>document.addEventListener(ev,firstGesture,{passive:true}));
document.addEventListener("visibilitychange",()=>{
 if(ytPlayer&&ytReady&&ALL_TRACKS[musicIdx].yt&&musicOn){try{document.hidden?ytPlayer.pauseVideo():ytPlayer.playVideo()}catch(e){}return}
 if(!musicOn||!ctx)return;
 if(document.hidden){ctx.suspend();if(audioEl)audioEl.pause()}else{ctx.resume();if(audioEl&&!synthOn)audioEl.play().catch(()=>{})}
});
musicUI();
