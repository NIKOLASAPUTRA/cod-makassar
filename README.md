# COD MAKASSAR Store

Aplikasi katalog fashion branded second dengan alur pembelian melalui WhatsApp dan Shopee. Pengunjung tidak perlu login; dashboard hanya untuk admin terdaftar.

## Stack
- React + TypeScript + Vite
- Supabase Database, Auth, Storage, RLS
- React Router, Lucide React
- Vercel deployment

## Menjalankan lokal
1. Install Node.js 20 atau lebih baru.
2. Salin `.env.example` menjadi `.env.local`.
3. Isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` dari Supabase Project Settings → API.
4. Jalankan:
   ```bash
   npm install
   npm run dev
   ```
5. Buka URL localhost yang ditampilkan Vite.

Tanpa konfigurasi Supabase, halaman publik otomatis memakai produk demo. Login/admin dan operasi tulis memerlukan Supabase.

## Setup Supabase
1. Buat project Supabase.
2. Buka SQL Editor dan jalankan `supabase/migrations/001_initial_schema.sql`.
3. Buat user admin di Authentication → Users (email/password).
4. Salin UUID user tersebut lalu jalankan:
   ```sql
   insert into public.admin_users(user_id)
   values ('UUID_USER_AUTH');
   ```
5. Isi `.env.local` dengan Project URL dan anon/public key.
6. Jalankan aplikasi kembali, buka `/admin/login`, lalu masuk memakai akun admin.

**Keamanan:** jangan pernah memasukkan `service_role` key ke frontend. RLS membatasi operasi tulis ke UUID yang tercatat di `admin_users`. Login saja tidak otomatis menjadikan seseorang admin.

## Deployment Vercel
1. Push folder proyek ini ke repository GitHub baru bernama `cod-makassar-store`.
2. Import repository tersebut ke Vercel.
3. Framework preset: Vite. Build command `npm run build`; output directory `dist`.
4. Tambahkan environment variables `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
5. Deploy. `vercel.json` sudah mengatur fallback SPA untuk URL detail produk dan admin.

## Catatan fitur versi awal
- Katalog, detail produk, pencarian, filter kategori/merek/ukuran/harga, sorting, dan status tersedia/terjual.
- WhatsApp memakai nomor 6282395297744 dan menyusun pesan otomatis sesuai produk.
- Tombol Shopee memakai URL produk bila ada, atau toko utama.
- Dashboard mendukung login admin, tambah/edit/hapus produk, upload beberapa foto, kategori baru, dan status produk.
- Pengaturan headline/banner/footer masih berupa informasi konfigurasi tetap; pengelolaan konten dinamis belum diaktifkan.
- Upload foto baru menambahkan baris gambar. Penghapusan/penyusunan ulang foto lama perlu pengembangan lanjutan.
- Produk demo berasal dari Unsplash dan diberi label. Hapus atau ganti dengan stok nyata sebelum toko dipublikasikan.
- Tautan WhatsApp, Shopee, dan identitas toko dapat disesuaikan pada source code.

## Build
```bash
npm run build
```
