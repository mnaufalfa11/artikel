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

**Tugas aktif berikutnya:** baca ulang sumber primer hadis empat malam dari Mu'adz dan sumber riwayat sama' Baqiyyah dari Tsaur; verifikasi setiap teks dan metadata sebelum memasukkannya ke register. Setelah itu, bangun matriks sanad mandiri.
## Audit kronologi catatan-perkembangan.md (2026-12-27)

File kronologi memuat 569 baris dengan entri bertanggal yang saling menumpuk. Karena seluruh entri bertanggal sama, urutan dan koreksi internal lebih penting daripada tanggal saja. Berikut pemetaan fungsi dan supersesi yang harus dipertahankan saat migrasi.

| Urutan/entri | Kategori | Perlakuan dan status |
|---|---|---|
| Penyelesaian Tahap 1 dan audit sumber awal | S + R + T + A + M | Metadata dan pembacaan sumber awal menjadi data bersama. Bagian penilaian al-Albani adalah objek Proyek B. Klaim status Tahap 1 hanya berlaku pada checklist B. |
| Penemuan jalur Ubadah dan rijal awal | S + R + T + A | Jalur al-Awsat no. 159 merupakan jalur tersendiri melalui Ubadah; atribusi ke al-Kabir belum terverifikasi. Jangan gabungkan dengan jalur Abu Umamah. |
| Klasifikasi tadlis Baqiyyah dan relasi Tsaur | S + R + A | Kutipan tabaqat, daftar guru, dan kritik periwayatan dapat dirujuk bersama. Penerapan hipotesis Umar tetap Proyek B. |
| Rijal Muhammad al-Mushaffa, Khalid, Abu Umamah, al-Marrar | S + R + T | Data rijal untuk sanad Ibn Majah dapat digunakan Proyek A; catatan awal al-Marrar yang belum teridentifikasi telah disupersesi oleh entri identifikasi berikutnya. |
| Identifikasi al-Marrar dan bukti sama' Baqiyyah dari Tsaur | S + R + A | Identifikasi al-Marrar sebagai perawi yang dinilai tsiqah memperbarui catatan lama. Klaim awal bahwa Syu'ab al-Iman 6/489 membuktikan sama' harus dibaca bersama koreksi berikutnya. |
| Definisi tingkat keempat Ibn Hajar | S + R + A | Kutipan definisi tingkat keempat adalah sumber kaidah bersama. Penerapannya menegaskan bahwa sama' harus eksplisit pada riwayat yang sedang dinilai; riwayat lain tidak otomatis menyelesaikan 'an'anah Ibn Majah. |
| Audit ulang jalur Ubadah dan koreksi Hāmid | S + R + T | Teks al-Awsat menulis Hāmid (حامد), bukan Hamid/Humayd yang keliru. Data perawi dapat digunakan bersama. |
| Biografi Jarir dan ta'dil Hāmid | S + R | Jarir dinilai tsiqah dan dinukil «لم يكن يدلس»; Hāmid dinilai «صدوق» oleh Abu Hatim. Ini melengkapi data rijal J-04, bukan menghilangkan kritik Umar. |
| Ahmad bin Yahya dan pencarian al-Mu'jam al-Kabir | S + R + M | Identitas nasab diketahui, ta'dil khusus belum ditemukan; hasil nihil terbatas pada korpus dan redaksi. Jalur Ubadah di al-Awsat terverifikasi, atribusi ke al-Kabir belum. |
| Tambahan pencarian rijal Ahmad | R + M | Hasil pencarian negatif pada kitab-kitab yang disebut harus dipertahankan dengan batasnya; jangan menyebut perawi majhul mutlak. |
| Jalur Makhul/Mu'adz dan dugaan Umar sebagai guru Baqiyyah | S + R + T + A | Pisahkan jalur al-Daraqutni (Umar–Jarir–Tsaur–Makhul) dari sanad Ibn Majah dan jalur Umar–Tsaur–Khalid–Abu Umamah. Rumusan al-Albani tetap kemungkinan, bukan bukti. |
| Audit Ahmad bin Yahya dan daftar perawi Umar | S + R + A | Data daftar guru/murid adalah indikasi negatif terbatas; kesimpulan hipotesis tetap khusus B. |
| Audit riwayat Mu'adz dan hadis empat malam | S + R + T | Dua varian Mu'adz harus terpisah: varian Makhul yang menurut al-Daraqutni mahfuz mauquf, dan hadis empat malam melalui 'Abd al-Rahim bin Zayd. Varian lima malam dengan 'Abd al-Rahman tidak boleh dicampur. |
| Audit riwayat Baqiyyah dari Tsaur | S + R + A | Temuan awal Syu'ab 6/489 **dikoreksi**: jangan gunakan sebagai bukti sama' yang mapan setelah kritik Abu Hatim. Bukti pada al-Tamhid 6/552 dan al-Sunan al-Kubra 19/469 adalah riwayat lain, dengan catatan al-Bayhaqi tentang idtirab. |
| Audit rijal Muhammad bin al-Mushaffa | S + R + A | Data jarh wa ta'dil dapat dirujuk bersama; implikasi terhadap sanad dan argumen al-Albani tetap dianalisis mandiri. |
| Perbandingan jalur Umar dan sumber awal al-Syajari | S + R + T + A | Al-Syajari no. 1617 adalah jalur Umar dari Tsaur menuju Abu Umamah. Ini memperluas inventaris jalur, tetapi tidak membuktikan Baqiyyah menerima darinya. |
| Audit tambahan Umar, Baqiyyah, Abu Humayd | S + R + A | Catatan al-Dhahabi tentang kelemahan dan banyaknya munkar pada Umar harus dipertahankan bersama kalimat bahwa ia tidak dianggap sengaja berdusta. Pencarian pada kitab al-Amali yang berbeda tidak menyelesaikan identitas Abu Humayd. |
| Rekap jejak penelusuran dan audit kelengkapan | M + S + R + A | Ringkasan histori dan batas pencarian; bukan sumber primer baru. Koreksi dokumen 13 harus menjadi rujukan pengelolaan, bukan checklist Proyek A. |
| Pembacaan ulang sanad al-Syajari dan kandidat Ja'far | S + R + A | Kandidat Ja'far al-Sarraj yang lebih awal kemudian dikoreksi oleh identifikasi kontekstual yang lebih kuat sebagai Ja'far bin Ahmad bin Faris. Jangan mempertahankan kandidat awal sebagai identitas terpilih. |
| Identifikasi kontekstual Ja'far dan kunyah Abu Humayd | S + R | Ja'far kuat teridentifikasi secara kontekstual; Abu Humayd tetap mubham. |
| Kandidat Abu Humayd al-Himsi dan paralel no. 294 | S + R + A | Identitas Abu Humayd al-Himsi pada jalur no. 294 dapat dipastikan melalui sumber paralel; identitas itu **tidak** boleh dipindahkan ke no. 1617 tanpa penghubung. |
| Identifikasi Abu Humayd no. 294 dan batas no. 1617 | S + R + A | Menegaskan bahwa Abu Humayd al-'Awhi/al-Himsi pada no. 294 adalah Ahmad al-Mughira; no. 1617 tetap belum teridentifikasi. Daftar guru yang tidak menyebut Umar hanya indikasi negatif. |
| Penelusuran lanjutan jaringan Ja'far | S + R + M | Bukti jaringan Ja'far tidak membuktikan hubungan Ja'far–Ahmad al-Mughira atau Abu Humayd–Umar. Catat hasil pencarian negatif terbatas. |
| Audit silang rijal Baqiyyah dan Umar | S + R + A | Daftar guru Baqiyyah dan murid Umar tidak menyebut satu sama lain pada bagian yang diperiksa. Ini indikasi negatif, bukan penafian mutlak. |
| Pemeriksaan hasil pencarian Baqiyyah dari perawi bernama Umar | S + R + A | Bedakan Umar bin Musa, Umar al-Dimashqi, Umar bin Ja'tham, dan Umar bin Harun. Kecocokan nama bukan bukti guru-murid. |
| Pemeriksaan frasa eksplisit Baqiyyah → Umar | M + A | Hasil nihil terbatas pada korpus dan redaksi pencarian; jangan dipakai sebagai bukti mutlak. Jalur al-Syajari no. 1636 berbeda dari no. 1617 dan tidak menghubungkan Baqiyyah. |
| Penelusuran paralel Ja'far dan Abu Humayd | S + R + M | Ahmad bin Abi Humayd al-Aydhaji bukan otomatis «أبو حميد» pada no. 1617. Hasil ini tidak menyelesaikan identitas Abu Humayd. |
| Pemeriksaan sumber Asbahani awal | S + R | *Tarikh Asbahan* menguatkan Ja'far sebagai guru Abdullah bin Muhammad bin Ja'far; tidak menyebut Abu Humayd sebagai guru Ja'far. |
| Audit lanjutan kandidat Abu Humayd al-Himsi | S + R + A | Menguatkan bahwa Abu Humayd al-Himsi adalah perawi nyata, tetapi tidak mengidentifikasikannya sebagai Abu Humayd no. 1617. |
| Audit rijal al-Isfahani no. 373 | S + R + T + A | Jalur no. 373 dan audit rijalnya dapat masuk inventaris Proyek A. Identifikasi al-Mundhir sebagai al-Qabusi memiliki dasar tarjih Ibn Hajar; varian nama Ahmad bin Muhammad Uthman belum tuntas. Kesimpulan jalur sangat lemah tidak otomatis menjadi kesimpulan derajat hadis keseluruhan. |

### Koreksi dan supersesi kronologis yang wajib dijaga

1. **Al-Marrar:** catatan awal yang menyatakan identifikasi/status belum tuntas disupersesi oleh pembacaan *Siyar A'lam al-Nubala'* 10/30 yang mengidentifikasi al-Marrar dalam sanad Ibn Majah dan menukil ta'dil.
2. **Sama' Baqiyyah dari Tsaur:** klaim awal berdasarkan *Syu'ab al-Iman* 6/489 tidak boleh dipakai sebagai bukti mapan setelah kritik Abu Hatim dalam *al-'Ilal* Ibn Abi Hatim no. 1151. Bukti pada *al-Tamhid* 6/552 dan *al-Sunan al-Kubra* 19/469 tetap merupakan riwayat lain dan tidak menghapus 'an'anah pada Ibn Majah.
3. **Hāmid bin Yahya:** ejaan yang benar pada sanad al-Tabarani adalah حامد بن يحيى البلخي. Ta'dil Abu Hatim «صدوق» ditemukan kemudian; catatan sebelum penemuan itu bersifat historis.
4. **Ahmad bin Yahya:** nasabnya teridentifikasi, tetapi ta'dil khusus belum ditemukan pada sumber yang disebut. Jangan mengubah hasil ini menjadi vonis majhul mutlak.
5. **Mu'adz:** jalur Makhul yang diangkat kepada Mu'adz berbeda dari hadis empat malam melalui 'Abd al-Rahim bin Zayd; varian lima malam memakai 'Abd al-Rahman bin Zayd. Jangan mencampur dua nama putra Zayd.
6. **Abu Humayd:** identitas Abu Humayd pada al-Syajari no. 294 sebagai Ahmad al-Mughira tidak membuktikan Abu Humayd pada no. 1617 orang yang sama. Identitas no. 1617 tetap belum terverifikasi.
7. **Ja'far:** kandidat Ja'far al-Sarraj adalah dugaan awal yang telah digantikan oleh identifikasi kontekstual lebih kuat sebagai Ja'far bin Ahmad bin Faris.
8. **Umar dan Baqiyyah:** jalur Umar dari Tsaur terbukti pada sejumlah sumber, tetapi belum ditemukan bukti eksplisit Baqiyyah menerima hadis malam Id dari Umar. Daftar guru/murid dan hasil pencarian negatif tetap terbatas.

### Hasil audit kronologi

- Catatan perkembangan merupakan **log historis campuran**, bukan dokumen kesimpulan otoritatif tunggal.
- Dokumen tematik terbaru (khususnya 10, 14, 15, dan 16) serta koreksi pada 00–04 harus dibaca sebagai pembaruan atas ringkasan lama.
- Entri kronologi yang mengulang temuan dapat dipertahankan sebagai jejak penelitian, tetapi jangan diduplikasi ke Proyek A sebagai fakta baru.
- Untuk migrasi, ambil data sumber/rijal dari dokumen tematik yang paling lengkap dan mutakhir, lalu tautkan entri kronologi sebagai asal-usul bila diperlukan.
- Analisis hipotesis Baqiyyah–Umar, checklist, dan kesimpulan tetap berada di Proyek B.

**Status audit kronologi:** pemetaan fungsi dan supersesi utama selesai pada tingkat entri. Verifikasi ulang kutipan sumber saat ekstraksi masih terbuka.

### Status migrasi setelah audit kronologi

- [x] Audit tingkat bagian dokumen 01–16.
- [x] Audit entri kronologis catatan-perkembangan.md dan tandai koreksi/supersesi utama.
- [x] Buat daftar awal data sumber primer yang siap dimigrasikan ke Proyek A (`01-inventaris-jalur.md`); jalur Abu al-Darda masih menunggu pembacaan ulang.
- [ ] Buat daftar data rijal bersama yang siap dirujuk silang.
- [ ] Verifikasi ulang teks Arab dan metadata sumber untuk setiap data yang benar-benar dimigrasikan.
- [x] Susun inventaris awal jalur Proyek A secara mandiri (`01-inventaris-jalur.md`); inventarisasi seluruh jalur masih terbuka.

### Pembaruan migrasi setelah pembacaan sumber Abu al-Darda

- [x] Buat register sumber primer awal (`02-sumber-primer.md`) dengan metadata dan status pembacaan.
- [x] Verifikasi langsung jalur Abu al-Darda pada al-Bayhaqi, *al-Sunan al-Kubra*, edisi al-'Ilmiyyah 3/445 no. 6293.
- [ ] Rekonsiliasi rujukan lama al-Bayhaqi 6/627 no. 6365 dan *Syu'ab al-Iman* 5/287 no. 3438 dengan edisi yang baru dibaca.
- [ ] Baca ulang langsung sumber hadis empat malam dari Mu'adz.
- [ ] Baca ulang langsung sumber riwayat sama' Baqiyyah dari Tsaur dan dokumentasikan kritik yang menyertainya.
- [ ] Lengkapi daftar data rijal bersama yang siap dirujuk silang.

**Tugas aktif:** lanjutkan pembacaan primer untuk varian empat malam dari Mu'adz, kemudian sumber pembanding sama' Baqiyyah dari Tsaur. Data dari Proyek B hanya dipindahkan setelah sumber, kutipan, dan batas inferensinya diperiksa.

## Pembaruan migrasi dan verifikasi sesi 2026-12-27

### Dokumen Proyek A yang sekarang tersedia

- [01-inventaris-jalur.md](01-inventaris-jalur.md) — inventaris awal jalur inti dan riwayat yang terkait.
- [02-sumber-primer.md](02-sumber-primer.md) — register sumber primer dengan metadata dan status baca langsung.
- [03-matriks-sanad.md](03-matriks-sanad.md) — matriks awal sanad, variasi, titik rijal, serta hubungan yang masih perlu diuji.
- [00-status-penelitian.md](00-status-penelitian.md) — checklist khusus Proyek A.

### Perkembangan yang telah diverifikasi langsung

1. Sumber Ibn Majah no. 1782, al-Isfahani no. 373–374, al-Tabarani al-Awsat no. 159, al-Syajari no. 1617, al-Daraqutni no. 2703, dan al-Bayhaqi no. 6293 telah dibaca langsung dan dicatat.
2. Riwayat empat malam dari Mu'adz dibaca langsung pada Ibn al-Jawzi no. 934 (2/77–78), Ibn 'Asakir (43/93), dan Ibn Qudamah no. 15. Ketiganya memuat inti sanad yang sama setelah Suwayd bin Sa'id.
3. Rijal 'Abd al-Rahim bin Zayd dan Zayd al-'Ammi diperiksa pada Ibn Abi Hatim, al-Mizzi, al-Nasa'i, Ibn Hajar, dan al-Dhahabi. 'Abd al-Rahim dan 'Abd al-Rahman bin Zayd harus diperlakukan sebagai dua nama perawi yang berbeda.
4. Klaim sama' pada *Syu'ab al-Iman* 6/489 diperiksa silang dengan *al-'Ilal* Ibn Abi Hatim no. 1151. Abu Hatim menilai Abu Taqi tidak akurat meriwayatkan dari Baqiyyah; penjelasan rinci tentang 'an'anah Baqiyyah berada dalam catatan editor, bukan teks Abu Hatim.
5. *Al-Tamhid* 6/552 dan *al-Sunan al-Kubra* al-Bayhaqi edisi al-'Ilmiyyah 9/550 memuat lafaz sama' Baqiyyah dari Tsaur pada hadis lain tentang daging kuda. Namun sumber-sumber tersebut juga memuat kritik kelemahan atau idtirab sanad. Data ini tidak menghapus 'an'anah pada Ibn Majah.
6. *Al-Kamil* Ibn 'Adi 5/517 memuat contoh tambahan yang masih bermasalah karena terkait Jahdar yang dituduh mencuri hadis; belum dipakai sebagai bukti sama' yang mapan.

### Status migrasi dan audit

- [x] Audit tingkat bagian dokumen lama 01–16.
- [x] Audit kronologi catatan-perkembangan.md dan identifikasi koreksi/supersesi utama.
- [x] Inventaris awal jalur Proyek A.
- [x] Register awal sumber primer Proyek A.
- [x] Matriks awal sanad Proyek A.
- [x] Verifikasi langsung sumber utama empat malam dari Mu'adz.
- [x] Audit awal bukti sama' Baqiyyah dari Tsaur dan pembetulan klaim yang tidak terjaga.
- [ ] Memigrasikan profil rijal bersama secara terstruktur, lengkap dengan sumber dan kutipan yang diverifikasi.
- [ ] Menuntaskan semua jalur primer yang mungkin memuat hadis utama.
- [ ] Menuntaskan audit kesinambungan dan rijal A-01 sampai A-04.
- [ ] Menguji independensi jalur dan syarat penguatan.
- [ ] Menyusun kesimpulan takhrij.

**Tugas aktif:** lanjutkan audit rijal pada jalur inti A-01 sampai A-04. Prioritaskan perawi yang identitas atau penilaian rijalnya belum tuntas. Setelah data rijal dan sambungan sanad lengkap, perbarui matriks sebelum menilai kekuatan jalur.
