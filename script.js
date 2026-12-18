/* ===== PENGATURAN MUDAH DIEDIT ===== */
const WA_NUMBER = "6282173379364";           // +62 821-7337-9364 (format internasional tanpa +, spasi, strip)
const OWNER_PHOTO = "foto-nelsi.jpg";        // ganti ke "foto/foto-nelsi.jpg" jika file ada di folder foto/
const SIZES = [37, 38, 39, 40, 41, 42, 43, 44];

/* Gambar produk: ilustrasi SVG bawaan (tidak pernah rusak).
   Untuk memakai foto asli, isi properti "img" pada produk, mis. img:"foto/1.jpg" */
function shoeSVG(p) {
  const [a, b, c, s] = p.pal, t = p.t;
  const bodies = {
    low: "M40 175 C40 125 85 118 125 108 L165 80 C200 66 232 96 262 114 C325 124 362 144 362 175 Z",
    high: "M48 175 C44 110 70 70 110 50 L170 42 C180 85 220 100 262 114 C325 124 362 144 362 175 Z",
    run: "M36 178 C36 128 80 112 130 104 L172 66 C206 58 240 98 272 108 C335 116 366 142 366 178 Z",
    formal: "M38 178 C38 130 70 112 120 108 L190 100 C250 100 300 120 350 150 C372 162 372 178 372 178 Z",
    flat: "M40 178 C40 140 80 120 140 116 C190 112 240 118 290 134 C340 148 366 160 366 178 Z"
  };
  const lace = (t === "formal" || t === "flat") ? "" :
    `<g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"><path d="M150 100l30 -14M165 112l32 -14M182 124l32 -14"/></g>`;
  const stripe = t === "formal" ? `<path d="M60 150 C140 135 240 140 340 160" stroke="${c}" stroke-width="4" fill="none"/>`
    : t === "flat" ? `<circle cx="300" cy="140" r="10" fill="${c}"/>`
    : `<path d="M110 150 C170 120 230 135 290 150" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  const toe = t === "formal" ? "" : `<path d="M262 114 C325 124 362 144 362 175 L300 175 C300 150 290 128 262 114Z" fill="${b}"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 270"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#efe6d6"/></linearGradient></defs>
<rect width="400" height="270" fill="url(#g)"/><ellipse cx="205" cy="222" rx="165" ry="14" fill="#b08968" opacity=".2"/>
<path d="${bodies[t]}" fill="${a}"/>${toe}${stripe}${lace}
<path d="M34 175 H376 C376 200 360 208 340 208 H70 C48 208 34 198 34 175Z" fill="${s}"/>
<path d="M40 190 H370" stroke="#c98b94" stroke-width="2" opacity=".6"/></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const PHOTO_BY_ID = {
  1: "foto/1.jpg",
  2: "foto/2.jpg",
  3: "foto/3.jpg",
  4: "foto/4.jpg",
  5: "foto/5.jpg",
  6: "foto/6.jpg",
  7: "foto/7.jpg",
  8: "foto/8.jpg",
  9: "foto/9.jpg",
  10: "foto/10.jpg",
  11: "foto/1_2.jpg",
  12: "foto/2_2.jpg",
  13: "foto/3_2.jpg",
  14: "foto/4_2.jpg",
  15: "foto/6_2.jpg",
  16: "foto/13.jpg",
  17: "foto/17.jpg",
  18: "foto/18.jpg",
  19: "foto/19.jpg",
  20: "foto/20.jpg"
};

const P = [
 [1,"Nike Air Force 1",1650000,"Sneakers","low",["#ffffff","#f1ece2","#c98b94","#f5f0e6"],"Siluet klasik dengan sol tebal, bersih dan serasi dengan apa pun.",["Putih","Cream"],12],
 [2,"Nike Air Jordan",2350000,"Sneakers","high",["#f4efe4","#c98b94","#b08968","#ffffff"],"Model high-top ikonik dengan bantalan empuk untuk gaya urban.",["Putih Rose","Beige"],6],
 [3,"Adidas Samba",1500000,"Sneakers","low",["#f3ead8","#ffffff","#b08968","#d9c9a8"],"Gaya retro dengan sol gum yang nyaman dipakai harian.",["Cream","Putih"],15],
 [4,"Adidas Ultraboost",2800000,"Sepatu Sport","run",["#e9dfcf","#ffffff","#c98b94","#ffffff"],"Bantalan responsif untuk lari jarak jauh maupun jalan santai.",["Beige","Putih"],8],
 [5,"Adidas Superstar",1350000,"Sneakers","low",["#ffffff","#e0aab1","#c98b94","#f5f0e6"],"Toe cap khas yang tak lekang waktu.",["Putih","Putih Rose"],18],
 [6,"Converse Chuck Taylor",750000,"Sepatu Casual","high",["#faf5e8","#ffffff","#b08968","#fff"],"Kanvas ringan dan fleksibel untuk tampilan santai.",["Krem","Putih","Cokelat Muda"],25],
 [7,"Vans Old Skool",850000,"Sepatu Casual","low",["#e5d5b8","#ffffff","#b08968","#ffffff"],"Sneaker skate dengan garis samping yang khas.",["Beige","Cokelat Muda"],20],
 [8,"Puma Suede Classic",1100000,"Sneakers","low",["#d8c0a0","#f5ece0","#c98b94","#f5f0e6"],"Bahan suede lembut dengan tampilan elegan.",["Taupe","Cream"],10],
 [9,"New Balance 530",1650000,"Sneakers","run",["#f0ebe0","#c9b79c","#b08968","#fff"],"Gaya running 90-an yang nyaman untuk aktivitas seharian.",["Silver Cream","Beige"],14],
 [10,"New Balance 574",1500000,"Sneakers","run",["#d8c7ab","#f5ece0","#b08968","#fff"],"Model klasik dengan bantalan ENCAP yang stabil.",["Beige","Cokelat Muda"],11],
 [11,"Skechers Go Walk",950000,"Sepatu Wanita","flat",["#f0e4d0","#ffffff","#c98b94","#fff"],"Ringan dan fleksibel, cocok untuk berjalan lama.",["Cream","Rose"],22],
 [12,"Reebok Classic Leather",1200000,"Sepatu Pria","low",["#ffffff","#e9dfcf","#b08968","#e9dfcf"],"Kulit halus dengan desain simpel dan rapi.",["Putih","Gading"],9],
 [13,"Asics Gel-Kayano",2200000,"Sepatu Sport","run",["#e7e0d3","#c98b94","#ffffff","#fff"],"Teknologi GEL untuk kestabilan dan kenyamanan saat berlari.",["Silver","Rose"],7],
 [14,"Nike Dunk Low",1550000,"Sneakers","low",["#ffffff","#e0aab1","#c98b94","#f5f0e6"],"Siluet basket retro dengan kombinasi warna lembut.",["Putih Rose","Cream"],13],
 [15,"Adidas Gazelle",1400000,"Sepatu Casual","low",["#d6bf9b","#ffffff","#ffffff","#f3ead8"],"Suede klasik dengan gaya vintage yang manis.",["Taupe","Cream"],16],
 [16,"Fila Disruptor",1050000,"Sepatu Wanita","high",["#ffffff","#efe6d6","#c98b94","#fff"],"Sol chunky yang menambah tinggi dan gaya.",["Putih","Beige"],12],
 [17,"Onitsuka Tiger Mexico 66",1800000,"Sepatu Casual","low",["#fbf5e6","#c98b94","#b08968","#fff"],"Ramping dan elegan dengan garis khas.",["Cream Rose","Putih"],8],
 [18,"Sepatu Running Sport",650000,"Sepatu Sport","run",["#efe6d6","#c9b79c","#e0aab1","#fff"],"Ringan dan breathable untuk olahraga harian.",["Beige","Putih","Cokelat Muda"],30],
 [19,"Sepatu Casual Wanita",450000,"Sepatu Wanita","flat",["#e8d5c0","#f8f1e6","#c98b94","#f8f1e6"],"Manis dan nyaman untuk kuliah, kerja, atau jalan-jalan.",["Nude","Rose"],28],
 [20,"Sepatu Formal Pria",550000,"Sepatu Formal","formal",["#9c7456","#7d5a40","#c98b94","#6e4f38"],"Bahan kulit sintetis dengan tampilan rapi untuk acara resmi.",["Cokelat","Cokelat Tua"],17],
 [21,"Nike Air Force 1 Sakura Edition",1750000,"Sneakers","low",["#ffffff","#f8dce2","#c98b94","#f5f0e6"],"Edisi spesial putih dengan aksen bunga sakura dan tali pink.",["Putih Sakura","Pink"],10],
 [22,"Nike Air Jordan 1 High Red Black",2450000,"Sneakers","high",["#d62839","#1f1f1f","#ffffff","#ffffff"],"Kombinasi merah, hitam, dan putih berkarakter kuat untuk streetwear.",["Merah Hitam","Putih"],7],
 [23,"Adidas Samba OG Gum Sole",1550000,"Sneakers","low",["#ffffff","#1f1f1f","#c49a6c","#d9c9a8"],"Klasik putih dengan stripe hitam dan sol gum favorit harian.",["Putih Hitam","Gum"],14],
 [24,"Adidas Ultraboost 1.0 Grey",2750000,"Sepatu Sport","run",["#cfd3d8","#e9edf2","#2b8a6e","#ffffff"],"Upper rajut abu-abu lembut dengan bantalan empuk untuk lari.",["Abu-abu","Putih"],9],
 [25,"Adidas Ultraboost Solar Red",2650000,"Sepatu Sport","run",["#ff4d4d","#1f1f1f","#ffffff","#ffffff"],"Warna coral/merah menyala dengan detail hitam yang energik.",["Merah Coral","Hitam"],8],
 [26,"New Balance Studio Runner",1850000,"Sepatu Sport","run",["#e6eceb","#1e6f68","#d8e24b","#ffffff"],"Desain lari modern dengan aksen hijau teal dan kuning lembut.",["Teal Putih","Abu-abu"],11],
 [27,"Adidas Superstar Triple Black",1400000,"Sneakers","low",["#1c1c1c","#2e2e2e","#ffffff","#1c1c1c"],"Tampilan serba hitam minimalis yang mudah dipadukan.",["Hitam","Charcoal"],16],
 [28,"Adidas Superstar Royal Blue",1450000,"Sneakers","low",["#ffffff","#1d5fd6","#1d5fd6","#f5f0e6"],"Putih bersih dengan tiga garis biru royal yang mencolok.",["Putih Biru","Biru"],12],
 [29,"Adidas Superstar Classic Gold",1420000,"Sneakers","low",["#ffffff","#1f1f1f","#d4af37","#f5f0e6"],"Ikonik putih-hitam dengan sentuhan emas pada logo.",["Putih Emas","Hitam"],15],
 [30,"Adidas Superstar Shell Gum",1520000,"Sneakers","low",["#ffffff","#c49a6c","#1f1f1f","#c49a6c"],"Shell toe dan outsole gum hangat untuk nuansa retro.",["Putih Gum","Cokelat Muda"],10]
].map(([id,name,price,cat,t,pal,desc,colors,stock]) => ({
  id,name,price,cat,t,pal,desc,colors,stock,
  img: PHOTO_BY_ID[id] || "",
  sizes: cat==="Sepatu Wanita" ? [36,37,38,39,40] : cat==="Sepatu Pria"||cat==="Sepatu Formal" ? [39,40,41,42,43,44] : SIZES
}));
const slug = n => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
P.forEach(p => { p.slug = slug(p.name); p.svg = shoeSVG(p); });
/* Foto asli: pakai img jika ada, lalu fallback ke foto/<slug>.(jpg|png|jpeg|webp), lalu SVG. */
const pic = (p, alt) => `<img src="${p.img || "foto/" + p.slug + ".jpg"}" data-id="${p.id}" data-n="0" alt="${alt}" loading="lazy">`;
const EXT = ["png", "jpeg", "webp"];
document.addEventListener("error", e => {
  const i = e.target; if (i.tagName !== "IMG" || !i.dataset.id) return;
  const p = byId(+i.dataset.id), n = +i.dataset.n;
  if (n < EXT.length) { i.dataset.n = n + 1; i.src = `foto/${p.slug}.${EXT[n]}`; }
  else if (n < 99) { i.dataset.n = 99; i.src = p.svg; }
}, true);

const CATS = ["Sneakers","Sepatu Sport","Sepatu Casual","Sepatu Wanita","Sepatu Pria","Sepatu Formal"];
const isIn = (p, cat) => p.cat === cat || (cat==="Sepatu Pria" && ["Sepatu Formal"].includes(p.cat)) || (cat==="Sepatu Wanita" && p.id===16);

/* ===== UTIL & STATE ===== */
const $ = s => document.querySelector(s);
const rp = n => "Rp" + n.toLocaleString("id-ID");
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
let cart = [], fav = [], user = null;
const ck = () => "nelsi_cart_" + user.email, fk = () => "nelsi_fav_" + user.email;
const byId = id => P.find(p => p.id === id);
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("show"),2200);}

/* ===== RENDER PRODUK ===== */
function card(p) {
  const low = p.stock <= 8;
  return `<article class="card" data-id="${p.id}">
  <div class="pic">${pic(p, p.name)}
    <button class="fav ${fav.includes(p.id)?"on":""}" data-act="fav" aria-label="Favorit">${fav.includes(p.id)?"♥️":"♡"}</button></div>
  <div class="cbody"><span class="cat">${p.cat}</span><h3>${p.name}</h3><p class="d">${p.desc}</p>
    <div class="price">${rp(p.price)}</div>
    <div class="opts"><select class="sz" aria-label="Ukuran">${p.sizes.map(s=>`<option>${s}</option>`).join("")}</select>
    <select class="cl" aria-label="Warna">${p.colors.map(c=>`<option>${c}</option>`).join("")}</select></div>
    <div class="stock ${low?"low":""}">${low?"Stok terbatas: ":"Stok: "}${p.stock} pasang</div>
    <div class="acts"><button class="btn gold" data-act="add">Tambahkan ke Keranjang</button><button class="btn line" data-act="buy">Beli Sekarang</button></div>
  </div></article>`;
}
const state = {cat:"", q:"", price:"", size:"", sort:"", fav:false};
function renderProducts() {
  let list = P.filter(p =>
    (!state.cat || isIn(p, state.cat)) &&
    p.name.toLowerCase().includes(state.q.toLowerCase()) &&
    (!state.size || p.sizes.includes(+state.size)) &&
    (!state.fav || fav.includes(p.id)) &&
    (!state.price || (([lo,hi]) => p.price >= lo && p.price < hi)(state.price.split("-").map(Number))));
  if (state.sort) list.sort((a,b) => state.sort==="asc" ? a.price-b.price : b.price-a.price);
  $("#products").innerHTML = list.map(card).join("") || `<p class="empty">Tidak ada sepatu yang cocok. Coba ubah kata kunci atau filter.</p>`;
  $("#resultInfo").textContent = `Menampilkan ${list.length} dari ${P.length} produk`;
}

/* ===== KERANJANG ===== */
function renderCart() {
  const count = cart.reduce((s,i)=>s+i.qty,0);
  const sub = cart.reduce((s,i)=>s+byId(i.id).price*i.qty,0);
  $("#cartCount").textContent = count;
  $("#cartItems").textContent = count ? `(${count} barang)` : "";
  $("#subtotal").textContent = rp(sub); $("#total").textContent = rp(sub);
  $("#cartList").innerHTML = cart.length ? cart.map((i,x) => { const p = byId(i.id);
    return `<div class="item">${pic(p, p.name)}<div><h4>${p.name}</h4><small>Ukuran ${i.size} · ${i.color}</small><small>${rp(p.price)}</small>
    <div class="qty"><button data-q="-1" data-x="${x}" aria-label="Kurangi">−</button><span>${i.qty}</span><button data-q="1" data-x="${x}" aria-label="Tambah">+</button></div></div>
    <button class="rm" data-x="${x}" data-rm="1" aria-label="Hapus">🗑️</button></div>`; }).join("")
    : `<p class="empty">Keranjang masih kosong. Pilih sepatu favoritmu dulu.</p>`;
  if (user) save(ck(), cart);
}
function addToCart(id, size, color) {
  const p = byId(id), ex = cart.find(i => i.id===id && i.size===size && i.color===color);
  const inCart = cart.filter(i=>i.id===id).reduce((s,i)=>s+i.qty,0);
  if (inCart >= p.stock) return toast("Stok " + p.name + " tidak mencukupi"), false;
  ex ? ex.qty++ : cart.push({id, size, color, qty:1});
  renderCart(); return true;
}
const openDrawer = o => { $("#drawer").classList.toggle("open", o); $("#overlay").classList.toggle("show", o); };

/* ===== CHECKOUT & WHATSAPP ===== */
function buildSummary() {
  return cart.map((i,n) => { const p = byId(i.id);
    return `${n+1}. ${p.name} | Ukuran ${i.size} | ${i.color} | ${i.qty} pasang | ${rp(p.price*i.qty)}`; }).join("\n");
}
const cartTotal = () => cart.reduce((s,i)=>s+byId(i.id).price*i.qty,0);
function openCheckout() {
  if (!cart.length) return toast("Keranjang masih kosong");
  openDrawer(false);
  const of = $("#orderForm");
  if (!of.nama.value) of.nama.value = user.nama;
  if (!of.hp.value) of.hp.value = user.hp;
  $("#orderSummary").value = buildSummary();
  $("#orderTotal").value = rp(cartTotal());
  $("#modal").classList.add("show");
}

/* ===== EVENT ===== */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]");
  if (b) {
    const c = b.closest(".card"), id = +c.dataset.id, p = byId(id);
    if (b.dataset.act === "fav") {
      fav = fav.includes(id) ? fav.filter(f=>f!==id) : [...fav, id]; save(fk(), fav);
      toast(fav.includes(id) ? "Ditambahkan ke favorit" : "Dihapus dari favorit");
      renderProducts(); renderFeatured(); return;
    }
    const ok = addToCart(id, c.querySelector(".sz").value, c.querySelector(".cl").value);
    if (ok) b.dataset.act === "buy" ? openCheckout() : toast(p.name + " masuk keranjang");
  }
  const q = e.target.closest("[data-q]");
  if (q) { const i = cart[+q.dataset.x], p = byId(i.id), total = cart.filter(c=>c.id===i.id).reduce((s,c)=>s+c.qty,0);
    if (+q.dataset.q > 0 && total >= p.stock) toast("Stok tidak mencukupi"); else { i.qty += +q.dataset.q; if (i.qty<=0) cart.splice(+q.dataset.x,1); }
    renderCart(); }
  const r = e.target.closest("[data-rm]"); if (r) { cart.splice(+r.dataset.x,1); renderCart(); }
  const cb = e.target.closest("[data-cat]");
  if (cb) { state.cat = cb.dataset.cat; $("#fCat").value = state.cat; renderProducts(); $("#produk").scrollIntoView(); }
  if (e.target.closest("#menu a")) $("#menu").classList.remove("open");
});
$("#burger").onclick = () => $("#menu").classList.toggle("open");
$("#openCart").onclick = () => user ? openDrawer(true) : openAuth("login");
$("#closeCart").onclick = $("#overlay").onclick = () => openDrawer(false);
$("#checkoutBtn").onclick = openCheckout;
$("#closeModal").onclick = () => $("#modal").classList.remove("show");
$("#q").oninput = e => { state.q = e.target.value; renderProducts(); };
$("#fCat").onchange = e => { state.cat = e.target.value; renderProducts(); };
$("#fPrice").onchange = e => { state.price = e.target.value; renderProducts(); };
$("#fSize").onchange = e => { state.size = e.target.value; renderProducts(); };
$("#fSort").onchange = e => { state.sort = e.target.value; renderProducts(); };
$("#fFav").onchange = e => { state.fav = e.target.checked; renderProducts(); };

$("#orderForm").onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = `Halo Nelsi Shoes Store, saya ingin memesan:\n\n*Nama:* ${f.get("nama")}\n*No. HP:* ${f.get("hp")}\n*Alamat:* ${f.get("alamat")}\n\n*Pesanan:*\n${buildSummary()}\n\n*Total: ${rp(cartTotal())}*\n\nTerima kasih.`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  $("#modal").classList.remove("show");
  toast("Pesanan dikirim ke WhatsApp penjual");
};

/* ===== INISIALISASI ===== */
function renderFeatured() { $("#featured").innerHTML = [1,3,4,9].map(id => card(byId(id))).join(""); }
$("#fCat").innerHTML = `<option value="">Semua kategori</option>` + CATS.map(c=>`<option>${c}</option>`).join("");
$("#fSize").innerHTML += [...new Set(P.flatMap(p=>p.sizes))].sort().map(s=>`<option>${s}</option>`).join("");
$("#cats").innerHTML = CATS.map(c => { const p = P.find(x=>isIn(x,c));
  return `<div class="cat-card">${pic(p, c)}<h3>${c}</h3><button class="btn line" data-cat="${c}">Lihat Produk</button></div>`; }).join("");
$("#heroImg").src = PHOTO_BY_ID[2] || shoeSVG({t:"high", pal:["#ffffff","#c98b94","#b08968","#f5f0e6"]});
const ownerFallback = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
 `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#efe6d6"/><path d="M40 300c0-70 50-100 110-100s110 30 110 100z" fill="#c98b94"/><path d="M120 200l30 40 30-40z" fill="#fff"/><rect x="132" y="165" width="36" height="40" rx="12" fill="#e8c9a8"/><ellipse cx="150" cy="120" rx="46" ry="54" fill="#f0d3b4"/><path d="M100 120c-8-70 100-80 100 0-10-30-30-42-50-42s-40 12-50 42z" fill="#4a3426"/><path d="M100 118c-6 50 0 70 10 82-14-20-12-50-10-82zM200 118c6 50 0 70-10 82 14-20 12-50 10-82z" fill="#4a3426"/><circle cx="133" cy="125" r="4" fill="#4a3f35"/><circle cx="167" cy="125" r="4" fill="#4a3f35"/><path d="M138 148q12 10 24 0" stroke="#b5651d" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`
);
const ownerEl = $("#ownerImg");
ownerEl.onerror = () => { ownerEl.onerror = null; ownerEl.src = ownerFallback; };
ownerEl.src = OWNER_PHOTO || ownerFallback;

/* ===== AKUN: MASUK & BUAT AKUN (disimpan di localStorage perangkat ini) ===== */
async function hash(s) {
  try {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("nelsi:" + s));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
  } catch { let h = 5381; for (const c of "nelsi:" + s) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return "x" + h; }
}
function setUser(u) {
  user = u; save("nelsi_session", u ? u.email : null);
  cart = u ? load(ck(), []) : []; fav = u ? load(fk(), []) : [];
  document.body.classList.toggle("in", !!u);
  $("#authBtn").textContent = u ? "Keluar" : "Masuk";
  $("#hello").textContent = u ? "Halo, " + u.nama.split(" ")[0] : "";
  renderFeatured(); renderProducts(); renderCart();
}
function openAuth(tab) {
  document.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("on", b.dataset.tab === tab));
  $("#loginForm").hidden = tab !== "login"; $("#regForm").hidden = tab !== "register";
  document.querySelectorAll(".err").forEach(e => e.textContent = "");
  $("#authModal").classList.add("show");
}
const closeAuth = () => $("#authModal").classList.remove("show");
$("#authBtn").onclick = () => { if (user) { openDrawer(false); setUser(null); toast("Kamu sudah keluar"); } else openAuth("login"); };
$("#closeAuth").onclick = closeAuth;
document.addEventListener("click", e => {
  const a = e.target.closest("[data-auth]"); if (a) openAuth(a.dataset.auth);
  const t = e.target.closest("[data-tab]"); if (t) openAuth(t.dataset.tab);
  const l = e.target.closest('a[href="#produk"],a[href="#kategori"],a[href="#unggulan"]');
  if (l && !user) { e.preventDefault(); $("#kunci").scrollIntoView(); openAuth("login"); }
});
$("#regForm").onsubmit = async e => {
  e.preventDefault();
  const f = e.target, err = f.querySelector(".err"), users = load("nelsi_users", []);
  const email = f.email.value.trim().toLowerCase();
  if (f.pass.value !== f.pass2.value) return err.textContent = "Kata sandi dan ulangannya tidak sama.";
  if (users.some(u => u.email === email)) return err.textContent = "Email ini sudah terdaftar. Silakan masuk.";
  const u = { nama: f.nama.value.trim(), email, hp: f.hp.value.trim(), pass: await hash(f.pass.value) };
  users.push(u); save("nelsi_users", users);
  f.reset(); closeAuth(); setUser(u); toast("Akun berhasil dibuat. Selamat datang, " + u.nama.split(" ")[0] + "!");
};
$("#loginForm").onsubmit = async e => {
  e.preventDefault();
  const f = e.target, err = f.querySelector(".err");
  const u = load("nelsi_users", []).find(x => x.email === f.email.value.trim().toLowerCase());
  if (!u || u.pass !== await hash(f.pass.value)) return err.textContent = "Email atau kata sandi salah. Belum punya akun? Pilih Buat Akun.";
  f.reset(); closeAuth(); setUser(u); toast("Selamat datang kembali, " + u.nama.split(" ")[0] + "!");
};
const savedEmail = load("nelsi_session", null);
setUser(load("nelsi_users", []).find(x => x.email === savedEmail) || null);