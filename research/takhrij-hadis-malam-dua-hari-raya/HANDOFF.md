# HANDOFF — Takhrij Hadis Menghidupkan Dua Malam Hari Raya

**Status:** audit arsip tingkat bagian selesai; inventaris jalur, register sumber primer, dan matriks awal tersedia; verifikasi rijal dan seluruh jalur masih berjalan.  
**Tanggal:** 2026-12-27

## Tujuan proyek
Melakukan takhrij menyeluruh dan menilai derajat hadis berdasarkan inventarisasi seluruh jalur, variasi matan, sumber primer, rijal, kesinambungan sanad, dan kemungkinan penguatan.

## Batas penting
Jangan menyamakan proyek ini dengan proyek pengujian penilaian al-Albani. Pertanyaan apakah Baqiyyah menerima hadis dari Umar bin Harun lalu menggugurkan namanya adalah fokus khusus proyek kedua. Data sanad yang sama boleh menjadi bukti sumber, tetapi kesimpulan kedua proyek tetap terpisah.

## Titik awal
Arsip lama berada di ../hadis-malam-dua-hari-raya/. Audit tingkat bagian dan kronologinya telah dicatat dalam audit-migrasi.md. Data sumber/rijal hanya dipindahkan setelah dibaca langsung atau diverifikasi ulang; arsip lama tetap dipertahankan.

## Tugas aktif terkini
1. Lanjutkan pencarian biografi Ahmad bin Muhammad Uthman al-Sayd al-Kufi pada A-02. Varian *al-Tawalat* no.179 masih mungkin orang yang sama, tetapi belum terkonfirmasi. Nisbah al-Saydalani dipakai banyak orang; jangan gabungkan tokoh senama.
2. Lanjutkan audit rijal A-02: Ahmad bin Musa al-Asadi sangat kuat teridentifikasi sebagai Ahmad bin Musa bin Ishaq al-Himār al-Asadi al-Kufi, tetapi belum ditemukan jarh/ta'dil eksplisit atas dirinya. al-Mundhir sangat mungkin al-Qabusi menurut tarjih Ibn Hajar «فيما أرى»; pertahankan perbedaan nukilan al-Daraqutni «ليس بالقوي», «مجهول», dan «متروك/متروك الحديث».
3. Telusuri apakah ada sumber rijal/riwayat lain yang menyebut Ahmad al-Himār meriwayatkan dari Umar bin Harun. Teks sanad al-Isfahani sendiri sudah menyebut «حدثنا عمر بن هارون»; pencarian tambahan untuk menguji jaringan periwayatan.
4. Lanjutkan pencarian penghubung untuk Abu Humayd no.1617: periksa apakah Ja'far bin Ahmad bin Faris pernah meriwayatkan dari Ahmad bin Muhammad bin al-Mughira al-Himsi, atau apakah ada sumber yang menegaskan Abu Humayd pada sanad no.1617 adalah tokoh tersebut. Jangan gunakan kesamaan kunyah sebagai bukti identitas.
5. Perluas pencarian sumber primer untuk jalur inti A-01 sampai A-04 yang belum terinventarisasi. Jangan mengulang B-05, B-06, dan B-02 kecuali untuk membandingkan varian yang memang baru.
6. Lengkapi audit rijal dan kesinambungan sanad yang tersisa, termasuk lafaz periwayatan, liqa'/sama', tadlis, serta perawi mubham.
7. Setelah identitas dan sumber primer memadai, perbarui matriks untuk menguji kesamaan matan, independensi jalur, serta status marfu'/mauquf/maqtu'.
8. Baru setelah itu susun analisis mutaba'ah/syawahid dan penilaian jalur. Jangan mengimpor kesimpulan khusus Proyek B.

## Hal yang jangan dilakukan
- Jangan menyatakan seluruh penelitian takhrij telah selesai.
- Jangan memutuskan derajat akhir hadis sebelum inventaris jalur selesai.
- Jangan menganggap semua riwayat tentang malam Id sebagai satu hadis atau jalur penguat.
- Jangan menghapus, memindahkan, atau menimpa dokumen arsip lama selama migrasi.
- Jangan menganggap dugaan al-Albani sebagai fakta sanad.

## Prosedur penutupan sesi
Catat sumber yang dibaca, hasil, koreksi, batas kesimpulan, file yang diubah, commit, dan tugas berikutnya. Fetch ulang semua file yang diubah. Perbarui HANDOFF terakhir.

## Hubungan antarproyek

Lihat [dokumen hubungan dua proyek](../HUBUNGAN-PROYEK-HADIS.md) untuk aturan penggunaan data bersama, rujukan silang, pencatatan dampak, dan pemisahan kesimpulan. Proyek ini tetap bertanggung jawab atas analisis dan status penelitiannya sendiri.

## Pembaruan pekerjaan 2026-12-27

- Audit tingkat bagian dokumen arsip 01–16 dan audit kronologi `catatan-perkembangan.md` telah dipetakan dalam [audit-migrasi.md](audit-migrasi.md).
- [01-inventaris-jalur.md](01-inventaris-jalur.md) memisahkan jalur inti Abu Umamah, Ubadah, dan riwayat terkait yang berbeda.
- [02-sumber-primer.md](02-sumber-primer.md) diperluas dengan pembacaan langsung tiga sumber hadis empat malam dan sumber kritik atas klaim sama' Baqiyyah.
- [03-matriks-sanad.md](03-matriks-sanad.md) dibuat sebagai pemetaan awal sanad dan titik rijal.
- Ibn al-Jawzi no. 934, Ibn 'Asakir 43/93, dan Ibn Qudamah no. 15 memuat inti sanad empat malam yang sama setelah Suwayd bin Sa'id.
- Klaim sama' pada *Syu'ab al-Iman* 6/489 dikoreksi berdasarkan *al-'Ilal* Ibn Abi Hatim no. 1151. Penjelasan bahwa Baqiyyah meriwayatkan dengan 'an'anah terdapat pada catatan editor, bukan teks Abu Hatim.
- *Al-Tamhid* 6/552 dan *al-Sunan al-Kubra* 9/550 memuat lafaz sama' pada riwayat lain tentang daging kuda, tetapi disertai penilaian kelemahan/idtirab sanad. Ini tidak menghapus 'an'anah pada Ibn Majah.
- Data rijal awal 'Abd al-Rahim bin Zayd dan Zayd al-'Ammi telah dikumpulkan dari beberapa sumber; audit seluruh perawi A-01–A-04 masih belum selesai.

## Tugas aktif berikutnya
1. Lengkapi profil rijal semua perawi A-01–A-04, dengan mendahulukan Ahmad bin Muhammad Uthman pada A-02, Abu Humayd pada A-03, dan Ahmad bin Yahya pada A-04.
2. Periksa kesinambungan setiap sambungan A-01 sampai A-04, khususnya Baqiyyah–Tsaur dan Khalid–'Ubadah.
3. Telusuri sumber primer lain untuk redaksi A-01 dan varian yang belum masuk inventaris.
4. Setelah itu, perbarui matriks dan uji kelayakan mutaba'ah/syawahid.

### Audit lanjutan A-04 — 2026-12-27

- Al-Tabarani, *al-Mu'jam al-Awsat* 1/57 no.159 dibaca langsung. Sanadnya menyebut «عن رجل وهو عمر بن هارون البلخي» dan al-Tabarani menyatakan Umar satu-satunya yang meriwayatkan dari Thawr dalam riwayat tersebut serta Jarir bertafarrud dengannya.
- Ibn Abi Hatim, *al-Marasīl* hlm.52 no.183 dibaca langsung: «خالد بن معدان لم يصح سماعه من عبادة بن الصامت». Redaksi ini berarti sama' tidak terkonfirmasi, bukan kepastian mutlak bahwa ia tidak pernah mendengar.
- Al-Mizzi, *Tahdhib al-Kamal* 8/168 dan 14/184 menukil bahwa sama' tidak disebutkan dan ada pendapat bahwa Khalid tidak mendengar dari 'Ubadah.
- Umar bin Harun mendapat jarh berat dalam *al-Jarh wa al-Ta'dil* 6/140–141, *Tahdhib al-Kamal* 21/526–531, dan *al-Du'afa' wa al-Matrukun* al-Nasa'i hlm.84.
- Jarir dinilai tsiqah/hujjah oleh sejumlah kritikus dan Abu Khaythama menilainya tidak melakukan tadlis; Hāmid bin Yahya al-Balkhi dinilai «صدوق» oleh Abu Hatim.
- Atribusi tambahan bahwa Abu Nu'aym menyatakan Khalid tidak bertemu 'Ubadah masih hanya terbaca dalam catatan editor *Musnad Ahmad*. Sumber asal perkataan tersebut belum diverifikasi langsung; jangan menyatakannya sebagai kutipan primer.
- Status A-04 dicatat sebagai jalur yang tidak layak menjadi penguat kuat bagi A-01 karena jarh Umar dan masalah sama' Khalid–'Ubadah yang tidak terkonfirmasi. Ini belum menjadi kesimpulan derajat keseluruhan hadis.

## Tugas aktif berikutnya

1. Untuk A-03, Ja'far bin Ahmad telah sangat kuat diidentifikasi sebagai Ja'far bin Ahmad bin Faris melalui hubungan guru-murid dengan Abu Muhammad Ibn Hayyan dalam *Tarikh Asbahan*. Abu Humayd no.1617 tetap mubham. Pemeriksaan silang *Tahdhib al-Kamal* menunjukkan Umar bin Harun tidak tercantum pada daftar guru Ahmad al-Mughira dan Abu Humayd/Ahmad al-Mughira tidak tercantum pada daftar murid Umar; kedua hasil negatif ini terbatas, bukan bantahan sanad.
2. A-02: *al-Tawalat* 2/656 no.179 memuat varian «أحمد بن محمد بن عثمان الصيدلاني الكوفي» dalam sanad lain dari Ibn Abi Awfa. Ini mungkin orang yang sama dengan perawi al-Isfahani no.373 yang tertulis «أحمد بن محمد عثمان», tetapi belum ada penghubung eksplisit. Nisbah al-Saydalani dipakai banyak orang. Belum ditemukan biografi atau jarh/ta'dil khusus; lanjutkan pencarian tanpa menggabungkan tokoh bernama dekat.
3. Audit awal seluruh perawi A-01 telah diselesaikan: Abu Ahmad al-Marrar → Muhammad bin al-Mushaffa → Baqiyyah → Thawr → Khalid → Abu Umamah. Bukti sama' eksplisit ditemukan pada Thawr → Khalid dan Khalid → Abu Umamah. Masalah tersisa pada A-01 ialah an'anah Baqiyyah dari Thawr; analisisnya harus memakai klasifikasi tadlis Ibn Hajar dan tidak boleh menyimpulkan sama' hanya dari hubungan guru-murid umum.
4. Lanjutkan A-02: cari penghubung eksplisit apakah Ahmad bin Muhammad Uthman al-Saydalani pada al-Isfahani no.373 sama dengan varian «أحمد بن محمد بن عثمان» pada al-Tawalat no.179; jangan gabungkan tanpa bukti.
5. A-03 dipisahkan menjadi dua pembahasan: Abu Humayd al-Himsi pada al-Syajari no.294 (1/79) sangat kuat teridentifikasi sebagai Ahmad bin Muhammad bin al-Mughira/al-Sayyar; Ibn Abi Hatim menilainya «صدوق ثقة» dan Musa bin Ayyub tercatat sebagai gurunya. Akan tetapi Abu Humayd tanpa nisbah pada no.1617 (2/69) tetap mubham. Jangan memindahkan identitas/ta'dil no.294 kepada no.1617 tanpa penghubung.
6. Audit lanjutan terhadap perluasan pencarian 2026-12-27: B-05 (Ibn Kurdus, Marwan bin Salim) telah dibaca langsung pada Ibn al-A'rabi, Abu Nu'aym, al-Dhahabi, dan Ibn Hajar; B-06 (atsar lima malam Khalid) telah dibaca langsung pada al-Khallal; B-02 telah dibandingkan pada tiga penempatan al-Bayhaqi. Jangan mengulang pembacaan sumber tersebut tanpa alasan; lanjutkan pencarian sumber primer untuk A-01–A-04 yang belum ditemukan.
7. Cari biografi khusus Ahmad bin Muhammad Uthman al-Sayd al-Kufi A-02; nama-nama senama yang ber-nisbah al-Nahrawani, al-Dimashqi, al-Thaqafi, dan Muhammad bin Ahmad bin Abi al-'Ala telah dibedakan dan tidak boleh dicampur.
8. Untuk Abu Humayd no.1617, cari penghubung eksplisit melalui sanad Ja'far bin Ahmad bin Faris atau jalur lain yang menghubungkannya dengan Ahmad bin Muhammad bin al-Mughira al-Himsi.
9. Setelah pencarian sumber primer dan identitas A-02/A-03 memadai, perbarui matriks dengan uji kesamaan matan, independensi sanad, dan status marfu'/mauquf/maqtu'. Baru setelah itu lakukan analisis mutaba'ah/syawahid.



## Pembaruan pekerjaan 2026-12-27 — perluasan pencarian

Berkas inventaris, register sumber primer, dan matriks telah diperluas dengan:
- **B-05:** riwayat Ibn Kurdus melalui Marwan bin Salim, dengan matan dua malam Id ditambah malam pertengahan Sya'ban. Al-Dhahabi menyebutnya «حديث منكر مرسل»; Marwan mendapat jarh sangat keras.
- **B-06:** perkataan Khalid bin Ma'dan tentang lima malam di *Fada'il Shahr Rajab* al-Khallal. Teks berhenti pada Khalid, bukan marfu'.
- **B-02:** riwayat mauquf Abu al-Darda telah dibaca pada *al-Sunan al-Kubra* edisi al-Turki dan dua edisi *Shu'ab al-Iman*. Ketiganya memiliki inti sanad sama; jangan dihitung sebagai tiga jalur mandiri.
- Penilaian al-Haythami atas jalur 'Ubadah dan penilaian al-Albani atas riwayat itu juga dicatat sebagai pendapat masing-masing ulama, bukan sebagai kesimpulan mandiri Proyek A.

**Sumber yang sudah dicatat:** [01-inventaris-jalur.md](01-inventaris-jalur.md), [02-sumber-primer.md](02-sumber-primer.md), [03-matriks-sanad.md](03-matriks-sanad.md), dan [catatan-perkembangan.md](catatan-perkembangan.md).

**Tugas aktif:** kembali ke dua titik identitas yang belum selesai, yaitu Ahmad bin Muhammad Uthman al-Sayd al-Kufi A-02 dan Abu Humayd no.1617 A-03. Setelah itu lanjutkan pencarian sumber primer tambahan untuk jalur inti. Jangan menyusun kesimpulan akhir derajat sebelum independensi jalur dan syarat penguatan diuji.


## Pembaruan pekerjaan 2026-12-27 — klarifikasi A-03 dan A-02

- Abu Humayd al-Himsi no.294 pada *Tartib al-Amali* 1/79 sangat kuat cocok dengan Ahmad bin Muhammad bin al-Mughira/al-Sayyar al-'Awahi al-Himsi dalam *Tahdhib al-Kamal* 1/472–473 dan 33/265.
- Ibn Abi Hatim dalam *al-Jarh wa al-Ta'dil* 2/72 no.135 menyebut Ahmad bin Muhammad bin Sayyar al-Himsi, Abu Humayd, dan berkata «كتبت عنه وهو صدوق ثقة».
- Guru Abu Humayd yang tercantum dalam *Tahdhib al-Kamal* termasuk Musa bin Ayyub; ini cocok dengan sanad no.294.
- Perawi no.1617 tetap belum teridentifikasi: ia hanya disebut Abu Humayd tanpa nisbah, dan belum ada hubungan eksplisit dengan no.294.
- A-02: beberapa nama senama dengan nisbah al-Nahrawani, al-Dimashqi, dan al-Thaqafi telah diverifikasi sebagai tokoh berbeda. A-02 tetap belum teridentifikasi.

**Tugas aktif:** utamakan pencarian penghubung Abu Humayd no.1617 ↔ Ahmad bin al-Mughira dan biografi khusus Ahmad bin Muhammad Uthman al-Sayd al-Kufi. Jangan mengulang pembacaan rijal no.294 kecuali untuk varian teks baru.


## Pembaruan pekerjaan 2026-12-27 — audit rijal A-02

- Ahmad bin Musa al-Asadi pada al-Isfahani no.373 sangat kuat teridentifikasi sebagai Ahmad bin Musa bin Ishaq al-Himār al-Asadi al-Kufi, melalui al-Daraqutni, Ibn Makula, dan al-Sam'ani. Belum ditemukan ta'dil/jarh eksplisit untuk Ahmad sendiri.
- Koreksi penting: «كوفي صويلح» dalam *Mizan al-I'tidal* 4/202 adalah ucapan Ahmad al-Himār tentang Musa bin Abi Habib, bukan penilaian dirinya. Frasa «لا بأس به» pada *Tahdhib al-Tahdhib* 10/366 juga merujuk kepada Awn bin Abi Juhaifah, bukan Ahmad.
- al-Mundhir bin Muhammad bin al-Mundhir pada A-02 sangat mungkin al-Mundhir al-Qabusi, berdasarkan penghubungan Ibn Hajar dalam *Lisan al-Mizan* 8/153–154 dan nama lengkap yang dikutip dari *Rijal al-Najashi*. Namun Ibn Hajar memberi pembatas «فيما أرى».
- Penilaian al-Daraqutni atas al-Mundhir dicatat dengan sumbernya: «ليس بالقوي» pada *Mizan* no.8763, «مجهول» pada *Mizan* no.8764, dan «متروك» dalam *Su'alat al-Hakim* no.234, serta nukilan «متروك الحديث» melalui pertanyaan al-Barqani.
- [03-matriks-sanad.md](03-matriks-sanad.md) telah diperbarui untuk membetulkan status dua perawi tersebut.

**Status pekerjaan:** audit rijal A-02 belum selesai; identitas al-Sayd al-Kufi tetap belum terkonfirmasi. Jangan menyimpulkan derajat A-02 hanya dari identitas dua perawi ini.


## Pembaruan pekerjaan 2026-12-27 — bukti nasab langsung al-Mundhir A-02

Dibaca langsung *Tahdhib al-Kamal* 31/521, [book 3722, page 17070](https://shamela.ws/book/3722/17070). Dalam biografi Yahya bin Muhammad bin 'Abbad, al-Mizzi menyebut muridnya:
«محمد بن المنذر بن سعيد بن أبي الجهم القابوسي، والد المنذر بن محمد».

Keterangan ini menguatkan secara langsung bahwa ayah al-Mundhir bin Muhammad adalah Muhammad bin al-Mundhir bin Sa'id al-Qabusi. Ini mendukung identifikasi perawi A-02 «المنذر بن محمد بن المنذر» sebagai al-Mundhir al-Qabusi dan melengkapi penghubungan Ibn Hajar «وهو الذي قبله فيما أرى». Catatan di halaman yang sama bahwa Abu Hatim menilai Yahya «ضعيف الحديث» merujuk kepada Yahya, bukan kepada al-Mundhir.

**Status al-Mundhir A-02:** identitas genealogis al-Qabusi kini didukung langsung oleh *Tahdhib al-Kamal*. Nukilan jarh al-Daraqutni tetap bervariasi dan harus dicatat masing-masing: «ليس بالقوي», «مجهول», «متروك/متروك الحديث».

**Tugas aktif berikutnya:** lanjutkan pencarian identitas Ahmad bin Muhammad Uthman al-Sayd al-Kufi; audit apakah Ahmad al-Himār mempunyai penilaian jarh/ta'dil eksplisit; kemudian lanjutkan penghubung Abu Humayd no.1617 dan sumber primer tambahan untuk A-01–A-04.

## Pembaruan pekerjaan 2026-12-27 — audit Umar bin Harun

Dibaca langsung:
- Ibn Abi Hatim, *al-Jarh wa al-Ta'dil* 6/140–141 no.765: https://shamela.ws/book/2170/2644.
- Al-Mizzi, *Tahdhib al-Kamal* 21/521–527: https://shamela.ws/book/3722/11169.

Al-Mizzi mencantumkan Thawr bin Yazid di antara guru Umar bin Harun. Ini mendukung relasi periwayatan, tetapi bukan pernyataan sama' eksplisit; jalur A-02/A-03/A-04 tetap menulis «عن ثور».

Ibn Abi Hatim mencatat jarh serius terhadap Umar, antara lain «ليس بشيء» dan «كذاب» dari Ibn Ma'in, serta «ضعيف الحديث» dari Abu Hatim. Ia juga memuat kritik Ibn al-Mubarak atas klaim sama' Umar dari Ja'far bin Muhammad. Kritik khusus mengenai Ja'far tidak boleh digeneralisasi sebagai penafian sama' Umar dari Thawr. Al-Mizzi turut menukil laporan yang lebih ringan/positif dari Abu 'Asim, Ahmad bin Sayyar, dan Qutaybah; pertentangan ini didokumentasikan dengan atribusi.

**Dokumen yang diperbarui:** [02-sumber-primer.md](02-sumber-primer.md), [03-matriks-sanad.md](03-matriks-sanad.md), [catatan-perkembangan.md](catatan-perkembangan.md), dan [00-status-penelitian.md](00-status-penelitian.md).

**Tugas aktif berikutnya:** identifikasi Ahmad bin Muhammad Uthman al-Sayd al-Kufi; cari ta'dil/jarh eksplisit Ahmad al-Himār tanpa memindahkan komentar yang ditujukan kepada perawi lain; lanjutkan penghubung Abu Humayd no.1617; lalu perluas sumber primer A-01–A-04.
