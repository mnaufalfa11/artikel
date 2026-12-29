---
title: Uji Coba Elemen Markdown
date: 2026-12-25
author: Dokumentasi
category: Referensi
tags: ["markdown", "tabel", "codeblock", "gambar"]
description: Demonstrasi lengkap heading, list, blockquote, kode program, tabel, dan gambar dari docs/assets/.
---

# Uji Coba Elemen Markdown

Halaman ini mendemonstrasikan berbagai format elemen Markdown yang didukung oleh parser ringan bawaan Situs Artikel.

## 1. Gambar Relatif

Berikut adalah gambar yang dipanggil dengan jalur relatif `assets/logo.svg` (sistem secara cerdas memetakannya ke `docs/assets/logo.svg`):

![Logo dari assets/](assets/logo.svg)

Dan berikut gambar yang dipanggil langsung menggunakan `docs/assets/logo.svg`:

![Logo dari docs/assets/](docs/assets/logo.svg)

---

## 2. Format Teks Dasar

Anda dapat memadukan berbagai gaya tipografi:
- **Teks Tebal (Bold)** dengan `**teks tebal**`
- *Teks Miring (Italic)* dengan `*teks miring*`
- ~~Teks Coret (Strikethrough)~~ dengan `~~teks coret~~`
- `Kode Sebaris (Inline Code)` dengan `` `kode` ``
- Tautan eksternal: [Dokumentasi MDN](https://developer.mozilla.org)

---

## 3. Daftar (Lists)

### Daftar Tak Berurut
- Item Pertama
  - Sub-item A
  - Sub-item B
- Item Kedua
- Item Ketiga

### Daftar Berurut
1. Langkah Satu: Periksa direktori proyek
2. Langkah Dua: Buka terminal atau peramban
3. Langkah Tiga: Jalankan server lokal

### Daftar Tugas (Task List)
- [x] Merancang antarmuka bersih berbasis palet `#215d3e`
- [x] Mengimplementasikan parser Markdown tanpa dependensi
- [x] Mendukung jalur relatif untuk GitHub Pages & Cloudflare Pages
- [ ] Menambahkan artikel panduan baru

---

## 4. Blok Kutipan (Blockquotes)

> **"Kunci kesederhanaan adalah kemampuan untuk menghilangkan hal-hal yang tidak esensial tanpa mengurangi esensi dari sistem itu sendiri."**
> 
> Blok kutipan ini dihiasi dengan warna aksen `#215d3e` pada garis batas kiri dan latar lembut yang nyaman dibaca.

---

## 5. Blok Kode Program (Code Blocks)

Blok kode di bawah ini dilengkapi dengan label bahasa pemrograman dan tombol salin cepat:

```javascript
// Contoh inisialisasi pembaca Markdown
async function muatArtikel(path) {
  try {
    const respon = await fetch(path);
    if (!respon.ok) throw new Error('Berkas tidak ditemukan');
    const teks = await respon.text();
    return parseMarkdown(teks);
  } catch (err) {
    console.error('Gagal memuat dokumen:', err);
  }
}
```

Contoh blok kode bash:

```bash
# Menjalankan server statis lokal untuk pengujian
python3 -m http.server 8000
# atau dengan Node.js
npx serve .
```

---

## 6. Tabel Data Responsif

Parser mendukung tabel dengan perataan teks (kiri, tengah, kanan):

| Komponen | Status | Keterangan |
| :--- | :---: | ---: |
| Frontmatter | Aktif | Membaca YAML header |
| Heading 1-6 | Aktif | Termasuk ID anchor |
| Blockquote | Aktif | Border aksen hijau |
| Tabel | Aktif | Striping baris zebra |
| Code Block | Aktif | Tombol salin bawaan |
| Aset Gambar | Aktif | Direktori docs/assets/ |

---

## 7. Heading Berjenjang

### Heading Level 3
Sub-bagian untuk pembagian materi yang lebih spesifik.

#### Heading Level 4
Rincian teknis tingkat empat.
