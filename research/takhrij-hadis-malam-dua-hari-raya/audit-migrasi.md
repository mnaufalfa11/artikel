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
## Audit tingkat bagian — putaran pertama (2026-12-27)

Audit berikut mengurai fungsi bagian berdasarkan isi dan heading dokumen, bukan memindahkan dokumen. Kode kategori tetap: **S** sumber primer/rujukan; **R** data rijal/sanad; **T** analisis atau inventaris takhrij; **A** analisis khusus pengujian al-Albani; **M** pengelolaan. Penandaan campuran berarti bagian tersebut harus dipecah secara konseptual ketika data dipindahkan. Audit kutipan dan verifikasi ulang setiap teks kitab tetap merupakan pekerjaan terpisah.

### Dokumen 01 — audit referensi

| Bagian | Kategori | Perlakuan |
|---|---|---|
| A. Sumber pokok hadis Ibn Majah | S + T | Data sumber primer dan identitas hadis dipakai sebagai titik awal Proyek A; cocokkan ulang redaksi/edisi saat migrasi. |
| Perbedaan edisi Ibn Majah | S + M | Simpan sebagai metadata bibliografis dan catatan edisi. |
| B. Penilaian al-Albani (no. 521, 5163, Da'if al-Targhib 666) | S + A | Teks dan rujukan al-Albani boleh dicatat sebagai objek kajian; evaluasi argumentasinya tetap Proyek B. |
| C. Sumber ulama pembanding (al-Mundhiri, al-Nawawi, Ibn Hajar, al-Dhahabi, al-Bayhaqi) | S + T + A | Kutipan asli dan metadata sumber dapat menjadi bahan bersama; konteks penggunaan dan evaluasi pendapat dalam Proyek B tetap A. |
| D. Sumber primer tambahan: al-Daraqutni dan al-Isfahani | S + R + T + A | Petakan setiap sanad dan matan ke inventaris Proyek A; kaitan hipotesis Baqiyyah–Umar tetap A. |
| E. Koreksi referensi dan aturan kutipan | M | Terapkan sebagai aturan dokumentasi, bukan data hadis. |
| F. Batas audit tersisa | M | Catatan kerja historis; perbarui sesuai status terbaru masing-masing proyek. |
| G. Jalur Ubadah dan rijal awal | S + R + T + A | Sumber al-Tabarani dan identitas perawi dapat dirujuk Proyek A; pertanyaan Umar sebagai perantara tetap A. |
| H. Tingkat tadlis Baqiyyah dan relasinya dengan Tsaur | S + R + A | Data tabaqat, guru, dan lafaz periwayatan bersama; penerapan pada hipotesis al-Albani khusus B. |
| I. Rijal Muhammad bin al-Mushaffa, Khalid, Abu Umamah, al-Marrar | R + T | Data rijal dipakai bersama dengan atribusi dan status verifikasi yang jelas. |
| J. Biografi al-Marrar dan bukti sama' Baqiyyah dari Tsaur | S + R + A | Identifikasi al-Marrar dan sumber sama' merupakan data; dampaknya pada hipotesis B tetap analisis B. |
| K. Definisi tingkatan keempat dalam Tabaqat al-Mudallisin | S + R + A | Kutipan dan definisi sumber dapat dipakai bersama; penerapan terhadap sanad Ibn Majah harus dianalisis mandiri pada tiap proyek. |

### Dokumen 02 — penelusuran sumber primer

| Bagian | Kategori | Perlakuan |
|---|---|---|
| Format pencatatan sumber dan verifikasi | M | Jadikan standar metadata kedua proyek. |
| Pembacaan langsung al-Daraqutni no. 2703 | S + R + T | Masukkan sebagai varian sanad tersendiri; jangan gabungkan otomatis dengan hadis Ibn Majah. |
| Sunan Ibn Majah no. 1782 | S + R + T | Sumber pokok Proyek A dan objek utama Proyek B; satu rekaman sumber dapat dirujuk silang. |
| Al-Bayhaqi: jalur Abu al-Darda dan Syu'ab al-Iman | S + R + T | Urai jalur dan matan, termasuk komentar tahqiq, untuk uji relevansi takhrij. |
| Al-Nasa'i dan Ibn 'Adi | S + R | Data kritik perawi dan kutipan rijal; perhatikan konteks entri. |
| Prioritas penelusuran dan log sumber | M + S | Prioritas adalah catatan pengelolaan; entri log sumber adalah data bersama. |
| Biografi al-Marrar | S + R | Data identifikasi/ta'dil untuk sanad Ibn Majah. |
| Bukti sama' Baqiyyah dari Tsaur pada riwayat lain | S + R + A | Data riwayat lain bersama; batas penerapannya pada hadis Ibn Majah dan hipotesis Umar dianalisis terpisah. |
| Definisi tingkat keempat Ibn Hajar | S + R + A | Sumber kaidah bersama; aplikasi analitis tetap dipisah. |
| Al-Tabarani, al-Mu'jam al-Awsat, jalur Ubadah | S + R + T | Inventaris sebagai jalur Ubadah yang berdiri sendiri; uji hubungan matan dan sanad. |
| Biografi Jarir dan Hāmid | S + R | Data rijal jalur Ubadah. |
| Audit Ahmad bin Yahya dan pencarian al-Mu'jam al-Kabir | S + R + M | Identifikasi dan hasil pencarian disimpan dengan batas korpus; status pencarian adalah catatan metodologis. |
| Pencarian rijal Ahmad bin Yahya | R + M | Data hasil pencarian negatif dengan daftar kitab yang diperiksa; jangan simpulkan majhul mutlak. |
| Jalur Makhul, Mu'adz, Umar; varian empat/lima malam | S + R + T | Pisahkan setiap sanad, sahabat, matan, dan status marfu'/mauquf. |
| Al-Isfahani no. 373 dan al-Albani no. 521/5163 | S + R + A | Sanad al-Isfahani masuk inventaris takhrij; evaluasi dugaan al-Albani tetap Proyek B. |
| Audit riwayat Baqiyyah dari Tsaur dan koreksi bukti sama' | S + R + A | Pertahankan koreksi terbaru; jangan memakai klaim lama dari Syu'ab 6/489 tanpa catatan supersesi. |
| Catatan J-01 Muhammad bin al-Mushaffa | R + T | Data rijal untuk sanad Ibn Majah; evaluasi pengaruh terhadap argumen B tetap terpisah. |

### Dokumen 03 — matriks sanad

| Bagian | Kategori | Perlakuan |
|---|---|---|
| Matriks utama dan J-06 al-Isfahani | R + T + A | Struktur sanad dapat menjadi data bersama; status sebagai penguat untuk argumen B tidak otomatis menjadi kesimpulan A. |
| Catatan koreksi dan pembacaan sumber | S + R + M | Pertahankan asal koreksi dan tanggalnya. |
| Bukti relasi Baqiyyah–Tsaur | R + A | Data guru dan bentuk periwayatan bersama; penerapan khusus terhadap hipotesis Umar tetap B. |
| Format pengembangan jalur dan peringatan | M | Standar dokumentasi; buat matriks A sendiri. |
| Pembaruan J-04, rijal Jarir, Hāmid, Ahmad bin Yahya | S + R + T | Data jalur Ubadah dan rijal dapat dirujuk A setelah verifikasi sumber. |
| Jalur Makhul/Mu'adz/Umar dan pemisahan riwayat empat/lima malam | S + R + T | Masukkan tiap varian sebagai entri berbeda; jangan jadikan syahid sebelum uji kesamaan hadis. |
| Pembaruan J-01, Muhammad al-Mushaffa, dan tiga jalur Umar | S + R + T + A | Data sanad bersama; analisis dugaan perantara tersembunyi khusus B. |
| Audit Abu Humayd, Ja'far, dan al-Isfahani no. 373 | S + R + T + A | Data identitas dan sanad dapat dirujuk; hipotesis al-Albani tidak boleh dipindahkan sebagai fakta. |

### Dokumen 04 — analisis musthalah

| Bagian | Kategori | Perlakuan |
|---|---|---|
| Tadlis dan 'an'anah Baqiyyah | S + R + A | Kutipan kaidah dan data rijal dapat menjadi data bersama; analisis penerapan terhadap sanad Ibn Majah ditulis mandiri. |
| Umar sebagai perawi yang digugurkan dan bukti baru | A + S + R | Inti Proyek B; kutipan sumber yang mendasari dapat ditautkan silang. |
| Kekuatan pembuktian, vonis maudhu', mutaba'at, syawahid, sikap ulama | A + T | Jangan dipindahkan sebagai kesimpulan Proyek A; A perlu membuat evaluasi keseluruhan hadis sendiri. |
| Bukti sama' Baqiyyah dari Tsaur dan batasnya | S + R + A | Data sumber bersama, aplikasi pada hipotesis B tetap khusus. |
| Definisi tingkat keempat Ibn Hajar | S + R + A | Kutipan kaidah bersama; analisis penerapan terpisah. |
| Jalur Ubadah, Jarir, Hāmid, dan Ahmad | S + R + A | Data jalur dan rijal dapat dirujuk A; analisis apakah jalur itu menguatkan hadis utama harus dibangun mandiri. |
| Pembaruan dugaan tadlis, varian Mu'adz, dan jalur empat/lima malam | A + S + R + T | Pisahkan argumen B dari inventaris jalur dan data sumber. |
| Koreksi klaim sama' dan jalur al-Tamhid/al-Bayhaqi | S + R + A | Koreksi sumber adalah data bersama; implikasi terhadap dugaan perantara tetap B. |

### Dokumen 05–16

| Dokumen/bagian | Kategori | Perlakuan |
|---|---|---|
| 05 Kesimpulan sementara: kesimpulan aman, pertanyaan terbuka, larangan kesimpulan final | A + M | Tetap sebagai kesimpulan kerja Proyek B; jangan salin ke Proyek A. |
| 06 §1 Ahmad bin Yahya; §2 Umar dan daftar perawi; §5 daftar guru Baqiyyah | R + S | Data rijal/sumber dapat dirujuk silang, dengan status negatif yang dibatasi. |
| 06 §3 dampak hipotesis; §4 status pekerjaan | A + M | Tetap di Proyek B. |
| 07 §1 varian Makhul/Mu'adz dan hadis empat malam | S + R + T | Data sumber dan inventaris jalur; uji terpisah apakah hadis sama atau hanya mirip tema. |
| 07 §2 perbedaan nama perawi empat/lima malam; §3 rijal | S + R | Simpan perbedaan identitas dan kritik untuk tiap perawi; jangan pindahkan jarh antarorang bernama mirip. |
| 07 §4 pembedaan dari hadis utama; §5 kesimpulan | T + A | Klasifikasi relevansi jalur harus diuji ulang dalam Proyek A; kesimpulan tentang hipotesis al-Albani tetap B. |
| 07 §6 checklist dan pembaruan varian lima malam | M + S + R | Checklist tetap B; data sumber/rijal dapat dirujuk silang. |
| 08 §1–3 bukti sama', riwayat Ibn Musaffa, riwayat lain | S + R + A | Sumber riwayat dan data periwayatan bersama; aplikasi khusus pada hipotesis B. |
| 08 §4–5 hipotesis dan kesimpulan kerja | A | Tetap di Proyek B. |
| 08 koreksi Syu'ab 6/489 dan bukti al-Tamhid/al-Bayhaqi | S + R + A | Catat koreksi sebagai supersesi; gunakan data yang benar dengan batasnya. |
| 09 identitas dan penilaian Muhammad bin al-Mushaffa | S + R | Data rijal bersama untuk sanad Ibn Majah. |
| 09 batas penerapan dan kesimpulan kerja | A + T | Analisis dampak terhadap hadis harus dibangun mandiri di Proyek A. |
| 10 kritik Abu Hatim, koreksi Syu'ab, dan bukti lain | S + R + A | Data kritik dan sumber bersama; pertanyaan mengapa relevan pada hipotesis B tetap A. |
| 10 implikasi, kesimpulan, pekerjaan lanjutan | A + M | Tetap pada proyek B; jangan menyalin kesimpulan. |
| 11 jalur Ibn Majah, jalur Umar, jalur Makhul/Mu'adz, jalur Ubadah | S + R + T | Inventaris sumber dan jalur bersama; masing-masing sanad harus berdiri sendiri. |
| 11 dugaan al-Albani, bukti hubungan Baqiyyah–Umar, penilaian analitis | A | Inti pertanyaan Proyek B. |
| 11 sumber awal al-Syajari dan pemeriksaan frasa | S + R + A | Sumber jalur Umar menjadi data bersama; hasil pencarian Baqiyyah–Umar tetap konteks B. |
| 12 §1 bukti Baqiyyah dari Tsaur; §2 Umar; §3 Abu Humayd | S + R + A | Pisahkan bukti sumber/rijal dari inferensi identitas dan hipotesis. |
| 12 seluruh pembaruan identitas Ja'far dan Abu Humayd | S + R + A | Data sanad/identitas dapat dirujuk; identitas Abu Humayd no. 1617 tetap belum terverifikasi. |
| 12 kesimpulan dan tugas lanjutan | A + M | Tetap pada Proyek B. |
| 13 seluruh bagian audit dokumentasi, status, ketidaksinkronan, koreksi, dan pekerjaan | M | Dokumen pengelolaan Proyek B; bukan bukti hadis dan bukan checklist Proyek A. |
| 14 §2 daftar guru Baqiyyah; §3 murid Umar; §4 kritik Umar; §5 kutipan al-Nasa'i | S + R | Data rijal dan kutipan sumber dapat dirujuk silang; jaga atribusi dan batas kelengkapan daftar. |
| 14 §1 pertanyaan, §6 implikasi hipotesis, §7 status, §9 pencarian eksplisit | A + M | Pertanyaan dan inferensi khusus B; catatan pencarian dapat dirujuk sebagai histori pencarian, bukan bukti ketiadaan mutlak. |
| 15 §1 teks sanad al-Syajari; §2 identifikasi Ja'far; §3 kandidat Abu Humayd; §4 homonim | S + R | Data sumber dan identitas perawi; jangan menganggap kandidat sebagai identitas pasti. |
| 15 §5 kesimpulan, §6 checklist, §7–9 pembaruan | R + A + M | Status identitas Abu Humayd tetap terbuka; catatan tugas dan implikasi hipotesis B tetap B. |
| 16 §1 teks al-Isfahani no. 373 | S + R + T | Sumber primer dan sanad dapat dimasukkan ke inventaris Proyek A. |
| 16 §2 identitas dan kritik al-Mundhir | S + R | Data rijal bersama; pertahankan redaksi dan atribusi tiap kritikus. |
| 16 §3 Ahmad bin Uthman dan Ahmad bin Musa | S + R | Data identifikasi; perawi pertama belum terverifikasi, identitas perawi kedua perlu mengikuti pembuktian dokumen. |
| 16 §4 posisi Umar; §5 dampak terhadap jalur/hadis | R + T + A | Data sanad bersama; kesimpulan penguatan harus diuji mandiri pada Proyek A. |
| 16 §6 checklist | M | Status tugas Proyek B. |

### Hasil putaran pertama dan batasnya

1. Dokumen 01–16 kini memiliki peta fungsi per bagian. Bagian campuran telah ditandai agar tidak dipindahkan sebagai satu kesatuan.
2. Data sumber primer dan rijal yang berpotensi dipakai bersama sudah dapat dikenali, tetapi belum semuanya diekstrak ke repositori Proyek A.
3. Analisis khusus al-Albani, checklist, dan kesimpulan sementara tetap berada di Proyek B.
4. Catatan perkembangan masih perlu diaudit per tanggal/entri; tidak boleh dipindahkan secara utuh.
5. Klasifikasi ini adalah **audit struktur dan fungsi bagian putaran pertama**, bukan sertifikasi bahwa semua kutipan Arab sudah benar. Verifikasi ulang kutipan tetap dilakukan saat setiap data dimigrasikan.

## Status pekerjaan migrasi

- [x] Peta kategori untuk README dan dokumen 00–16.
- [x] Pemetaan fungsi bagian utama dokumen 01–16.
- [ ] Audit entri catatan-perkembangan.md per tanggal dan temuan.
- [ ] Cocokkan setiap kutipan yang akan dimigrasikan dengan sumber primer MCP Shamela.
- [ ] Ekstrak data sumber dan rijal ke dokumen bersama/Proyek A dengan asal-usul file dan heading.
- [ ] Buat inventaris jalur mandiri Proyek A dan matriks sanad mandiri.
- [ ] Audit ulang semua tautan dan metadata edisi saat migrasi.

**Tugas aktif berikutnya:** audit catatan-perkembangan.md secara kronologis, tandai entri yang mengulang, mengoreksi, atau menggantikan temuan terdahulu, lalu susun daftar migrasi data sumber/rijal prioritas. Jangan melakukan pemindahan massal sebelum tahap ini selesai.
