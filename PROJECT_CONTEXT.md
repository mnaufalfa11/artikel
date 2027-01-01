# Konteks Proyek Artikel

Dokumen ini menjadi sumber konteks utama untuk melanjutkan pengembangan proyek di percakapan ChatGPT baru.

## Identitas proyek

- **Nama:** Artikel
- **Repository:** https://github.com/mnaufalfa11/artikel
- **Branch utama:** `main`
- **Situs GitHub Pages:** https://mnaufalfa11.github.io/artikel/
- **Bahasa utama:** Indonesia
- **Jenis situs:** situs statis untuk membaca tulisan keislaman dan dokumentasi teknis berbasis Markdown.
- **Build:** saat ini tidak memerlukan proses build.

## Tujuan

Menggabungkan tulisan keislaman dan dokumentasi teknis dalam satu situs bernama **Artikel**. Situs harus sederhana, nyaman dibaca, mudah dikelola, dan tetap ringan pada perangkat seluler.

Konten artikel disimpan sebagai berkas Markdown. Daftar artikel dan metadata dikelola melalui `articles/index.json`.

## Struktur repository saat ini

- `index.html`: kerangka halaman situs.
- `style.css`: seluruh gaya tampilan.
- `app.js`: logika pemuatan katalog, navigasi hash, rendering Markdown, daftar isi, dan interaksi pembaca.
- `articles/index.json`: indeks artikel dan metadata.
- `articles/`: berkas Markdown artikel keislaman.
- `docs/`: berkas Markdown tutorial dan aset pendukung.
- `README.md`: pengantar repository.

## Kondisi antarmuka saat ini

Landing page berada pada root situs. Header memuat Beranda, Kategori (dropdown dinamis), dan Tentang. Beranda memiliki tiga bagian utama: pengenalan situs, daftar kategori yang dapat diklik, dan daftar seluruh judul artikel yang dapat dibuka langsung. Kategori dan daftar artikel dibangun dinamis dari `articles/index.json`; daftar artikel diurutkan dari tanggal terbaru dan hanya menampilkan judul. Halaman kategori serta Tentang menggunakan hash route.

Pembaca artikel ditampilkan sebagai halaman terpisah tanpa sidebar. Pembaca kembali ke Beranda melalui menu header, lalu menjelajahi artikel melalui daftar di Beranda atau halaman kategori. Navigasi artikel sebelumnya/berikutnya tetap tersedia. Validasi visual dan fungsional lintas perangkat masih perlu dilakukan.

Struktur dan fungsi pemuatan Markdown yang sudah ada perlu dipertahankan selama perombakan antarmuka, kecuali ada alasan teknis yang jelas untuk mengubahnya.

## Keputusan desain yang sudah disepakati

1. Halaman awal situs akan menjadi **landing page**.
2. Header dibuat minimalis dengan tiga menu utama: **Beranda**, **Kategori**, dan **Tentang**.
3. Menu **Kategori** menggunakan dropdown. Daftar kategori dibuat otomatis dari metadata artikel di `articles/index.json`, bukan ditulis satu per satu di HTML.
4. Dropdown kategori harus tetap nyaman digunakan jika jumlah kategori bertambah; pada layar sempit atau daftar panjang, menu dapat dibuat scrollable.
5. Kategori tidak ditampilkan sebagai deretan tab permanen di header.
6. Koleksi utama saat ini adalah **Keislaman** dan **Tutorial**. Kategori merupakan pengelompokan yang lebih spesifik dan jumlahnya dapat bertambah.
7. Tampilan keseluruhan harus minimalis, bersih, dan tidak dipenuhi kartu besar atau elemen dekoratif.
8. Halaman artikel harus mengutamakan keterbacaan, termasuk dukungan teks Arab dengan arah kanan-ke-kiri (RTL).
9. Perubahan UI tidak boleh menghilangkan artikel atau merusak mekanisme pemuatan Markdown yang sudah berjalan.

## Fitur yang direncanakan

- Landing page dengan tiga bagian: pengenalan situs, tautan kategori, dan daftar seluruh judul artikel.
- Halaman atau tampilan daftar artikel berdasarkan kategori.
- Halaman Tentang.
- Pembaca artikel yang nyaman, termasuk daftar isi dan navigasi antarartikel.
- Mode terang dan gelap.
- Pencarian artikel.
- Bookmark lokal di browser.
- Pengaturan ukuran huruf.
- Fitur berbagi artikel.

Fitur-fitur tersebut merupakan rencana, bukan pernyataan bahwa semuanya sudah tersedia.

## Data artikel

Metadata artikel berada di `articles/index.json`. Setiap entri saat ini menggunakan properti seperti:

- `id`
- `title`
- `file`
- `category`
- `tags`
- `date`
- `author`
- `description`
- `section`

Gunakan data indeks sebagai sumber utama untuk membangun daftar artikel, kategori, dan koleksi. Hindari duplikasi daftar kategori secara manual.

## Catatan untuk sesi pengembangan berikutnya

- Periksa kondisi repository terbaru sebelum mengedit.
- Jangan menganggap rencana sebagai fitur yang sudah selesai.
- Pertahankan konten Markdown dan metadata yang sudah ada.
- Setelah perubahan, perbarui `CHANGELOG.md`, `ROADMAP.md`, dan `SESSION_NOTES.md`.
- Jika keputusan desain berubah, perbarui dokumen ini dan `ROADMAP.md`.


## Keputusan navigasi pembaca artikel (2026-12-29)

- Sidebar daftar artikel dan pencarian di halaman pembaca dihapus seluruhnya.
- Pembaca kembali ke Beranda melalui menu header untuk menjelajahi daftar artikel dan kategori.
- Header tetap memuat Beranda, Kategori (dropdown dinamis), dan Tentang.
- Navigasi artikel sebelumnya/berikutnya tetap dipertahankan.


## Hasil audit UI (2026-12-29)

- Audit UI awal dicatat di `docs/audit-ui-2026-12-29.md`.
- Struktur visual dan keputusan desain saat ini dipertahankan; belum ada perubahan CSS/HTML pada audit ini.
- Prioritas perbaikan: lebar kolom baca desktop, target sentuh navigasi ponsel, cakupan RTL untuk paragraf/tabel Arab, dan konsolidasi CSS lama setelah baseline visual tersedia.
- Validasi browser interaktif pada beberapa ukuran layar masih terbuka.

## Audit tampilan lanjutan (2026-12-29)
- Audit lanjutan memeriksa CSS/HTML terbaru dan meminta tangkapan desktop 1440px serta ponsel 390px.
- Tangkapan berhasil dibuat tetapi URL gambar tidak dapat diperiksa secara visual pada sesi audit; jangan mengklaim inspeksi visual manual telah lulus.
- Temuan yang dikonfirmasi: kolom prosa desktop tidak dibatasi terpisah dari kontainer 1040px; target sentuh menu ponsel diperkirakan 37–38px; CSS masih memiliki selector lama/override; RTL otomatis baru diterapkan pada blockquote Arab.
- Ukuran isi artikel ponsel sekitar 15.7px / line-height 1.72 masih wajar. Beranda ringkas tetap sesuai keputusan.
- Tidak ada kode UI yang diubah. Rincian tercatat pada docs/audit-ui-2026-12-29.md.
## Pembenahan tampilan (2026-12-29)
- Lebar kolom prosa dibatasi 780px, wadah artikel 820px; target sentuh header minimal 44px; tinggi header/offset heading diselaraskan.
- Menu header menandai halaman aktif dengan aria-current.
- Parser menerapkan RTL pada paragraf, item daftar, dan sel tabel dengan teks Arab dominan; teks campuran yang didominasi Latin tidak dipaksa RTL.
- Versi aset: style.css?v=6 dan app.js?v=7.
- Commit kode: style.css d4045878e71406b8da1af24e52d0269a0133507f; app.js ceb70bfbeaf981a88908188f0b202ae12d0e5d5e dan 750a6e7246e2646a75da016e5ded6934857f9b87; index.html 7928e6382751cdc99eca6251110bb53c4812e2da.
- Sumber GitHub terbaru sudah memuat perbaikan, tetapi GitHub Pages masih mengembalikan CSS lama saat pemeriksaan terakhir. Validasi visual publik masih menunggu pembaruan deployment/cache.

## Perbaikan navigasi artikel mobile (2026-12-29)
- Screenshot pengguna menunjukkan kartu Sebelumnya/Selanjutnya menyempit pada ponsel sehingga judul terpecah menjadi banyak baris.
- CSS diperbaiki: kedua kolom footer diberi dasar flex yang seimbang dan `min-width:0`; kartu memakai lebar penuh. Pada viewport <=600px, kartu ditumpuk vertikal dengan lebar 100%.
- CSS cache version dinaikkan ke `style.css?v=8`.
- Commit: style.css `92b06b0422c643b2dc5d83555e4ae2ca37bba4de`; index.html `273e6aff49e741e0b2ef08414ccef01e27afc9eb`.
- Perlu validasi ulang screenshot ponsel setelah GitHub Pages memperbarui deployment. Desktop belum diuji sesuai keputusan pengguna.

## Konsolidasi CSS (2026-12-29)
- Selector override besar untuk penyegaran artikel dan penyempurnaan responsivitas dipindahkan ke aturan dasar serta breakpoint utama; dua blok override akhir yang bertumpuk dihapus.
- Aturan efektif dipertahankan: kanvas artikel tanpa kartu, lebar prosa 780px, wadah artikel 820px, TOC ringkas, tipografi mobile, RTL Arab, navigasi aktif, dan kartu navigasi artikel mobile bertumpuk.
- Breakpoint utama 900px, 600px, dan 340px dipertahankan; aturan khusus landing dan komponen lain tetap berada pada bagian masing-masing.
- `style.css` cache version dinaikkan menjadi `v=9`.
- Commit konsolidasi CSS `cda9f6d5754a8e46132eb37c6a134ef45a4eee5a`; penyesuaian kolom footer `04fcd31e206bf08c2ccca7d583b538e7fdeffe23`; cache HTML `23eb0103478788ee3c912c50add0207aa725988b`.
- Pemeriksaan struktur: kurung kurawal seimbang. Belum ada parser CSS eksternal atau uji browser otomatis; validasi visual tetap diperlukan, terutama footer navigasi artikel.
- Koreksi akhir konsolidasi: aturan breakpoint khusus <=340px dipertahankan kembali dalam sumber final; commit tambahan `442c77ec0848f702a853fd1e0f510b843365f3a7`. GitHub raw `main/style.css` mengonfirmasi dua blok override akhir sudah tidak ada dan aturan <=340px tetap tersedia.
- Saat pemeriksaan terakhir, GitHub Pages masih menyajikan HTML/CSS versi sebelumnya (belum memanggil `style.css?v=9`); jangan nyatakan konsolidasi sudah tampil publik sebelum cache/deployment terbarui.


## Dukungan banyak kategori per artikel (2027-01-01)

- Metadata katalog menggunakan `categories` sebagai array string. Contoh: `"categories": ["Pendidikan", "Teknologi"]`.
- Satu artikel tetap memiliki satu ID dan satu berkas Markdown, tetapi dapat muncul pada halaman beberapa kategori.
- Daftar kategori dan hitungan pada Beranda/dropdown dihitung dari seluruh array; hitungan menggunakan jumlah artikel unik.
- Filter halaman kategori mencocokkan setiap elemen `categories`.
- `app.js` masih menerima properti lama `category` sebagai fallback untuk kompatibilitas, tetapi metadata baru harus memakai `categories`.
- Kategori tidak menentukan kepemilikan konten. Properti `section` tetap dipertahankan sebagai pengelompokan lama dan belum dimigrasikan menjadi model koleksi jamak.


## Penerapan kategori jamak pada seluruh artikel lama (2027-01-01)

- Seluruh 19 entri katalog kini memiliki minimal dua kategori berdasarkan pokok bahasan isi masing-masing.
- Satu artikel tetap memiliki satu ID dan satu file Markdown; kategori tambahan hanya menambah titik penemuan, bukan salinan konten.
- Kategori untuk terjemahan kitab mencakup penanda `Terjemahan` dan tema isi bab. Ini pengelompokan sementara pada katalog artikel; restrukturisasi menjadi Buku → Versi Terjemahan → Bab tetap menjadi pekerjaan terpisah.
- Kategori lintas bidang ditetapkan secara editorial dengan menghindari label yang terlalu sempit; kategori tidak otomatis mengubah properti `section` yang masih dipakai sebagai koleksi lama.


## Hirarki jenis konten (2027-01-01)

Situs mengelompokkan materi publik berdasarkan jenis konten utama:
- **Artikel**: tulisan mandiri.
- **Buku**: karya dengan daftar isi/bab yang tampil di dalam halaman buku, bukan sebagai entri katalog terpisah.
- **Naskah**: teks seperti lirik lagu, qasidah, nadzam, matan, doa, atau teks sejenis.

Kategori bersifat lintas jenis konten dan satu item dapat memiliki beberapa kategori. Data katalog memakai properti `items`, setiap item memiliki `type` (`article`, `book`, atau `manuscript`), dan buku menyimpan daftar bagian pada properti `chapters`. Bab buku tidak dimasukkan sebagai item mandiri. Jenis tambahan hanya ditambahkan jika membutuhkan struktur atau tampilan yang berbeda.
