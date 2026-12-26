# Roadmap Pengembangan Artikel

Roadmap ini mencatat urutan pengembangan yang telah disepakati. Status perlu diperbarui setelah setiap tahap selesai.

## Prinsip pengerjaan

- Kerjakan fondasi antarmuka sebelum menambahkan fitur tambahan.
- Utamakan desain minimalis dan mobile-first.
- Pertahankan sistem artikel Markdown dan metadata yang sudah ada.
- Hindari pengulangan navigasi dan polusi visual.
- Uji setiap tahap sebelum melanjutkan ke tahap berikutnya.

## Tahap 1: Struktur navigasi dan landing page

**Status: Belum dimulai**

- [ ] Menjadikan landing page sebagai tampilan awal.
- [ ] Menyederhanakan header menjadi Beranda, Kategori, dan Tentang.
- [ ] Membuat dropdown Kategori yang dibangun otomatis dari `articles/index.json`.
- [ ] Memastikan dropdown dapat menampung kategori yang banyak, termasuk perilaku scroll jika diperlukan.
- [ ] Menyediakan tampilan navigasi yang sesuai untuk perangkat seluler.
- [ ] Memastikan tautan artikel langsung tetap dapat dibuka.

## Tahap 2: Komposisi halaman beranda

**Status: Belum dimulai**

- [ ] Bagian pengenalan singkat situs.
- [ ] Area artikel unggulan.
- [ ] Daftar artikel terbaru.
- [ ] Akses penjelajahan kategori dan koleksi.
- [ ] Footer sederhana.
- [ ] Menghindari kartu besar yang menghabiskan ruang layar.

## Tahap 3: Pengalaman membaca artikel

**Status: Belum dimulai**

- [ ] Menata tipografi dan lebar kolom bacaan.
- [ ] Menata metadata artikel.
- [ ] Menambahkan atau menyempurnakan daftar isi yang dapat dibuka dan ditutup.
- [ ] Memastikan teks Arab tampil dengan RTL dan font yang sesuai.
- [ ] Menyediakan navigasi kembali, artikel sebelumnya, dan artikel berikutnya.
- [ ] Memastikan tampilan nyaman pada ponsel dan desktop.

## Tahap 4: Fitur tambahan

**Status: Belum dimulai**

- [ ] Mode terang dan gelap, dengan preferensi yang tersimpan di browser.
- [ ] Pencarian artikel.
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

Mulai dari **Tahap 1 dan Tahap 2 sebagai satu pekerjaan terpadu**. Bangun kerangka landing page dan navigasi baru, tetapi pertahankan fungsi pembaca Markdown yang sudah ada.
