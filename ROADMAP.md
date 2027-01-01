# Roadmap Pengembangan Artikel

Roadmap ini mencatat urutan pengembangan yang telah disepakati. Status diperbarui berdasarkan implementasi aktual.

## Prinsip pengerjaan

- Kerjakan fondasi antarmuka sebelum menambahkan fitur tambahan.
- Utamakan desain minimalis dan mobile-first.
- Pertahankan sistem artikel Markdown dan metadata yang sudah ada.
- Hindari pengulangan navigasi dan polusi visual.
- Uji setiap tahap sebelum melanjutkan ke tahap berikutnya.

## Tahap 1: Struktur navigasi dan landing page

**Status: Implementasi awal selesai, menunggu validasi visual dan fungsional**

- [x] Menjadikan landing page sebagai tampilan awal.
- [x] Menyederhanakan header menjadi Beranda, Kategori, dan Tentang.
- [x] Membuat dropdown Kategori yang dibangun otomatis dari `articles/index.json`.
- [x] Membatasi tinggi dropdown dan menyediakan scroll untuk daftar kategori panjang.
- [x] Menyediakan struktur navigasi responsif untuk perangkat seluler.
- [x] Menambahkan transisi fade + slide ringan antarhalaman dan antarartikel.
- [x] Menghormati preferensi `prefers-reduced-motion`.
- [x] Mempertahankan tautan artikel langsung melalui hash ID artikel.
- [x] Uji navigasi Beranda → kategori → artikel dan kembali; pengguna melaporkan berjalan normal (2026-12-29).
- [x] Uji tautan internal dan daftar isi; pengguna melaporkan berjalan normal (2026-12-29).
- [ ] Validasi visual langsung pada desktop dan perangkat seluler.

## Tahap 2: Komposisi halaman beranda

**Status: Implementasi awal selesai, menunggu validasi visual**

- [x] Bagian pengenalan singkat situs.
- [x] Daftar seluruh kategori sebagai tautan langsung.
- [x] Daftar seluruh judul artikel sebagai tautan langsung.
- [x] Urutan artikel berdasarkan tanggal terbaru.
- [x] Footer sederhana.
- [x] Menghapus bagian artikel pilihan, daftar terbaru terbatas, dan indeks koleksi agar beranda hanya memiliki tiga bagian utama.
- [x] Menghindari kartu besar yang menghabiskan ruang layar.
- [ ] Evaluasi komposisi setelah melihat hasil pada perangkat nyata.

## Tahap 3: Pengalaman membaca artikel

**Status: Fondasi sudah ada, perlu audit dan validasi**

- [x] Tipografi dasar dan lebar kolom bacaan sudah memiliki aturan CSS.
- [x] Metadata artikel (judul, kategori, tanggal, penulis, deskripsi, tag, dan estimasi baca) sudah ditampilkan.
- [ ] Meninjau tipografi, hirarki heading, spasi, dan lebar kolom pada perangkat nyata.
- [x] Daftar isi otomatis untuk artikel yang memiliki sedikitnya dua heading H2/H3.
- [ ] Menambahkan kontrol buka/tutup daftar isi jika hasil uji menunjukkan diperlukan.
- [x] Dukungan RTL untuk kutipan Arab dan elemen beratribut lang="ar" sudah tersedia di CSS.
- [ ] Memvalidasi teks Arab dalam paragraf, tabel, kutipan, dan campuran Latin-Arab.
- [x] Navigasi artikel sebelumnya/berikutnya tersedia.
- [x] Tautan Beranda tersedia pada header utama.
- [ ] Memastikan tampilan nyaman pada ponsel dan desktop.

## Tahap 4: Fitur tambahan

**Status: Belum dimulai**

- [ ] Mode terang dan gelap, dengan preferensi yang tersimpan di browser.
- [ ] Evaluasi kebutuhan pencarian global pada Beranda (sidebar pembaca telah dihapus berdasarkan keputusan desain 2026-12-29).
- [ ] Bookmark lokal.
- [ ] Pengaturan ukuran huruf.
- [ ] Berbagi artikel dengan dukungan salin tautan sebagai alternatif.
- [ ] Riwayat bacaan jika memang diperlukan.

## Kriteria penyelesaian

Sebuah tahap baru dinyatakan selesai setelah:

1. Implementasi sudah masuk ke branch utama.
2. Tampilan dan fungsi utamanya telah diperiksa.
3. Tidak ada kerusakan pada artikel yang sudah ada.
4. Catatan perubahan diperbarui di `CHANGELOG.md`.
5. Posisi pekerjaan berikutnya diperbarui di `SESSION_NOTES.md`.

## Prioritas saat ini

Pembenahan awal sudah diterapkan: kolom prosa 780px, wadah artikel 820px, target sentuh header 44px, token tinggi header diselaraskan, status menu aktif ditambahkan, dan deteksi RTL untuk paragraf/item daftar/sel tabel Arab dominan. Kode sudah ada di branch main. Sumber raw GitHub memuat perubahan, tetapi GitHub Pages masih mengembalikan stylesheet lama saat pemeriksaan terakhir; validasi publik belum selesai. Prioritas berikutnya: validasi visual/overflow 320/390/768/1440px dan RTL pada konten nyata. Konsolidasi penuh CSS lama tetap ditunda sampai ada baseline visual yang dapat dibandingkan. Uji navigasi kategori/artikel, tautan internal, dan daftar isi telah dilaporkan normal oleh pengguna. Sidebar pembaca telah dihapus.


## Catatan publikasi konten (2026-12-27)

- Artikel baru harus disimpan sebagai Markdown di folder `articles/` untuk koleksi Keislaman dan didaftarkan pada `articles/index.json`.
- Setiap artikel wajib memiliki kategori dan sedikitnya satu tag.
- Setiap kutipan sumber primer, terutama kutipan Arab, harus segera diikuti tautan yang mengarah langsung ke halaman kitab/rujukan yang dapat dibuka pembaca. Hindari hanya menaruh tautan umum di daftar pustaka jika tautan halaman spesifik tersedia.


## Pembaruan audit tampilan (2026-12-29)
- Pemeriksaan lanjutan mengonfirmasi temuan kolom baca, target sentuh, CSS bertumpuk, dan cakupan RTL.
- Tidak mengubah status validasi visual menjadi selesai karena tangkapan layar belum dapat diperiksa secara langsung.

## Implementasi pembenahan tampilan (2026-12-29)
- [x] Membatasi kolom prosa desktop hingga 780px dan wadah artikel 820px.
- [x] Menaikkan target sentuh header menjadi minimal 44px, termasuk penyesuaian layar <=340px.
- [x] Menyelaraskan token tinggi header dengan offset heading.
- [x] Menandai menu aktif melalui aria-current.
- [x] Menerapkan RTL otomatis pada paragraf, item daftar, dan sel tabel dengan teks Arab dominan.
- [x] Memastikan GitHub Pages telah memuat CSS/JS terbaru (HTML publik memanggil style.css?v=6 dan app.js?v=7; isi aset terbaru terverifikasi 2026-12-29).
- [ ] Validasi visual dan overflow pada 320px, 390px, 768px, dan 1440px.
- [ ] Konsolidasi selector CSS lama setelah baseline visual diperiksa.

## Verifikasi deployment lanjutan (2026-12-29)
- [x] GitHub Pages menyajikan referensi `style.css?v=6` dan `app.js?v=7`.
- [x] CSS publik memuat batas prosa 780px dan target sentuh navigasi 44px.
- [x] JavaScript publik memuat helper deteksi teks Arab dan pembaruan status navigasi aktif.
- [x] Pemeriksaan struktur katalog: 12 artikel, ID dan path unik, metadata index/frontmatter konsisten pada field yang diperiksa.
- [ ] Validasi visual/overflow pada 320px, 390px, 768px, dan 1440px tetap terbuka karena screenshot otomatis belum dapat diperiksa sebagai gambar.
- [ ] Konsolidasi selector CSS berulang tetap ditunda sampai baseline visual dapat diperiksa.

## Perbaikan navigasi artikel mobile (2026-12-29)
- [x] Mengidentifikasi kartu navigasi artikel menyempit pada screenshot ponsel.
- [x] Menyeimbangkan lebar kedua kolom footer dan menghapus batas maksimum kartu yang menyebabkan penyusutan.
- [x] Menumpuk kartu Sebelumnya/Selanjutnya secara vertikal pada viewport <=600px agar judul memperoleh lebar penuh.
- [ ] Verifikasi hasil pada GitHub Pages dan ponsel pengguna.
- [ ] Uji tampilan desktop ditunda sampai pengguna menggunakan komputer.

## Konsolidasi CSS (2026-12-29)
- [x] Memindahkan aturan efektif penyegaran artikel dari override akhir ke selector dasar.
- [x] Menggabungkan aturan breakpoint utama untuk layout artikel, header, tipografi, TOC, dan navigasi mobile.
- [x] Menghapus dua blok override akhir yang menduplikasi aturan dasar/responsif.
- [x] Mempertahankan aturan RTL Arab, navigasi aktif, serta perbaikan kartu navigasi artikel.
- [x] Menaikkan cache stylesheet menjadi `style.css?v=9`.
- [ ] Verifikasi visual hasil konsolidasi pada ponsel; desktop tetap menunggu sesi komputer.
- [ ] Validasi browser dan overflow pada 320px, 390px, 768px, dan 1440px.- [x] Memastikan aturan khusus viewport <=340px tetap dipertahankan pada sumber final (commit `442c77e`).
- [ ] Menunggu GitHub Pages memuat `style.css?v=9`, lalu verifikasi visual ulang navigasi artikel dan responsivitas ponsel.


## Pembaruan katalog — banyak kategori per artikel (2027-01-01)

- [x] Mengganti metadata kategori tunggal menjadi array `categories`.
- [x] Menampilkan satu artikel pada semua kategori yang ditetapkan tanpa menggandakan file.
- [x] Menghitung artikel unik per kategori dan mempertahankan fallback untuk metadata lama.
- [ ] Menetapkan kategori tambahan pada masing-masing artikel berdasarkan isi, bukan tebakan otomatis.
- [ ] Merancang migrasi `section` menjadi relasi koleksi jamak sebagai tahap terpisah.


## Penerapan kategori pada artikel lama (2027-01-01)

- [x] Menetapkan kategori jamak untuk seluruh 19 entri katalog berdasarkan isi.
- [x] Mempertahankan ID, jalur Markdown, tanggal, dan metadata lain.
- [x] Memperbarui panduan penambahan dokumen agar menggunakan array `categories`.
- [ ] Meninjau kembali taksonomi kategori setelah model koleksi dan struktur buku/terjemahan dirancang.


## Struktur katalog jenis konten — 2027-01-01

- [x] Memisahkan jenis konten utama menjadi Artikel, Buku, dan Naskah.
- [x] Menjadikan kategori lintas jenis konten.
- [x] Menggabungkan bagian terjemahan kitab معجزة القرآن menjadi satu item Buku dengan daftar isi internal.
- [ ] Menambahkan item Naskah setelah naskah pertama tersedia.
- [ ] Uji browser untuk navigasi jenis, kategori lintas jenis, dan daftar isi buku.
