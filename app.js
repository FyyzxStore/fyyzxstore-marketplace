// SET NOMOR WHATSAPP ADMIN: gunakan kode negara, tanpa tanda +. Contoh: 6281234567890
const ADMIN_WHATSAPP = "6281234567890";

// Ganti data contoh di bawah dengan katalog produk yang benar.
// image: isi dengan URL gambar produk milikmu (opsional).
const products = [
 {id:1,game:"Mobile Legends",name:"Contoh Akun MLBB",description:"Rank, skin, dan detail akun ditulis di sini.",price:150000,stock:true,code:"ML / 001",mark:"ML",image:""},
 {id:2,game:"Free Fire",name:"Contoh Akun Free Fire",description:"Level, bundle, dan detail akun ditulis di sini.",price:100000,stock:true,code:"FF / 002",mark:"FF",image:""},
 {id:3,game:"Roblox",name:"Contoh Akun Roblox",description:"Item dan informasi akun ditulis di sini.",price:75000,stock:true,code:"RB / 003",mark:"RB",image:""},
 {id:4,game:"Mobile Legends",name:"Contoh Akun MLBB Elite",description:"Tambahkan deskripsi produk yang jelas.",price:200000,stock:false,code:"ML / 004",mark:"ML",image:""}
];
let activeFilter="Semua";
const rupiah=n=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
const grid=document.getElementById("products");
function render(){
 const q=document.getElementById("search").value.trim().toLowerCase();
 const items=products.filter(p=>(activeFilter==="Semua"||p.game===activeFilter)&&(p.name.toLowerCase().includes(q)||p.game.toLowerCase().includes(q)));
 document.getElementById("count").textContent=String(items.length).padStart(2,"0");
 grid.replaceChildren();
 if(!items.length){const e=document.createElement("p");e.textContent="Produk tidak ditemukan.";e.style.color="#929bad";grid.append(e);return;}
 items.forEach(p=>{
  const card=document.createElement("article");card.className="product-card";
  const image=document.createElement("div");image.className="product-image";
  if(p.image){const img=document.createElement("img");img.src=p.image;img.alt=p.name;img.loading="lazy";img.style.cssText="width:100%;height:100%;object-fit:cover;position:absolute;inset:0";image.append(img);}
  else{const mark=document.createElement("span");mark.className="product-monogram";mark.textContent=p.mark;image.append(mark);}
  const code=document.createElement("span");code.className="product-code";code.textContent=p.code;image.append(code);
  const stock=document.createElement("span");stock.className="stock"+(p.stock?"":" sold");stock.textContent=p.stock?"TERSEDIA":"HABIS";image.append(stock);
  const info=document.createElement("div");info.className="product-info";
  const cat=document.createElement("div");cat.className="product-category";cat.textContent=p.game.toUpperCase();
  const name=document.createElement("h3");name.textContent=p.name;
  const desc=document.createElement("p");desc.textContent=p.description;
  const bottom=document.createElement("div");bottom.className="product-bottom";
  const price=document.createElement("span");price.className="price";price.textContent=rupiah(p.price);
  const buy=document.createElement("button");buy.className="buy";buy.textContent=p.stock?"BELI ↗":"HABIS";buy.disabled=!p.stock;buy.addEventListener("click",()=>openOrder(p));
  bottom.append(price,buy);info.append(cat,name,desc,bottom);card.append(image,info);grid.append(card);
 });
}
function openOrder(p){document.getElementById("order-id").value=p.id;document.getElementById("order-name").textContent=p.name;document.getElementById("order-price").textContent=rupiah(p.price);document.getElementById("order").showModal();}
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render();});
document.getElementById("search").addEventListener("input",render);
document.getElementById("close").addEventListener("click",()=>document.getElementById("order").close());
document.getElementById("order-form").addEventListener("submit",e=>{
 e.preventDefault();const p=products.find(x=>x.id===Number(document.getElementById("order-id").value));
 const name=document.getElementById("buyer-name").value.trim(),phone=document.getElementById("buyer-phone").value.trim(),note=document.getElementById("buyer-note").value.trim();
 if(!p||!name||!phone)return;
 if(ADMIN_WHATSAPP==="6281234567890"){alert("Nomor admin masih contoh. Ubah ADMIN_WHATSAPP di app.js sebelum menerima pesanan.");return;}
 const message=["Halo FyyzxStore, saya ingin memesan:","Produk: "+p.name,"Game: "+p.game,"Harga katalog: "+rupiah(p.price),"Nama: "+name,"Nomor WhatsApp: "+phone,"Catatan: "+(note||"-")].join("\n");
 window.open("https://wa.me/"+ADMIN_WHATSAPP+"?text="+encodeURIComponent(message),"_blank","noopener");document.getElementById("order").close();
});
document.getElementById("menu").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();render();
