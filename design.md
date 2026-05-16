# Livinmille - UI/UX Design & Architecture Document

Dokumen ini mendeskripsikan secara spesifik arah desain, preferensi visual, dan teknologi antarmuka (UI/UX) untuk website Livinmille berdasarkan visi pengembangan terbaru.

## 1. Target Audiens & Posisi Merek
- **Target Pasar Utama**: Pecinta fashion streetwear, khususnya penikmat baju dengan potongan *boxy* dan *oversize*.
- **Tujuan Utama Website**: Menjadi platform utama penjualan baju, menarik perhatian pembeli dengan visual yang memukau, dan mempermudah pelanggan mendapatkan informasi mendetail mengenai brand Livinmille.

## 2. Arahan Visual & Estetika (Vibe)
- **Kesan Visual**: Elegan dan Minimalis.
- **Tema Warna**: 
  - **Latar Belakang**: Tema gelap (*Dark Mode*) untuk memberikan kesan eksklusif dan mewah.
  - **Warna Aksen**: Tulang (*Bone White*) dan Perak (*Silver*) untuk teks, tombol, garis, dan elemen sorotan (*highlight*) yang memberikan kontras halus dan elegan.
- **Tipografi**: Menggunakan jenis huruf **Sans-Serif** yang modern, bersih, dan nyaman dipandang, sangat disukai oleh target pasar pecinta fashion masa kini.

## 3. Alur Belanja & Konversi (User Flow)
- **Fokus Checkout**: Website ini bertindak sebagai katalog premium. Tidak ada fitur keranjang belanja internal.
- **Integrasi Pihak Ketiga**: Ketika pengguna menekan tombol "Beli", mereka akan langsung diarahkan (*redirect*) ke tautan toko resmi Livinmille di **Shopee**.

## 4. Animasi, Interaksi & Pengalaman Pengguna (UX)
Animasi menjadi salah satu nilai jual utama agar pengguna langsung terpukau pada pandangan pertama (*first impression*).
- **GSAP (GreenSock)**: Akan digunakan sebagai pustaka animasi utama melalui ESM. Menggunakan modul seperti `gsap`, `ScrollTrigger`, dan `ScrollToPlugin` untuk membuat elemen interaktif saat *scrolling*.
- **Barba.js**: Diimplementasikan untuk memberikan efek transisi halaman (*page transitions*) yang canggih tanpa *reload*, khususnya efek memunculkan gambar dengan mulus saat pengguna berpindah dari galeri ke detail produk.
- **Lenis (Smooth Scrolling)**: Menggunakan Lenis untuk memastikan pengalaman menggulir halaman terasa *fluid*, natural, dan sangat premium.

## 5. Kebutuhan Konten Media
- **Galeri Produk**: Animasi pintar untuk foto produk.
- **Testimoni Pelanggan**: Akan ada seksi khusus yang elegan untuk menampilkan ulasan dan testimoni pelanggan guna membangun kepercayaan audiens.

## 6. Detail Informasi Produk
Halaman detail produk (*Product Detail Page*) akan mendeskripsikan setiap item secara komprehensif:
- Spesifikasi bahan/material yang digunakan.
- Tingkat ketebalan (*gramasi/thickness*) kain.
- Narasi dan makna/filosofi di balik setiap desain baju.
- Panduan ukuran yang detail.

## 7. Skalabilitas
- Arsitektur antarmuka (terutama grid dan navigasi) akan dibuat modular.
- Website disiapkan untuk mampu menampung penambahan volume serta ragam kategori produk di masa depan seiring membesarnya bisnis Livinmille.
