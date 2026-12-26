---
title: Panduan Memulai Arsip Tutorial
date: 2026-12-25
author: Tim Pengembang
category: Dasar
tags: [panduan, setup, offline]
description: Selamat datang di Arsip Tutorial, sistem dokumentasi statis ringan berbasis Markdown.
---

# Selamat Datang di Arsip Tutorial

Arsip Tutorial adalah pembaca artikel Markdown statis dan mandiri tanpa ketergantungan pada pustaka atau framework CSS/JS eksternal. Semua fungsi dijalankan langsung di peramban (browser) menggunakan Vanilla JavaScript murni.

![Logo Arsip Tutorial](docs/assets/logo.svg)

> **Catatan Penting:** Proyek ini dirancang agar aman di-host pada penyedia hosting statis seperti **GitHub Pages** maupun **Cloudflare Pages** berkat penggunaan alamat relatif (*relative paths*).

---

## Fitur Utama

Berikut adalah kapabilitas yang didukung secara bawaan oleh pembaca ini:

1. **Frontmatter Parser:** Ekstraksi otomatis metadata judul, tanggal, kategori, tag, dan deskripsi.
2. **Offline & Statis:** Beroperasi tanpa runtime server kompleks, hanya memerlukan static web server.
3. **Format Markdown Kaya:**
   - Heading berjenjang (`#` hingga `######`)
   - Daftar berurut dan tak berurut, serta *checklist*
   - Blok kutipan (*blockquote*)
   - Blok kode (*syntax highlight styled & copy button*)
   - Tabel responsif
   - Gambar relatif dari folder `docs/assets/`

---

## Cara Menambahkan Dokumen Baru

Untuk menambahkan artikel baru ke dalam arsip, ikuti langkah berikut:

### 1. Buat Dokumen Markdown
Letakkan berkas `.md` baru Anda di dalam folder `docs/`, contohnya `docs/panduan-git.md`:

```markdown
---
title: Panduan Dasar Git
date: 2026-12-25
author: Pengembang
category: Version Control
tags: [git, cli, devops]
description: Perintah dasar git untuk pemula.
---

# Panduan Dasar Git
Isi panduan Anda di sini...
```

### 2. Daftarkan di index.json
Buka berkas `docs/index.json` dan tambahkan entri artikel Anda pada array `articles`:

```json
{
  "id": "panduan-git",
  "title": "Panduan Dasar Git",
  "file": "docs/panduan-git.md",
  "category": "Version Control",
  "tags": ["git", "cli", "devops"],
  "date": "2026-12-25",
  "author": "Pengembang",
  "description": "Perintah dasar git untuk pemula."
}
```

### 3. Tambahkan Gambar ke docs/assets/
Simpan aset visual seperti diagram atau foto di `docs/assets/` dan rujuk di Markdown:

```markdown
![Diagram Alur](assets/diagram.png)
```

Sistem akan otomatis menyesuaikan jalur relatif gambar agar tetap terbaca dengan baik.
