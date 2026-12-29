---
title: GPT vs MS-DOS/MBR
category: Penyimpanan
date: 2026-12-25
author: Dokumentasi
tags: [gpt, mbr, partisi, uefi]
description: Perbandingan skema partisi GPT dan MS-DOS/MBR serta panduan memilihnya.
---

# GPT vs MS-DOS/MBR

GPT (*GUID Partition Table*) dan MS-DOS/MBR (*Master Boot Record*) adalah skema tabel partisi. Keduanya menjelaskan letak partisi pada sebuah disk; keduanya bukan sistem berkas seperti EXT4 atau NTFS.

| Aspek | GPT | MS-DOS/MBR |
| :--- | :--- | :--- |
| Usia dan kompatibilitas | Standar modern; umumnya digunakan bersama UEFI | Skema lama; didukung luas oleh BIOS lama dan perangkat lama |
| Batas ukuran disk | Mendukung disk sangat besar; batas praktis bergantung pada sistem operasi dan perangkat | Umumnya sekitar 2 TiB dengan ukuran sektor logis 512 byte |
| Jumlah partisi | Biasanya hingga 128 partisi pada implementasi umum; batas pastinya bergantung pada sistem | Maksimal 4 partisi primer, atau 3 primer dan 1 partisi extended berisi partisi logis |
| Ketahanan metadata | Menyimpan salinan tabel dan header di awal serta akhir disk, dengan pemeriksaan CRC | Metadata utama berada di awal disk; tidak memiliki salinan tabel partisi |
| Cara boot umum | UEFI | BIOS legacy; beberapa sistem UEFI juga menyediakan mode kompatibilitas |

## Kapan memilihnya?

- Pilih **GPT** untuk komputer modern dengan UEFI, disk berkapasitas besar, atau kebutuhan lebih dari empat partisi primer.
- Pilih **MS-DOS/MBR** bila perangkat atau sistem operasi lama secara khusus membutuhkan kompatibilitas BIOS legacy.
- Periksa mode boot dan dukungan sistem operasi sebelum mengubah skema. Mengonversi tabel partisi dapat berisiko menghilangkan akses ke data; buat cadangan terlebih dahulu.

> GPT dan MBR tidak menentukan sistem berkas di dalam partisi. Setelah memilih skema partisi, pilih sistem berkas yang sesuai untuk setiap partisi.
