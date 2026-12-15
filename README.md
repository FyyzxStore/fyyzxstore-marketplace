# FyyzxStore v1.0

Marketplace publik untuk produk dan jasa gaming yang diizinkan oleh ketentuan platform. Kategori katalog: Free Fire, Mobile Legends, Roblox. Proyek ini **bukan** untuk listing jual-beli akun, kredensial, atau pemindahan akun yang dilarang penerbit game.

## Isi proyek
- `index.html` — halaman publik, katalog, detail, form pesanan, admin.
- `styles.css` — desain responsif dark gaming.
- `app.js` — katalog Supabase, login admin, CRUD produk, upload foto, checkout WhatsApp.
- `supabase-schema.sql` — tabel, RLS, dan bucket gambar.

## A. Buat database dan admin Supabase
1. Dengan bantuan orang tua/wali, buat proyek di https://supabase.com/.
2. Buka **SQL Editor**, tempel isi `supabase-schema.sql`, lalu jalankan.
3. Buka **Project Settings > API**. Salin Project URL dan `anon`/publishable key. Jangan pernah menggunakan `service_role` key di website.
4. Buka **Authentication > Providers / Settings** dan nonaktifkan pendaftaran publik (Allow new users to sign up).
5. Buka **Authentication > Users**, buat satu user admin dengan email dan password kuat. Simpan password secara pribadi.
6. Pastikan kebijakan SQL sudah diterapkan. Kebijakan ini memberi akses tulis kepada user yang login; karena itu pendaftaran publik harus tetap nonaktif dan hanya admin tepercaya yang boleh dibuat.

## B. Konfigurasi website
Buka `app.js` dan ganti:
- `PASTE_SUPABASE_PROJECT_URL` dengan Project URL.
- `PASTE_SUPABASE_ANON_PUBLIC_KEY` dengan anon/publishable key.
- `628xxxxxxxxxx` dengan nomor WhatsApp admin, format internasional tanpa tanda `+`, misalnya `62812xxxxxxx`.

Anon/publishable key boleh ada di frontend bila RLS sudah benar. Jangan pernah menaruh `service_role` key, password admin, atau token rahasia di `app.js`.

## C. Tes lokal di Android
1. Ekstrak ZIP ke folder Termux, misalnya `~/fyyzxstore`.
2. Jalankan:
   ```bash
   pkg update
   pkg install python
   cd ~/fyyzxstore
   python -m http.server 8080
   ```
3. Buka browser HP dan kunjungi `http://127.0.0.1:8080`.
4. Masuk Admin, tambahkan produk uji yang memang diizinkan, lalu cek apakah produk tampil di katalog.
5. Coba tombol Beli. Pastikan WhatsApp terbuka dengan isi pesanan yang benar.

## D. Deploy gratis dengan GitHub Pages
1. Dengan bantuan orang tua/wali, buat akun GitHub sesuai batas usia dan ketentuan layanan.
2. Buat repository baru bernama `fyyzxstore` (Public).
3. Upload `index.html`, `styles.css`, `app.js`, dan `supabase-schema.sql` (README opsional) ke root repository.
4. Buka **Settings > Pages**.
5. Pada **Build and deployment**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu Save.
6. Tunggu proses selesai. GitHub akan menampilkan alamat publik `https://USERNAME.github.io/fyyzxstore/`.
7. Tes dari browser lain atau perangkat lain.

## E. Cara mengelola produk
1. Buka website publik.
2. Tekan Admin dan masuk dengan email/password admin.
3. Isi nama, kategori, harga, deskripsi, dan foto.
4. Tekan Simpan produk.
5. Gunakan tombol Edit atau Hapus di daftar admin.

## F. Cara kerja pemesanan WhatsApp
Pembeli mengisi nama, nomor WhatsApp, catatan, dan persetujuan. Website membuka `wa.me` dengan pesan yang sudah diisi. Pembeli tetap harus menekan tombol Kirim di WhatsApp. Ini bukan notifikasi otomatis server-to-server dan tidak membutuhkan WhatsApp API.

## Keamanan dan privasi
- Jangan meminta atau menyimpan password, OTP, email login, cookie, atau token game.
- Jangan unggah screenshot yang memperlihatkan data pribadi.
- Jangan menjual akun game atau item digital jika ketentuan penerbit melarang pengalihan/penjualannya.
- Beri tahu pembeli bagaimana data kontak mereka digunakan. Form meminta persetujuan sebelum membuka WhatsApp.
- Jangan menaruh secret/service-role key di frontend.
- Untuk bisnis yang menerima pelanggan publik, siapkan halaman kebijakan privasi, ketentuan layanan, dan kontak pengelola sebelum promosi.
- Karena pemilik proyek masih di bawah 18 tahun, minta orang tua/wali mendampingi pembuatan akun layanan, hosting, dan pengelolaan transaksi.

## Catatan batasan versi 1.0
- Belum ada pembayaran otomatis, escrow, chat internal, akun penjual, atau pengiriman digital.
- Pesanan dikirim lewat WhatsApp; status pesanan dikelola manual.
- Foto disimpan di Supabase Storage; katalog dan harga disimpan di Supabase Database.
