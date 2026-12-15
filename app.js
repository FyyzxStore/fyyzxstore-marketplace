// Isi konfigurasi ini setelah membuat proyek Supabase.
const SUPABASE_URL = "sb_publishable_WRJhggc5Vo8WVFFOud9CWA_90i8lJZ_";
const SUPABASE_ANON_KEY = "sb_publishable_WRJhggc5Vo8WVFFOud9CWA_90i8lJZ_";
const ADMIN_WHATSAPP = "6289517717144"; // Format internasional tanpa +, contoh Indonesia: 62812xxxxxxx
const IMAGE_BUCKET = "product-images";

const configured = SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("PASTE_") && !SUPABASE_ANON_KEY.includes("PASTE_");
const db = configured ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
let products = [];
let selectedCategory = "Semua";
let selectedProduct = null;

const $ = (id) => document.getElementById(id);
const rupiah = (n) => new Intl.NumberFormat("id-ID", {style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n || 0);
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2800)}
function safeText(value=""){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showDialog(id){$(id).showModal()}
function closeDialog(id){$(id).close()}
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeDialog(b.dataset.close)));
$("year").textContent=new Date().getFullYear();

async function loadProducts(){
  if(!db){products=[];renderProducts();$("product-count").textContent="Konfigurasi database belum diisi";return}
  const {data,error}=await db.from("products").select("*").order("created_at",{ascending:false});
  if(error){console.error(error);$("product-grid").innerHTML='<div class="empty-state">Katalog belum tersedia. Admin perlu menyelesaikan konfigurasi database.</div>';return}
  products=data||[];renderProducts();
}
function renderProducts(){
  const q=$("search").value.trim().toLowerCase();
  const list=products.filter(p=>(selectedCategory==="Semua"||p.category===selectedCategory)&&(`${p.name} ${p.description} ${p.category}`).toLowerCase().includes(q));
  $("product-count").textContent=`${list.length} produk`;
  $("product-grid").innerHTML=list.length?list.map(p=>`
    <article class="product-card">
      <img class="product-image" src="${safeText(p.image_url||"")}" alt="${safeText(p.name)}" loading="lazy" onerror="this.style.display='none'">
      <div class="product-info"><span class="tag">${safeText(p.category)}</span><h3>${safeText(p.name)}</h3>
      <p>${safeText(p.description).slice(0,100)}${p.description.length>100?"…":""}</p><div class="price">${rupiah(p.price)}</div>
      <div class="card-actions"><button class="btn btn-outline" data-detail="${p.id}">Detail</button><button class="btn btn-primary" data-buy="${p.id}">Beli</button></div></div>
    </article>`).join(""):'<div class="empty-state">Belum ada produk yang cocok. Coba kategori atau kata kunci lain.</div>';
  document.querySelectorAll("[data-detail]").forEach(b=>b.onclick=()=>openDetail(b.dataset.detail));
  document.querySelectorAll("[data-buy]").forEach(b=>b.onclick=()=>openOrder(b.dataset.buy));
}
$("search").addEventListener("input",renderProducts);
$("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;selectedCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
function openDetail(id){const p=products.find(x=>String(x.id)===String(id));if(!p)return;selectedProduct=p;$("product-detail").innerHTML=`<span class="eyebrow">${safeText(p.category)}</span><h2>${safeText(p.name)}</h2><img class="detail-image" src="${safeText(p.image_url||"")}" alt="${safeText(p.name)}"><h3>${rupiah(p.price)}</h3><p class="muted" style="white-space:pre-wrap;line-height:1.7">${safeText(p.description)}</p><button class="btn btn-primary" id="detail-buy">Pesan melalui WhatsApp</button>`;$("detail-buy").onclick=()=>{closeDialog("product-dialog");openOrder(id)};showDialog("product-dialog")}
function openOrder(id){selectedProduct=products.find(x=>String(x.id)===String(id));if(!selectedProduct)return;$("order-product").textContent=`${selectedProduct.name} — ${rupiah(selectedProduct.price)}`;$("order-form").reset();showDialog("order-dialog")}
$("order-form").addEventListener("submit",e=>{e.preventDefault();if(!selectedProduct)return;const phone=ADMIN_WHATSAPP.replace(/\D/g,"");if(!/^62\d{8,15}$/.test(phone)){toast("Admin perlu mengatur nomor WhatsApp di app.js terlebih dahulu.");return}
 const name=$("buyer-name").value.trim(),buyerPhone=$("buyer-phone").value.trim(),note=$("buyer-note").value.trim();
 const message=`Halo FyyzxStore, saya ingin memesan:\nProduk: ${selectedProduct.name}\nKategori: ${selectedProduct.category}\nHarga: ${rupiah(selectedProduct.price)}\nNama: ${name}\nWhatsApp pembeli: ${buyerPhone}\nCatatan: ${note||"-"}\n\nMohon konfirmasi ketersediaan dan detail produk.`;
 window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,"_blank","noopener");closeDialog("order-dialog");
});

$("admin-open").onclick=()=>showDialog("admin-dialog");
$("login-form").addEventListener("submit",async e=>{e.preventDefault();if(!db){toast("Isi konfigurasi Supabase terlebih dahulu.");return}const {error}=await db.auth.signInWithPassword({email:$("admin-email").value,password:$("admin-password").value});if(error){toast("Login gagal. Periksa email dan password.");return}closeDialog("admin-dialog");await openAdmin()});
async function openAdmin(){if(!db)return;const {data:{session}}=await db.auth.getSession();if(!session){showDialog("admin-dialog");return}await renderAdminProducts();showDialog("manage-dialog")}
$("logout").onclick=async()=>{await db.auth.signOut();closeDialog("manage-dialog");toast("Kamu sudah keluar dari admin.")};
$("cancel-edit").onclick=resetProductForm;
function resetProductForm(){$("product-form").reset();$("edit-id").value=""}
async function renderAdminProducts(){const {data,error}=await db.from("products").select("*").order("created_at",{ascending:false});if(error){toast("Gagal memuat produk admin.");return}
 $("admin-products").innerHTML=(data||[]).map(p=>`<div class="admin-row"><img src="${safeText(p.image_url||"")}" alt=""><div class="grow"><b>${safeText(p.name)}</b><small>${rupiah(p.price)} · ${safeText(p.category)}</small></div><button class="btn btn-outline" data-edit="${p.id}">Edit</button><button class="btn btn-outline" data-delete="${p.id}">Hapus</button></div>`).join("")||'<p class="muted">Belum ada produk.</p>';
 document.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>editProduct(b.dataset.edit,data));
 document.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>deleteProduct(b.dataset.delete));
}
function editProduct(id,data){const p=data.find(x=>String(x.id)===String(id));if(!p)return;$("edit-id").value=p.id;$("p-name").value=p.name;$("p-category").value=p.category;$("p-price").value=p.price;$("p-description").value=p.description;window.scrollTo({top:0,behavior:"smooth"});toast("Ubah data lalu tekan Simpan produk. Foto baru opsional.")}
async function deleteProduct(id){if(!confirm("Hapus produk ini?"))return;const {error}=await db.from("products").delete().eq("id",id);if(error){toast("Gagal menghapus. Periksa izin admin.");return}toast("Produk dihapus.");await renderAdminProducts();await loadProducts()}
$("product-form").addEventListener("submit",async e=>{e.preventDefault();if(!db)return;const {data:{session}}=await db.auth.getSession();if(!session){toast("Sesi admin berakhir. Silakan masuk kembali.");return}
 const id=$("edit-id").value,name=$("p-name").value.trim(),category=$("p-category").value,price=Number($("p-price").value),description=$("p-description").value.trim(),file=$("p-image").files[0];
 // Marketplace ini hanya untuk produk/jasa gaming yang diizinkan. Jangan gunakan untuk menjual/memindahkan akun game.
 const blocked=/jual\\s*beli\\s*akun|akun\\s*(ff|free fire|ml|mobile legends|roblox)|password\\s*akun|email\\s*akun/i;
 if(blocked.test(name+" "+description)){toast("Listing akun game/kredensial tidak didukung. Masukkan produk atau jasa yang diizinkan.");return}
 if(!name||!description||!Number.isSafeInteger(price)||price<1){toast("Periksa nama, deskripsi, dan harga.");return}
 let image_url=null;
 if(file){if(file.size>3*1024*1024){toast("Ukuran foto maksimal 3 MB.");return}if(!["image/jpeg","image/png","image/webp"].includes(file.type)){toast("Format foto harus JPG, PNG, atau WEBP.");return}
   const ext=file.name.split(".").pop().toLowerCase(),path=`${crypto.randomUUID()}.${ext}`;
   const {error:upErr}=await db.storage.from(IMAGE_BUCKET).upload(path,file,{upsert:false,contentType:file.type});
   if(upErr){toast("Upload foto gagal. Periksa bucket dan izin storage.");return}
   image_url=db.storage.from(IMAGE_BUCKET).getPublicUrl(path).data.publicUrl;
 }
 const payload={name,category,price,description};if(image_url)payload.image_url=image_url;
 const result=id?await db.from("products").update(payload).eq("id",id):await db.from("products").insert(payload);
 if(result.error){console.error(result.error);toast("Gagal menyimpan. Periksa tabel dan kebijakan database.");return}
 toast("Produk berhasil disimpan.");resetProductForm();await renderAdminProducts();await loadProducts();
});

loadProducts();
