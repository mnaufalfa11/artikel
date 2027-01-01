---
title: Panduan Memulai Situs Artikel
date: 2026-12-25
author: Tim Pengembang
categories: ["Dokumentasi", "Pengembangan Web"]
tags: ["panduan", "setup", "offline"]
description: Pengenalan lengkap sistem pembaca artikel statis dan cara menambahkan dokumen baru.
---

# Panduan Memulai Situs Artikel

Situs Artikel adalah pembaca artikel Markdown statis dan mandiri tanpa ketergantungan pada pustaka atau kerangka kerja CSS/JavaScript eksternal. Semua fungsi dijalankan langsung di peramban menggunakan JavaScript murni.

![Logo Artikel](docs/assets/logo.svg)

> **Catatan Penting:** Proyek ini dirancang agar aman dihosting pada penyedia hosting statis seperti **GitHub Pages** maupun **Cloudflare Pages** berkat penggunaan alamat relatif (*relative paths*).

---

## Fitur Utama

Berikut beberapa kemampuan bawaan aplikasi ini:

1. **Frontmatter Parser:** Ekstraksi otomatis metadata judul, tanggal, beberapa kategori, tag, dan deskripsi.
2. **Offline & Statis:** Beroperasi tanpa lingkungan server yang kompleks dan hanya memerlukan server web statis.
3. **Format Markdown Kaya:**
   - Heading berjenjang (`#` hingga `######`)
   - Daftar berurut dan tak berurut, serta *checklist*
   - Blok kutipan (*blockquote*)
   - Blok kode dengan penyorotan sintaks dan tombol salin
   - Tabel responsif
   - Gambar relatif dari folder `docs/assets/`

---

## Cara Menambahkan Dokumen Baru

Untuk menambahkan dokumen baru ke situs, ikuti langkah berikut:

### 1. Buat Dokumen Markdown
Simpan berkas `.md` di `articles/` untuk koleksi Keislaman atau `docs/` untuk koleksi Tutorial. Contoh berikut menggunakan `docs/panduan-git.md`:

```markdown
---
title: Panduan Dasar Git
date: 2026-12-25
author: Pengembang
categories: ["Pengembangan Web", "Version Control", "Git"]
tags: [git, cli, devops]
description: Perintah dasar git untuk pemula.
---

# Panduan Dasar Git
Isi panduan Anda di sini...
```

### 2. Daftarkan di index.json
Buka berkas `articles/index.json` dan tambahkan entri artikel Anda pada array `articles`:

```json
{
  "id": "panduan-git",
  "title": "Panduan Dasar Git",
  "file": "docs/panduan-git.md",
  "categories": ["Pengembangan Web", "Version Control", "Git"],
  "tags": ["git", "cli", "devops"],
  "date": "2026-12-25",
  "author": "Pengembang",
  "description": "Perintah dasar git untuk pemula."
}
```

### 3. Tambahkan Gambar ke docs/assets/
Simpan aset visual seperti diagram atau foto di `docs/assets/` dan rujuk dengan jalur relatif. Contoh berikut memakai logo yang sudah tersedia di repositori:

```markdown
![Logo Artikel](assets/logo.svg)
```

Jika memakai nama berkas lain, pastikan berkas tersebut benar-benar sudah disimpan di `docs/assets/`.
