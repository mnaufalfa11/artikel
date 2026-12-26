# Catatan Sesi Terakhir

Dokumen serah-terima untuk melanjutkan pekerjaan di percakapan berikutnya.

## Proyek

- Repository: https://github.com/mnaufalfa11/artikel
- Branch: `main`
- Situs: https://mnaufalfa11.github.io/artikel/

## Posisi terakhir

Pada 2026-12-27, artikel Telegraph “Fiqih Idul Fitri” telah dipindahkan dan disunting menjadi artikel Markdown berjudul **Fikih Salat Idul Fitri**.

Perubahan yang sudah masuk:
- `articles/fikih-salat-idul-fitri.md`: naskah artikel baru dalam kategori Fikih.
- `articles/index.json`: artikel didaftarkan pada koleksi Keislaman. Jumlah entri katalog menjadi 11.
- `CHANGELOG.md`: publikasi artikel dicatat.
- Naskah memuat tautan langsung ke halaman *Minhajul Qawim* dan *Busyra al-Karim* yang disebutkan pada sumber Telegraph.

Sumber naskah: https://telegra.ph/Fiqih-Sholat-Idul-Fitri-03-20

## Keputusan yang tetap berlaku

- Header hanya memiliki Beranda, Kategori, dan Tentang.
- Kategori dibuka melalui dropdown dinamis, bukan tab permanen.
- Sumber kategori adalah `articles/index.json`.
- Desain sederhana, bersih, hemat ruang, dan responsif.
- Konten keislaman dan tutorial tetap dalam satu proyek Artikel.
- Berkas artikel disimpan sebagai Markdown di `articles/`, lalu didaftarkan dalam `articles/index.json`.

## Status dan pekerjaan berikutnya

**Artikel telah ditambahkan ke branch main. Pemeriksaan tampilan GitHub Pages masih perlu dilakukan.**

1. Buka https://mnaufalfa11.github.io/artikel/ dan pastikan judul “Fikih Salat Idul Fitri” muncul di daftar artikel.
2. Buka artikel tersebut dan periksa format teks Arab, tautan rujukan, serta daftar isi.
3. Periksa halaman kategori Fikih; kategori seharusnya muncul otomatis dari metadata.
4. Jika daftar belum berubah, periksa status deployment GitHub Pages dan cache browser sebelum mengubah kode.

## Catatan editorial

- Ejaan dan struktur naskah Telegraph telah dirapikan.
- Tautan kitab mengarah ke halaman Turath yang dicantumkan pada naskah sumber.
- Penautan sumber tidak berarti seluruh hadis telah ditakhrij ulang atau seluruh rincian fikih telah diverifikasi ulang.
- Rujukan *Taqrirat Sadidah*, halaman 342, dicantumkan sebagaimana naskah sumber tanpa membuat tautan yang belum terverifikasi.

## Catatan teknis proyek

- Query aset kini `style.css?v=4` dan `app.js?v=5`.
- Pengujian visual lintas perangkat belum dianggap selesai.
