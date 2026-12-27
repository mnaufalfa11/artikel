# Audit Migrasi dan Pemisahan Arsip

**Tanggal:** 2026-12-27  
**Status:** klasifikasi awal berdasarkan judul, struktur, dan pembacaan bagian dokumen. Belum merupakan migrasi isi atau verifikasi ulang seluruh kutipan kitab.

## Prinsip
Arsip lama di ../hadis-malam-dua-hari-raya/ dipertahankan. Tidak ada file lama yang dihapus atau dipindahkan. Materi akan diurai per bagian, bukan dipindahkan secara membabi buta berdasarkan nama file.

Kategori:
- **S** — data sumber primer/rujukan yang dapat menjadi bukti bersama.
- **R** — data rijal dan sanad yang dapat menjadi data bersama.
- **T** — analisis atau inventaris takhrij yang perlu dibangun/dipindahkan ke proyek ini.
- **A** — analisis khusus pengujian penilaian al-Albani.
- **M** — pengelolaan, checklist, dan handoff.

## Pemetaan awal dokumen

| Arsip lama | Klasifikasi awal | Perlakuan |
|---|---|---|
| README.md | M/A | Tetap menjadi README proyek pengujian al-Albani; tidak dijadikan README takhrij. |
| 00-status-penelitian.md | M/A | Checklist proyek B. Jangan salin status tahapnya ke proyek takhrij. |
| 01-audit-referensi.md | S + A | Pecah per bagian: sumber Ibn Majah dan sumber hadis umum dapat menjadi S; bagian yang mengaudit argumen al-Albani tetap A. |
| 02-penelusuran-sumber-primer.md | S + R + T + A | Sumber primer dan data jalur dipilah; analisis dugaan perantara Umar tetap A. |
| 03-matriks-sanad.md | R + T + A | Data sanad/rijal dapat menjadi R; interpretasi hipotesis Baqiyyah–Umar tetap A. Bangun matriks mandiri untuk proyek takhrij. |
| 04-analisis-musthalah.md | A | Dokumen inti proyek B. Jangan salin sebagai analisis derajat umum. |
| 05-kesimpulan-sementara.md | A/M | Kesimpulan kerja proyek B; tidak dipindahkan sebagai kesimpulan takhrij. |
| 06-audit-ahmad-bin-yahya-dan-relasi-baqiyyah-umar.md | R + A | Data rijal dapat dirujuk jika jalur terkait masuk inventaris takhrij; evaluasi hipotesis Baqiyyah–Umar tetap A. |
| 07-audit-riwayat-muadh-dan-hadis-empat-malam.md | S + R + T | Audit jalur Mu'adz dapat relevan bagi takhrij, tetapi harus diuji apakah merupakan hadis yang sama, syahid, atau riwayat berbeda. |
| 08-audit-riwayat-baqiyyah-dari-tsaur.md | S + R + A | Bukti bentuk periwayatan Baqiyyah dapat menjadi data rijal/metode; penerapannya pada hipotesis al-Albani tetap A. |
| 09-audit-muhammad-bin-al-mushaffa.md | R + A | Data perawi sanad Ibn Majah dapat dirujuk; implikasi terhadap argumen al-Albani tetap A. |
| 10-audit-klaim-sama-baqiyyah-dari-tsaur.md | S + R + A | Koreksi bukti sama' dan sumber riwayat dipertahankan sebagai data; implikasi khusus terhadap dugaan perantara tetap A. |
| 11-perbandingan-jalur-umar-dan-dugaan-tadlis.md | S + T + A | Jalur-jalur Umar adalah data takhrij; analisis apakah Umar digugurkan Baqiyyah tetap A. |
| 12-audit-umar-baqiyyah-dan-abu-humayd.md | R + A | Data identitas perawi dan sanad dapat dirujuk; pengujian dugaan Baqiyyah–Umar tetap A. |
| 13-audit-kelengkapan-dokumentasi.md | M | Audit pengelolaan arsip proyek B; jangan jadikan status proyek takhrij. |
| 14-audit-hubungan-baqiyyah-dan-umar-dalam-kitab-rijal.md | R + A | Data daftar guru/murid dan jarh dapat dirujuk; pertanyaan hubungan khusus tetap A. |
| 15-audit-identitas-abu-humayd-pada-jalur-al-syajari-1617.md | R + A | Data identifikasi perawi jalur Umar dapat menjadi data sanad; relevansinya bagi takhrij perlu dicatat tanpa inferensi proyek B. |
| 16-audit-jalur-al-isfahani-no-373.md | S + R + T + A | Sumber dan audit rijal jalur al-Isfahani dapat menjadi data jalur takhrij; penilaian khusus sebagai penguat argumen al-Albani tetap A. |
| konteks-chat-baru.md | M/A | Handoff lama proyek B; jangan dipakai untuk memulai proyek takhrij. |
| panduan-perintah-chat.md | M/A | Instruksi tujuh tahap lama berorientasi proyek B; perlu ditandai khusus proyek B dan tidak dipakai di proyek takhrij. |
| catatan-perkembangan.md | M + S + R + T + A | Kronologi campuran. Urai entri per tanggal/heading dan pertahankan asal setiap temuan. |

## Urutan penguraian

1. Mulai dari inventaris sanad dan sumber primer yang tercatat pada dokumen 01–03.
2. Periksa apakah setiap jalur benar-benar memuat hadis yang sama atau hanya riwayat bertema serupa.
3. Urai jalur Mu'adz, Ubadah, Abu al-Darda, Umar, dan jalur lain sebagai entri mandiri.
4. Pindahkan data sumber dan rijal yang telah diverifikasi dengan catatan asal dokumen dan heading.
5. Tulis ulang analisis takhrij secara mandiri; jangan menyalin kesimpulan analitis proyek B.
6. Setelah proyek A memiliki matriks dan checklist yang mandiri, sinkronkan HANDOFF kedua proyek.

## Peringatan
Pemetaan ini bersifat awal. Sebuah file dapat memuat beberapa kategori sekaligus. Klasifikasi final harus dilakukan pada tingkat bagian dan kutipan, serta disertai pemeriksaan isi. Kesamaan hadis atau perawi tidak otomatis membuat dua pertanyaan penelitian identik.
