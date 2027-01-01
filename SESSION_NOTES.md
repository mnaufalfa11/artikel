## Sesi 2027-01-01 — Kategorisasi seluruh artikel lama

- Seluruh 19 artikel/dokumen dalam `articles/index.json` telah diberi kategori jamak berdasarkan isi.
- Setiap entri memiliki minimal dua kategori; tidak ada ID atau path konten yang berubah.
- Kelompok terjemahan *معجزة القرآن* mempertahankan label `Terjemahan` dan memperoleh kategori tematik tambahan sesuai bagian: Al-Qur’an, mukjizat, kenabian, keimanan, tafsir, tanda kekuasaan Allah, dan ilmu pengetahuan.
- Dokumen tutorial teknis dikategorikan dengan label yang dapat dipakai ulang: dokumentasi, pengembangan web, Markdown, komputer, penyimpanan, sistem operasi, Linux, kecerdasan buatan, MCP, dan penelitian Islam.
- `docs/panduan-memulai.md` diperbarui untuk mengajarkan properti `categories` berbentuk array.
- Taksonomi disederhanakan agar menu kategori tidak dipenuhi label yang hanya cocok untuk satu halaman; kategori yang terlalu spesifik digabung ke kategori tematik yang lebih luas.
- Penetapan kategori adalah klasifikasi editorial awal dan dapat ditinjau ulang. Properti `section`/koleksi lama tidak diubah; hierarki khusus terjemahan masih menunggu restrukturisasi terpisah.
## Sesi 2027-01-01 — Implementasi kategori jamak

- Repository: `mnaufalfa11/artikel`, branch `main`.
- Katalog `articles/index.json` telah dimigrasikan dari `category: "Nama"` ke `categories: ["Nama"]` untuk seluruh entri yang sudah ada. Nilai kategori tidak diubah.
- `app.js` kini menormalkan kategori menjadi array, mengumpulkan semua kategori dari seluruh artikel, menghitung artikel unik per kategori, memfilter artikel berdasarkan setiap kategori, dan menampilkan semua kategori pada metadata pratinjau/pembaca.
- Metadata lama `category` tetap didukung sebagai fallback.
- `index.html` menaikkan cache JavaScript ke `app.js?v=8`.
- Kategori kedua/ketiga belum ditambahkan otomatis karena perlu keputusan editorial berdasarkan isi masing-masing artikel.
- `section` masih merupakan pengelompokan tunggal warisan; model koleksi jamak dan hierarki buku/terjemahan belum diimplementasikan pada perubahan ini.
- Validasi statis dilakukan setelah commit: JSON, sintaks JavaScript, konsistensi metadata, filter kategori, dan referensi file. Pengujian browser visual tetap perlu dilakukan.

## Tambahan lanjutan — 2026-12-27

- Pencarian frasa persis «بقية عن عمر بن هارون», «بقية حدثنا عمر بن هارون», «بقية حدثني عمر بن هارون», dan «بقية عمر بن هارون» tidak menemukan halaman cocok pada korpus Shamela yang tersedia.
- Pencarian longgar menghasilkan contoh Baqiyyah → Umar bin Musa, bukan Umar bin Harun.
- Dibedakan jalur al-Syajari no. 1636: Ahmad bin Yahya → Hamid bin Yahya → Jarir → Umar bin Harun → Dharr bin Yazid → Khalid bin Ma'dan → 'Ubadah. Ini bukan jalur no. 1617 (Umar → Tsaur → Khalid → Abu Umamah) dan tidak membuktikan Baqiyyah menerima dari Umar.
- Hasil dicatat pada dokumen 14, 11, matriks sanad, status, dan catatan perkembangan.

## Lanjutan penelitian hadis malam dua hari raya — 2026-12-27

- Perbandingan al-Syajari no. 1617, 1621, dan 1635 memperkuat identifikasi Ja'far pada no. 1617 sebagai Ja'far bin Ahmad bin Faris al-Asbahani secara kontekstual.
- Abu Humayd al-Himsi/Ahmad bin Muhammad bin al-Mughira terbukti ada dalam sejumlah sumber (antara lain *Tahdhib al-Kamal* 1/472–473, *Tafsir al-Tabari* 4/516, dan *Tahdhib al-Athar* Musnad Umar no. 204), tetapi belum terbukti sebagai Abu Humayd pada sanad no. 1617. Daftar guru al-Mizzi tidak mencantumkan Umar bin Harun.
- Ditemukan Abu Humayd al-Khurasani dalam *al-Ibanah al-Kubra* 4/294; belum ada hubungan dengan Ja'far atau Umar bin Harun. Jangan samakan tokoh-tokoh hanya karena kunyah sama.
- Dokumen baru: `research/hadis-malam-dua-hari-raya/15-audit-identitas-abu-humayd-pada-jalur-al-syajari-1617.md`. README, status, matriks sanad, dokumen 12, dan catatan perkembangan diperbarui.
- Kesimpulan: identitas Abu Humayd no. 1617 belum terverifikasi; ta'dil Ahmad al-Mughira tidak boleh dipindahkan kepadanya. Hipotesis Baqiyyah menggugurkan Umar tetap belum terbukti.
- Langkah berikutnya: telusuri sumber rijal dan jalur paralel yang dapat menghubungkan Ja'far dengan Abu Humayd bernama lengkap, atau Abu Humayd dengan Umar bin Harun secara eksplisit.

## Lanjutan audit pencarian Baqiyyah dari perawi bernama Umar — 2026-12-27

- Menelusuri hasil pencarian «بقية + عمر» dan membaca langsung beberapa halaman yang memuat Baqiyyah meriwayatkan dari Umar bin Musa, Umar al-Dimashqi, serta Umar bin Ja'tham.
- Memastikan perawi-perawi tersebut berbeda dari Umar bin Harun al-Balkhi.
- Belum ditemukan sanad eksplisit Baqiyyah dari Umar bin Harun. Hasil pencarian yang hanya mempertemukan kata «بقية» dan «عمر» tidak boleh diperlakukan sebagai bukti hubungan guru-murid.
- Rincian dicatat pada dokumen 14 dan status penelitian.

## Lanjutan penelitian hadis malam dua hari raya — 2026-12-27

- Penelitian berlanjut pada `research/hadis-malam-dua-hari-raya/`.
- Audit terbaru membaca daftar guru Baqiyyah dan daftar murid Umar bin Harun dalam *Tahdhib al-Kamal*. Keduanya tidak saling tercantum pada daftar yang diperiksa; ini indikasi negatif terbatas, bukan bukti mutlak.
- Al-Nasa'i, sebagaimana dinukil al-Mizzi, membedakan periwayatan Baqiyyah dengan «حدثنا/أخبرنا» dan «عن فلان»; sanad Ibn Majah no. 1782 tetap memakai «عن ثور».
- Sejumlah kritikus menilai Umar bin Harun sangat lemah, bahkan matruk; rincian perbedaan nukilan dicatat pada dokumen audit khusus.
- Hipotesis Umar sebagai perantara yang digugurkan Baqiyyah belum terbukti. Tahap 1 selesai; Tahap 2 berjalan; Tahap 3–4 sebagian; Tahap 5–7 belum selesai.
- Dokumen terbaru: `research/hadis-malam-dua-hari-raya/14-audit-hubungan-baqiyyah-dan-umar-dalam-kitab-rijal.md`.

## Posisi penelitian baru — 2026-12-27

Kerangka penelitian **Pandangan Ulama Salaf tentang Bentuk Bumi** telah dibuat di:
https://github.com/mnaufalfa11/artikel/tree/main/research/pandangan-ulama-salaf-bentuk-bumi

Dokumen yang tersedia:
- README.md
- 00-status-penelitian.md
- 01-kerangka-metodologi.md
- 02-hadis-dan-takhrij.md
- 03-pernyataan-bumi-datar.md
- 04-pernyataan-bumi-bulat.md
- 05-analisis-kritis.md
- 06-kesimpulan.md
- catatan-perkembangan.md
- konteks-chat-baru.md
- panduan-perintah-chat.md

Status: baru kerangka; belum ada hadis atau perkataan ulama yang dinyatakan terverifikasi. Langkah berikutnya adalah menyelesaikan Tahap 1 secara substantif, lalu memulai inventarisasi hadis Baitul Ma'mur dari kitab hadis primer melalui MCP Shamela.

Prinsip penting: jangan menganggap ungkapan «بحذاء الكعبة» otomatis membuktikan bumi datar. Pastikan status frasa dalam matan, makna bahasa, penjelasan ulama, dan premis geometrisnya. Teliti juga pendapat ulama yang menyatakan bumi bulat; hasil akhir harus mengikuti bukti.

# Catatan Sesi Terakhir

Dokumen serah-terima untuk melanjutkan pekerjaan di percakapan berikutnya.

## Proyek

- Repository: https://github.com/mnaufalfa11/artikel
- Branch: `main`
- Situs: https://mnaufalfa11.github.io/artikel/

## Posisi terakhir

Pada 2026-12-27, artikel **Fikih Salat Idul Fitri** telah diaudit dan diperbaiki berdasarkan pemeriksaan halaman kitab di Maktabah Syamilah/Turath.

Berkas yang diperbarui:
- `articles/fikih-salat-idul-fitri.md`: koreksi isi, kutipan hadis, penjelasan perbedaan pendapat, dan tautan halaman sumber.
- `articles/index.json`: deskripsi artikel disesuaikan dengan isi hasil audit.
- `CHANGELOG.md`: seluruh koreksi dicatat.

## Hasil koreksi utama

1. **Hadis malam hari raya:** redaksi yang keliru dinisbatkan kepada Ibnu Majah diganti dengan redaksi riwayat *Sunan Ibnu Majah* no. 1782, lengkap dengan sanad dan tautan langsung: https://app.turath.io/book/1198?page=567.
2. **Derajat hadis:** catatan edisi menyebut sanadnya lemah karena tadlis Baqiyyah. *Jawahir ad-Durar* hanya dipakai sebagai rujukan tambahan untuk pembahasan kualitas riwayat, bukan sebagai sumber primer redaksi hadis.
3. **Takbir muqayyad:** diperjelas bahwa takbir setelah salat fardu disyariatkan pada Idul Adha, sedangkan untuk Idul Fitri terdapat dua pendapat dalam mazhab Syafi'i. Rujukan: *Al-Majmu'*, jilid 5, hlm. 32: https://app.turath.io/book/2186?page=2345.
4. **Takbir bersama-sama:** klaim bahwa bentuk berjamaah lebih kuat kesunahannya dihapus karena belum ditemukan rujukan yang mendukung rumusan tersebut.
5. **Masbuq:** rujukan *Al-Minhaj al-Qawim* dikoreksi dari hlm. 197 menjadi hlm. 193: https://app.turath.io/book/9973?page=193. Ditambahkan rujukan silang *Busyra al-Karim*, hlm. 425: https://app.turath.io/book/26535?page=425.
6. **Busyra al-Karim:** hlm. 423 digunakan untuk kesunahan hari raya; hlm. 424 untuk tata cara takbir salat; hlm. 425 untuk masbuq.
7. **Rujukan salah:** tautan *Busyra al-Karim* hlm. 380 dihapus karena halaman tersebut membahas jamak salat sebab sakit, bukan waktu dan tempat salat Id.
8. **Bagian yang belum terverifikasi:** uraian waktu/tempat salat Id dan khutbah hari raya ditangguhkan sampai rujukan halaman yang tepat ditemukan.

## Tautan artikel

- Naskah: https://github.com/mnaufalfa11/artikel/blob/main/articles/fikih-salat-idul-fitri.md
- Halaman situs: https://mnaufalfa11.github.io/artikel/

## Keputusan yang tetap berlaku

- Header hanya memiliki Beranda, Kategori, dan Tentang.
- Kategori dibuka melalui dropdown dinamis, bukan tab permanen.
- Sumber kategori adalah `articles/index.json`.
- Desain sederhana, bersih, hemat ruang, dan responsif.
- Konten keislaman dan tutorial tetap dalam satu proyek Artikel.
- Berkas artikel disimpan sebagai Markdown di `articles/`, lalu didaftarkan dalam `articles/index.json`.
- Setiap kutipan sumber primer harus segera diikuti tautan langsung ke halaman sumber, jika tersedia.

## Pekerjaan berikutnya

1. Periksa tampilan artikel hasil revisi di GitHub Pages, khususnya teks Arab RTL dan tautan sumber.
2. Jika ingin melengkapi kembali waktu/tempat salat Id dan khutbah, telusuri halaman sumber yang tepat terlebih dahulu di Maktabah Syamilah.
3. Setelah itu, lanjutkan audit editorial artikel lain dengan pola yang sama: periksa teks sumber, pastikan halaman tepat, lalu tautkan setiap kutipan.

## Catatan teknis proyek

- Query aset kini `style.css?v=4` dan `app.js?v=5`.
- Pengujian visual lintas perangkat belum dianggap selesai.


## Serah-terima penelitian hadis malam dua hari raya — 2026-12-27 (lanjutan)

- Dokumen 15 diperbarui setelah membaca *Juz' min Hadith Ibn Shahin* hlm. 351 no. 17 dan *Tarikh Dimashq* 30/333.
- Hasil Ibn Shahin yang memuat Muhammad bin Harun bin Humayd → Dawud bin Rusyayd → Baqiyyah bukan sanad Baqiyyah → Umar bin Harun dan bukan sanad al-Syajari no. 1617.
- *Tarikh Dimashq* menunjukkan Ja'far bin Ahmad bin Faris al-Asbahani meriwayatkan dari Ahmad bin Abi Humayd al-Aydhaji. Jangan menyamakan nama ini dengan kunyah «أبو حميد» pada sanad no. 1617.
- Identitas Abu Humayd pada no. 1617 tetap belum terverifikasi. Tidak ada dasar untuk menetapkan bahwa ia Ahmad bin Muhammad al-Mughira al-Himsi.
- Dokumen 15, status penelitian, dan catatan perkembangan sudah diperbarui. Commit dokumen 15: 925c2dff6d758a5a9591fbdbc8ebeb637bf47ca6; status: 4eaef2685f4bafdfe3a91117a91be25070846ac0; catatan perkembangan: 7c2f554bd109e36cad61083ffeddacfbd6d151f8.
- Langkah berikutnya: lanjutkan penelusuran biografi Ja'far dan guru-gurunya dari sumber Asbahani awal; kemudian cari varian nama/kunyah Abu Humayd dan sanad eksplisitnya dari Umar bin Harun. Jangan mengulang pencarian umum Baqiyyah → Umar bin Harun yang sudah dilakukan.

- Tambahan setelah serah-terima: *Tarikh Asbahan* Abu Nu'aym 1/74 (https://shamela.ws/book/1714/141) menyebut Ja'far bin Ahmad bin Faris sebagai guru Abdullah bin Muhammad bin Ja'far. Ini menguatkan identifikasi Ja'far pada al-Syajari no. 1617.
- Pencarian «أبو حميد» dalam *Tarikh Asbahan* hanya menemukan Abu Humayd dari Thaif yang meriwayatkan dari al-Mas'udi (1/285), tanpa hubungan dengan sanad ini.
- Dokumen 15, status, dan catatan perkembangan diperbarui. Identitas Abu Humayd no. 1617 tetap belum terverifikasi.

- Tambahan audit 2026-12-27: *Syu'ab al-Iman* 3/264 (https://shamela.ws/book/10660/1421) mengidentifikasi Abu Humayd dalam sanad terpisah sebagai Ahmad bin Muhammad bin al-Mughira bin Sinan al-Himsi/al-'Awahi (variasi nama disebut dalam tahqiq).
- *Tahdhib al-Kamal* 1/472–473 (https://shamela.ws/book/3722/431) menyebut guru-guru Ahmad al-Mughira, tetapi tidak mencantumkan Umar bin Harun. Ini petunjuk negatif terbatas saja.
- *Tabaqat al-Muhaddithin bi-Asbahan* 4/208 (https://shamela.ws/book/4182/1894) menyebut Abu Humayd al-Himsi dalam sanad dari Musa bin Ayyub.
- Belum ada bukti bahwa Abu Humayd pada al-Syajari no. 1617 adalah Ahmad al-Mughira; belum ditemukan Ja'far → Ahmad al-Mughira atau Ahmad al-Mughira → Umar bin Harun. Dokumen 15 dan checklist status sudah diperbarui. Commit doc 15: c087ce9878c831e20767b3276607043b01fad7f3.

- Dokumen 16 dibuat: audit jalur al-Isfahani no. 373. Sumber primer: *al-Targhib wa al-Tarhib* 1/314 no. 373.
- Temuan penting: *Su'alat al-Hakim li al-Daraqutni* hlm. 157 no. 234 menyebut al-Mundhir bin Muhammad al-Qabusi «متروك»; *Lisan al-Mizan* 8/153–154 menganggap al-Qabusi kemungkinan orang yang sama dengan «منذر بن محمد بن المنذر» pada sanad no. 373. *Mizan al-I'tidal* 4/182 juga menukil «ليس بالقوي» untuk nama tersebut.
- Umar bin Harun juga matruk dalam audit terdahulu. Maka jalur al-Isfahani no. 373 sangat lemah dan tidak layak dijadikan penguat kuat bagi jalur Ibn Majah. J-06 bertemu J-01 pada Thawr dan sesudahnya.
- Nama perawi sebelum al-Mundhir pada al-Targhib no. 373 tertulis «أحمد بن محمد عثمان», sedangkan *al-Tawalat* 2/656 menulis «أحمد بن محمد بن عثمان»; kemungkinan varian nama, tetapi identitas belum dipastikan dan penilaian rijal khusus belum ditemukan. Ahmad bin Musa al-Asadi sangat kuat teridentifikasi sebagai Ahmad bin Musa bin Ishaq al-Himar al-Asadi al-Kufi; al-Daraqutni menilainya «صدوق» (*Su'alat al-Hakim* hlm. 90 no. 19).
- Commit terbaru dokumen 16 setelah koreksi identitas Ahmad bin Musa: f57841d5c57cbf3106314285d0839262395aa607.

- Penguatan identitas Ahmad bin Musa al-Asadi pada J-06: *al-Ansab* 4/226 menyebut Ahmad bin Musa bin Ishaq al-Himar al-Asadi al-Kufi; *Syu'ab al-Iman* 3/534 no. 2073 menyebut Ahmad bin Musa bin Ishaq al-Tamimi, Abu Ja'far, al-Kufi, al-Himar, dan menukil al-Daraqutni «صدوق»; *Su'alat al-Hakim* hlm. 90 no. 19 juga menilai «صدوق». Perbedaan nisbah al-Tamimi/al-Asadi dicatat sebagai variasi sumber.


## Penelitian fakta biografi al-Bushiri — 2026-12-28

- Proyek baru dibuat di `research/fakta-biografi-al-bushiri/` pada repository `mnaufalfa11/artikel`, branch `main`.
- Pertanyaan: apakah Muhammad bin Sa'id bin Hammad al-Bushiri, صاحب البردة, termasuk ulama dalam pengertian ahli ilmu syar'i? Kesimpulan belum final.
- Batas: jangan menjadikan kritik 'Alawi al-Saqqaf sebagai dasar biografi; utamakan Maktabah Syamilah melalui MCP Shamela; jangan tertukar dengan Ahmad bin Abi Bakr al-Bushiri صاحب مصباح الزجاجة.
- Sumber yang diperiksa: Ibn Shakir al-Kutubi, *Fawat al-Wafayat* 3/362 dst. (https://shamela.ws/book/1003/1248); al-Safadi, *al-Wafi bi al-Wafayat* 3/88–92 (https://shamela.ws/book/6677/598, /599, /602); al-Dhahabi, *Mu'jam al-Shuyukh al-Kabir* 1/113 (https://shamela.ws/book/12531/93).
- Temuan awal: ketiganya menguatkan reputasi sebagai penyair/adib dan penulis; belum cukup untuk menetapkan atau menafikan status faqih/muhaddits/ulama spesialis.
- Tanggal lahir 608 H dan wafat 696/697 H belum dimasukkan sebagai fakta final; perlu pemeriksaan ulang halaman dan perbedaan riwayat.
- Langkah berikutnya: telusuri *al-Badr al-Safir* al-Adfuwi; lanjutkan audit sumber biografi dan guru/murid/sama'at/ijazah/karya non-puitis. Perbarui checklist dan catatan setelah setiap tahap.


## Lanjutan penelitian fakta biografi al-Bushiri — 2026-12-28

- Membaca langsung al-Badr al-Safir al-Adfuwi, entri no. 402, 2/784–794. Tautan: https://shamela.ws/book/30063/776, /777, /778, /786.
- Al-Adfuwi menyebut nama lengkap Muhammad bin Sa'id bin Hammad bin Muhsin bin Abdullah al-Sanhaji al-Bushiri, asal Bahsyim, tumbuh di Dallash, dan menilainya «وكان شاعرًا مجيدًا أديبًا».
- Al-Adfuwi menyebut lahir awal Syawal 608 H dan wafat di al-Bimaristan al-Mansuri, Kairo, pada 695 H. Husn al-Muhadarah al-Suyuti 1/570 menguatkan tanggal 608/695 H.
- Al-Adfuwi menyebut «أنشدني البوصيري إجازةً» dalam konteks ijazah qasidah/syair. Abu Hayyan berkata «أنشدني البوصيري لنفسه», juga transmisi puisi.
- Ibn Hajar, al-Durar al-Kaminah 3/333, 4/43, dan 4/472, mencatat transmisi Burdah melalui sama' dari al-Bushiri. Ini transmisi qasidah, bukan periwayatan hadis Nabi. Jangan menyamakan «حدث بالبردة» dengan tahdith hadis.
- Al-Adfuwi menyebut «وله ديوان شعر» dan penyebaran Burdah di kalangan ahli ilmu dan sastra. Bukti ini menguatkan reputasi sastra, belum membuktikan spesialisasi fikih/hadis.
- File status, temuan sumber, pemeriksaan keilmuan, catatan perkembangan, konteks chat baru, README, CHANGELOG, dan SESSION_NOTES diperbarui.
- Langkah berikutnya: audit penuh Fawat al-Wafayat dan al-Wafi bi al-Wafayat, lalu telusuri guru, pendidikan, sama'at hadis, pengajaran/fatwa, dan karya non-puitis. Jangan simpulkan ketiadaan mutlak dari pencarian terbatas.


### Lanjutan audit biografi al-Bushiri — 2026-12-28
- Membaca entri Ibn Shakir dalam Fawat al-Wafayat 3/362–369 (https://shamela.ws/book/1003/1248–1255) dan al-Safadi dalam al-Wafi bi al-Wafayat 3/88–93 (https://shamela.ws/book/6677/598–603).
- Keduanya menonjolkan kitabah/administrasi dan syair al-Bushiri. Tidak ada keterangan eksplisit pada bagian yang dibaca bahwa ia faqih, mufti, pengajar fikih, atau muhaddits spesialis.
- Al-Safadi 3/92 menukil Abu Hayyan tentang asal-usul Maghribi, kelahiran di Bahsyim awal Syawal 608 H, dan pertumbuhan di Dallash.
- Al-Safadi 3/93 memperkirakan wafat sekitar 696/697 H dengan redaksi «وأظن». Ini berbeda dari al-Adfuwi dan al-Suyuti yang menyebut 695 H. Perbedaan belum diselesaikan dan harus dicatat dalam sintesis.
- Riwayat Abu Hayyan berkaitan dengan transmisi syair al-Bushiri, bukan hadis Nabi.


## Penelitian biografi al-Bushiri — kontrol homonim sanad (2026-12-28)

- Dokumen baru: `research/fakta-biografi-al-bushiri/03-tahqiq-nama-al-bushiri-dalam-sanad.md`.
- Abu al-Qasim Hibatullah bin Ali bin Mas'ud al-Ansari al-Busiri (w. 599 H) dibedakan dari Muhammad bin Sa'id al-Bushiri صاحب البردة (lahir 608 H).
- *Tabaqat al-Syafi'iyyah* 1/43 dan *Mu'jam al-Shuyukh* al-Dhahabi 1/114 memuat Hibatullah/Abu al-Qasim al-Busiri dalam sanad. *Al-Nujum al-Zahirah* 6/182 memberikan identitas dan tahun wafat 599 H.
- *Mu'jam al-Shuyukh* 1/106 dan *Tarikh al-Islam* 52/244 menyebut jaringan «أصحاب البوصيري» dalam biografi ahli hadis. Ini bukan bukti bahwa penyair Burdah adalah guru hadis.
- Status Muhammad bin Sa'id tetap terbuka; bukti spesialisasi fikih/hadis belum ditemukan dalam sumber yang diperiksa.


## Serah-terima penelitian biografi al-Bushiri — 2026-12-28

- Proyek: research/fakta-biografi-al-bushiri/ pada mnaufalfa11/artikel.
- Audit al-Adfuwi: al-Badr al-Safir, entri 402, 2/784–785 dan 2/794. Rujukan: https://shamela.ws/book/30063/776, /777, /786.
- Al-Adfuwi mencatat Muhammad bin Sa'id bin Hammad bin Muhsin bin Abdullah al-Sanhaji al-Bushiri lahir Selasa awal Syawal 608 H di Bahsyim, tumbuh di Dallash, menetap di Kairo, dan wafat 695 H di al-Bimaristan al-Mansuri.
- «أنشدني البوصيري إجازة» adalah ijazah untuk meriwayatkan qasidah. Abu Hayyan juga menyampaikan syair al-Bushiri. Jangan menyebut ini ijazah atau periwayatan hadis.
- Dua entri lain dalam al-Adfuwi menyebut al-Bushiri sebagai guru hadis, tetapi satu tokohnya wafat 502 H dan satu lagi lahir 557/558 H. Keduanya mendahului kelahiran penyair Burdah pada 608 H, sehingga merupakan homonim.
- Dokumen baru: 04-tahqiq-biografi-al-adfuwi.md. Dokumen kontrol homonim 03 diperluas. README, status, catatan perkembangan, konteks chat baru, dan CHANGELOG diperbarui.
- Posisi penelitian: reputasi sebagai penyair/adib dan transmisi sastra terbukti kuat. Status sebagai faqih/muhaddits spesialis, pengajar, atau mufti belum terbukti dari bukti yang diperiksa; jangan menyimpulkan ketidakadaan mutlak.
- Langkah berikutnya: telusuri guru yang disebut eksplisit dalam sumber yang menyebut nama lengkap Muhammad bin Sa'id; uji kronologi; periksa karya non-puitis, jabatan ilmiah, fatwa, dan sama'at/ijazat hadis yang benar-benar dinisbatkan kepadanya.


## Serah-terima tambahan penelitian al-Bushiri — 2026-12-28

- Dokumen baru 05-audit-al-maqrizi-dan-homonim-nama.md.
- Al-Maqrizi, *al-Muqaffa al-Kabir* 5/352–353: https://shamela.ws/book/145334/2156 dan /2157. Ia memberi entri khusus penyair Burdah, mencatat dua varian nasab, pekerjaan penulisan diwan/administrasi, dan wafat 695 H.
- Ada perbedaan tempat lahir: al-Adfuwi/al-Safadi menyebut Bahsyim, al-Maqrizi menyebut Dallash. Al-Maqrizi juga mencatat tiga pendapat tahun lahir: 608, 609, atau 610 H; al-Adfuwi menyebut Selasa awal Syawal 608 H.
- «غزارة فضله» dalam al-Maqrizi adalah ungkapan umum, bukan bukti bahwa ia faqih atau muhaddits spesialis.
- Nama serupa yang muncul dalam pencarian rijal: Abu Salim al-Juludi, al-Sam'ani *al-Ansab* 3/309–310, dan Abu Ishaq al-Ansari al-Harrani, al-Maqdisi *al-Kamal* 2/228. Keduanya berbeda dari penyair Burdah.
- Lanjutkan dengan audit sumber awal tentang varian nasab/tempat/tahun lahir, lalu cari guru dan aktivitas keilmuan yang secara eksplisit dinisbatkan kepada Muhammad bin Sa'id al-Sanhaji.


## Serah-terima: audit guru dan jaringan transmisi al-Bushiri — 2026-12-28

- Dokumen baru: research/fakta-biografi-al-bushiri/06-audit-guru-dan-jaringan-transmisi.md.
- Al-Adfuwi, *al-Badr al-Safir* 2/784–785 dan 2/794 (https://shamela.ws/book/30063/776, /777, /786): entri 402 tidak menyebut daftar guru fikih/hadis/qiraat. Ijazah yang disebut adalah ijazah syair kepada Sadr al-Din Muhammad bin Muhammad al-Maydomi. Abu Hayyan menyampaikan puisi al-Bushiri.
- Al-Safadi, *al-Wafi* 3/88–93 (https://shamela.ws/book/6677/598–603): al-Sahib Zayn al-Din Ya'qub ibn al-Zubayr mengusulkan puisi pujian Nabi; ini patronase sastra, bukan bukti guru agama. Abu Hayyan menyampaikan puisi dan data nasab/kelahiran.
- Ibn Shakir, *Fawat al-Wafayat* 3/362–369 (https://shamela.ws/book/1003/1248–1253): uraian yang dibaca menekankan pekerjaan administrasi dan puisi; tidak ada daftar guru.
- Al-Dhahabi, *Mu'jam al-Shuyukh al-Kabir* 1/113 (https://shamela.ws/book/12531/93): Qadi Tripoli Ahmad bin Abi Bakr menyampaikan puisi al-Bushiri kepada al-Dhahabi. Ini transmisi syair dari al-Bushiri, bukan guru al-Bushiri.
- Hasil pencarian «أنشدني البوصيري» hanya dua halaman dalam al-Adfuwi dan keduanya puisi. Pencarian «البوصيري سمع» di al-Adfuwi menghasilkan empat biografi tokoh lain; identitas/kronologinya tidak membuktikan penyair Burdah sebagai guru hadis mereka.
- Posisi: belum ada guru fikih/hadis/qiraat al-Bushiri yang dapat disebut berdasarkan sumber yang dibaca. Ini bukan bukti bahwa ia tidak pernah belajar ilmu tersebut.
- Langkah berikutnya: periksa *Husn al-Muhadarah* dan sumber Mesir lain; telusuri bukti pendidikan/pengajaran Al-Qur'an dari sumber primer; pisahkan sanad syair dari sanad hadis.


## Serah-terima tambahan: al-Suyuti, *Husn al-Muhadarah* — 2026-12-28

- Dokumen baru: research/fakta-biografi-al-bushiri/07-tahqiq-al-suyuti-husn-al-muhadarah.md.
- Sumber: al-Suyuti, *Husn al-Muhadarah* 1/570, https://shamela.ws/book/3283/575.
- Teks al-Suyuti: «الشرف البوصيري صاحب البردة محمد بن سعيد بن حماد الدلاصي المولد المغربي الأصل البوصيري المنشأ. ولد بناحية دلاص في يوم الثلاثاء أول شوال سنة ثمان وستمائة، وبرع في النظم... مات سنة خمس وتسعين وستمائة».
- Tempat lahir menjadi dua riwayat: Bahsyim menurut al-Adfuwi dan Abu Hayyan yang dinukil al-Safadi; Dallash menurut al-Maqrizi dan al-Suyuti. Ibn Shakir menyebut salah satu orang tua berasal dari Busir dan yang lain dari Dallash, tanpa memutuskan tempat lahir.
- Tahun 608 H didukung al-Adfuwi, Abu Hayyan melalui al-Safadi, dan al-Suyuti; al-Maqrizi menyebut 608/609/610 H.
- Entri al-Suyuti tidak menyebut guru fikih/hadis/qiraat, pengajaran, fatwa, atau karya non-puitis. Ini hanya batas data dari entri tersebut.
- Langkah berikutnya: cari sumber primer independen untuk menguji perbedaan Bahsyim/Dallash dan lanjutkan audit guru/pendidikan.


## Serah-terima penelitian al-Bushiri — audit tempat lahir dan pengajaran (2026-12-28)

- Dokumen baru: `research/fakta-biografi-al-bushiri/08-audit-tempat-lahir-dan-pengajaran-quran.md`.
- Al-Safadi, *al-Wafi* 3/92–93, https://shamela.ws/book/6677/602–603, menukil Abu Hayyan yang menyebut kelahiran di Bahsyim, Selasa awal Syawal 608 H.
- Al-Maqrizi, *al-Muqaffa al-Kabir* 5/352–353, https://shamela.ws/book/145334/2156–2157, dan al-Suyuti, *Husn al-Muhadarah* 1/570, https://shamela.ws/book/3283/575, menyebut Dallash. Belum dapat dipastikan apakah keduanya independen.
- Audit klaim bahwa al-Bushiri mengajar Al-Qur'an kepada anak-anak belum menemukan bukti yang jelas mengidentifikasi penyair Burdah sebagai pengajar. Pencarian frasa persis dan pencarian pada sumber biografi relevan tidak boleh ditafsirkan sebagai bukti mutlak ketiadaan.
- Belum ditemukan karya non-puitis yang aman diatribusikan kepada Muhammad bin Sa'id صاحب البردة.
- Langkah berikutnya: lacak sumber awal yang digunakan al-Maqrizi/al-Suyuti untuk Dallash; cari bukti pendidikan/pengajaran dan karya non-puitis dari sumber yang menyebut nama lengkapnya; terus kontrol homonim.


## Serah-terima penelitian al-Bushiri — *Masalik al-Absar* dan Abu Hayyan (2026-12-28)

- Dokumen baru: `research/fakta-biografi-al-bushiri/09-audit-masalik-dan-relasi-abu-hayyan.md`.
- Ibn Fadl Allah al-Umari, *Masalik al-Absar* 18/232–235: https://shamela.ws/book/30189/6507–6510. Teks utama menyebut «محمد بن سعيد الدلاصي ثم البوصيري», penyair dengan pujian nabawi/Burdah, serta pegawai di diwan kesultanan. Catatan kaki editor yang menyebut Bahsyim bukan ucapan langsung al-Umari.
- Pengantar tahqiq *al-Muntakhab min Hadith Shuyukh Baghdad* (dinisbatkan kepada Abu Hayyan), halaman 40–41: https://shamela.ws/book/30100/36–37. Nama al-Bushiri tercantum di bawah «وممن كتبت عنهم من مشاهير الأدباء», yaitu kelompok sastrawan yang darinya Abu Hayyan menulis/mengambil bahan sastra, bukan daftar guru sama'/qira'ah. Jangan simpulkan sanad hadis.
- Al-Dhahabi, *Tadhkirat al-Huffaz* 4/143: https://shamela.ws/book/1583/937, menyebut Ibn Dihya mendengar dari «البوصيري» tanpa nama lengkap/kunyah. Identitas tidak terkunci; karena ada tokoh Hibatullah al-Busiri yang lebih awal, jangan gunakan sebagai bukti bahwa penyair Burdah adalah guru hadis.
- Kesimpulan: status penyair/adib dan pegawai diwan semakin kuat; klaim mengajar Al-Qur'an, guru fikih/hadis, periwayatan hadis Nabi, fatwa, dan karya non-puitis masih belum terverifikasi.


## 2026-12-28 — Audit jaringan hadis dan sama' Burdah

- Dokumen baru: `10-audit-jaringan-hadis-dan-sama-burdah.md`.
- Al-Safadi, *al-Wafi* 7/107: https://shamela.ws/book/6677/1679, dan al-Dhahabi, *Tarikh al-Islam* 52/244: https://shamela.ws/book/12397/23976, menyebut Ibn al-Dafufi (lahir 620 H, wafat 695 H) mendengar dari «أصحاب البوصيري» setelah sejumlah guru lain.
- Al-Barzali, *al-Muqtafi* 3/288: https://shamela.ws/book/1161/1243, menyebut guru Ibn al-Dafufi tanpa menyebut al-Bushiri secara langsung. Ibn Taghribirdi, *al-Manhal al-Safi* 1/375: https://shamela.ws/book/23156/359, meringkas redaksi menjadi «من البوصيري»; jangan menganggapnya saksi independen dari sumber yang lebih awal.
- Karena Ibn al-Dafufi lahir 620 H, jaringan «أصحاب البوصيري» di sini tidak mungkin jaringan Hibatullah al-Busiri (w. 598/599 H). Ini mengarah pada Muhammad bin Sa'id atau lingkaran yang dinisbatkan kepadanya, tetapi tidak membuktikan Ibn al-Dafufi mendengar hadis langsung darinya.
- Ibn Hajar, *al-Durar al-Kaminah* 3/333, 4/43, 4/472: https://shamela.ws/book/30171/1336, /1547, /1976, mencatat beberapa orang menerima dan meriwayatkan Burdah melalui sama' langsung dari pengarangnya.
- Koreksi metodologis: sama' Burdah adalah transmisi puisi, bukan sama' hadis Nabi. Bukti jaringan hadis «أصحاب البوصيري» harus dipisahkan dari bukti transmisi qasidah.
- Kesimpulan terbaru: transmisi sastra langsung terbukti; ada indikasi jaringan hadis terkait «أصحاب البوصيري»; periwayatan hadis langsung oleh Muhammad bin Sa'id dan statusnya sebagai muhaddits spesialis belum terbukti.
- Langkah berikutnya: telusuri anggota jaringan «أصحاب البوصيري» dan cari sanad yang menyebut Muhammad bin Sa'id secara eksplisit.


## 2026-12-28 — Koreksi identifikasi «أصحاب البوصيري»

- Pengguna mengingatkan bahwa «أصحاب فلان» dalam konteks tabaqat biasanya menunjuk murid-murid/tokoh yang mengambil ilmu langsung dari orang tersebut. Analisis sebelumnya keliru karena menganggap tahun lahir Ibn al-Dafuwi (620 H) menafikan Hibatullah al-Busiri (w. 598/599 H).
- Koreksi kronologi: Ibn al-Dafuwi tidak harus menjadi murid langsung Hibatullah. Ia mendengar dari murid-murid Hibatullah yang masih hidup pada generasinya.
- Bukti kontrol: al-Dhahabi, *Tadhkirat al-Huffaz* 4/188, https://shamela.ws/book/1583/982, menyebut Abu Isa Abdullah bin Abd al-Wahid sebagai «خاتمة أصحاب البوصيري» dalam konteks huffaz; al-Subki, *Tabaqat al-Shafi'iyyah al-Kubra* 1/43–44, https://shamela.ws/book/6739/39–40, mencantumkan sanad hadis melalui Hibatullah bin Ali al-Busiri.
- Maka «أصحاب البوصيري» dalam biografi Ibn al-Dafuwi sangat mungkin murid-murid Hibatullah, bukan murid Muhammad bin Sa'id صاحب البردة. Penggunaan biografi Ibn al-Dafuwi sebagai bukti jaringan murid hadis penyair Burdah dicabut.
- Bukti sama' Burdah langsung dari Muhammad bin Sa'id tetap sah sebagai transmisi sastra, bukan hadis.


## Pembaruan 2026-12-28: audit nasab, asal geografis, dan aktivitas administratif

- [x] Membaca langsung al-Adfuwi, *al-Badr al-Safir*, entri 402, 2/784–785: nama/nasab, kelahiran Bahsyim, pertumbuhan di Dallash, serta redaksi tentang asal nisbah.
- [x] Membaca langsung Ibn Shakir, *Fawat al-Wafayat* 3/362: salah satu orang tua berasal dari Abu Sir dan yang lain dari Dallash; ia menyebut variasi nisbah al-Dallashiri dan popularitas nisbah al-Bushiri.
- [x] Membaca langsung al-Suyuti, *Husn al-Muhadarah* 1/570: menyebut Dallash sebagai tempat lahir.
- [x] Membaca langsung Ibn Shakir, *Fawat* 3/362, dan al-Safadi, *al-Wafi* 3/89: pekerjaan penulisan/administrasi dan tugas di al-Sharqiyyah, Bilbeis. Redaksi al-Safadi mengandung «وأظنه», sehingga unsur dugaan harus dipertahankan.
- [x] Membaca al-Adfuwi, *al-Badr al-Safir* 2/785: memuji tokoh terpandang, berpindah-pindah dalam pekerjaan/pelayanan, dan menetap di Kairo.
- [x] Membuat dokumen 15 yang memisahkan tempat lahir, tempat tumbuh, asal orang tua, variasi nisbah, dan pekerjaan administratif.
- [ ] Menelusuri sumber lebih awal di balik riwayat tempat lahir Dallash menurut al-Maqrizi/al-Suyuti dan Bahsyim menurut al-Adfuwi/Abu Hayyan.
- [ ] Menguji secara independen rincian jabatan administratif al-Bushiri di Bilbeis.

**Hasil:** tempat lahir tetap diperselisihkan: Bahsyim menurut al-Adfuwi dan Abu Hayyan yang dinukil al-Safadi; Dallash menurut al-Maqrizi dan al-Suyuti. Ibn Shakir tentang asal orang tua tidak menetapkan tempat lahir. Profil pekerjaan penulisan/administrasi semakin kuat, tetapi rincian jabatan formal belum sepenuhnya teridentifikasi. Lihat dokumen 15.


## 2026-12-28 — Peralihan dossier penelitian menuju rancangan buku ilmiah

- Membuat dokumen `16-rancangan-buku-penelitian-ilmiah.md` sebagai kerangka awal buku tentang kehidupan, aktivitas, dan karya Muhammad bin Sa'id al-Bushiri.
- Mengubah orientasi penulisan dari biografi singkat/penilaian status keilmuan menjadi rekonstruksi biografi historis yang mencakup identitas, keluarga, geografi, pendidikan, pekerjaan, kehidupan sosial, aktivitas sastra, Burdah, transmisi, penerimaan, karya lain, wafat, dan warisan.
- Memisahkan dossier penelitian (`research/fakta-biografi-al-bushiri/`) dari direktori naskah buku yang kelak direncanakan di `book/fakta-biografi-al-bushiri/`). Direktori naskah belum dibuat; penulisan final menunggu konsolidasi bukti.
- Menetapkan bahwa sumber lemah/populer tetap dicatat sebagai petunjuk dengan status verifikasi, sedangkan register kitab hanya memuat kitab yang teksnya benar-benar dipakai mendukung, menguji, atau membantah klaim.
- Menetapkan kebutuhan untuk melacak independensi sumber dan mempertahankan konflik sumber, bukan menyatukan perbedaan secara paksa.


## 2026-12-28 — Perincian penelitian pendidikan dan guru

Rancangan buku dokumen 16 diperluas secara substantif. Bab III kini menjadi bab khusus **Riwayat Pendidikan dan Pembentukan Intelektual**, dengan rincian pendidikan awal, tempat/majelis belajar, register guru individual, matriks guru per disiplin, kurikulum/kitab yang dipelajari, metode tahammul dan transmisi, sanad hadis, pendidikan bahasa-sastra, hubungan tasawuf/Shadhiliyyah, aktivitas mengajar, murid, manuskrip/sama'at/ijazat, kronologi pendidikan, dan batas bukti. Ditambahkan standar pencatatan setiap guru, kategori bukti hubungan guru-murid, protokol pencarian, serta daftar pertanyaan penelitian wajib. Hubungan spiritual, patronase, dan ijazah Burdah tidak boleh otomatis disamakan dengan hubungan guru-murid dalam ilmu agama.

**Tugas prioritas berikutnya:** lakukan audit sumber klasik di Maktabah Syamilah untuk menemukan bukti eksplisit tentang guru dan pendidikan Muhammad bin Sa'id sendiri; jangan mengisi nama guru dari dugaan atau mengutip ensiklopedia modern sebagai fakta tanpa melacak sumber awalnya.

## 2026-12-29 — Pembenahan awal sebelum pengembangan UI

**Selesai:**
- Identitas lama “Arsip Tutorial” dibersihkan dari README, deskripsi HTML, teks landing page/tentang, komentar CSS, dan dua dokumen panduan yang diperiksa.
- Nama koleksi **Tutorial** tetap dipertahankan sebagai keputusan struktur konten, bukan dianggap sebagai sisa identitas lama.
- README dan `docs/panduan-memulai.md` kini menunjuk `articles/index.json` sebagai indeks tunggal.
- Panduan kini menjelaskan penyimpanan Markdown: `articles/` untuk Keislaman dan `docs/` untuk Tutorial.
- Metadata penulis artikel Adab Menuntut Ilmu dan MCP Shamela diperbarui agar tidak memakai label “Arsip Tutorial”.

**Belum selesai:**
- Audit kesesuaian seluruh metadata di `articles/index.json` dengan frontmatter setiap berkas Markdown.
- Audit seluruh tautan internal, jalur gambar, route hash, pencarian, dropdown kategori, serta fallback artikel tidak ditemukan.
- Validasi visual dan fungsional pada browser desktop dan ponsel.
- Pemeriksaan isi seluruh dokumen penelitian belum dilakukan baris demi baris; perubahan kali ini tidak mengubah substansi penelitian.

**Langkah berikutnya:** selesaikan audit metadata dan jalur aset/tautan sebelum melanjutkan validasi UI Tahap 1–2 pada `ROADMAP.md`.

**Tambahan audit metadata:**
- Artikel Nama Adalah Doa kini memiliki frontmatter lengkap yang diselaraskan dengan indeks.
- Deskripsi frontmatter pada Tawassul dan Istighatsah, Panduan Memulai Situs Artikel, serta Uji Coba Elemen Markdown diselaraskan dengan metadata indeks.
- Frontmatter GPT vs MS-DOS/MBR dan Memilih EXT4, Btrfs, atau XFS dilengkapi metadata penulis `Dokumentasi`.
- `PROJECT_CONTEXT.md` diselaraskan dengan identitas situs yang menghimpun tulisan keislaman dan dokumentasi teknis.

## 2026-12-29 — Audit teknis aplikasi dan aset

**Perbaikan yang sudah diterapkan:**
- Rute artikel yang tidak dikenal kini menampilkan halaman kesalahan yang terlihat, tidak lagi dialihkan ke artikel pertama.
- Kegagalan `fetch()` pada berkas Markdown kini menampilkan kesalahan berkas yang gagal dimuat, tidak lagi disamarkan dengan pengalihan ke artikel pertama.
- Tautan dan gambar Markdown kini memeriksa skema URL; skema berbahaya seperti `javascript:`, `vbscript:`, dan `file:` ditolak.
- Contoh gambar `assets/diagram.png` yang tidak ada di repositori diganti dengan contoh yang menggunakan `assets/logo.svg` yang memang tersedia.

**Hasil pemeriksaan statis:**
- Katalog berisi 12 artikel/dokumen.
- Seluruh 12 ID unik, seluruh jalur berkas unik, dan semua jalur menunjuk berkas yang tersedia.
- Metadata frontmatter `title`, `category`, `date`, `author`, `description`, dan `tags` pada seluruh 12 dokumen telah diperiksa terhadap `articles/index.json`; tidak ditemukan ketidaksesuaian.
- Folder `docs/assets/` saat ini hanya berisi `logo.svg`.

**Belum tervalidasi:**
- Pengujian langsung pada browser tidak dapat dilakukan dari sesi ini karena konteks browser terhubung tidak tersedia.
- Belum menguji secara nyata semua rute hash, pencarian, dropdown kategori, navigasi artikel sebelumnya/berikutnya, tombol salin kode, dan sidebar ponsel.
- Belum memeriksa tampilan visual pada ukuran layar desktop dan ponsel.
- Parser Markdown masih merupakan parser ringan buatan sendiri; dukungan sintaks kompleks dan penanganan HTML mentah perlu diuji/ditentukan secara terpisah sebelum membuka kontribusi konten dari pihak yang tidak dipercaya.

**Langkah berikutnya:** lakukan pengujian browser untuk alur beranda → kategori → artikel → kembali, rute tidak valid, pencarian, navigasi keyboard, dan sidebar ponsel. Jangan mulai Tahap 3 sebelum validasi Tahap 1–2 selesai.

**Koreksi roadmap berdasarkan pemeriksaan kode:** Tahap 3 bukan benar-benar kosong. Tipografi dasar, metadata artikel, daftar isi otomatis, RTL dasar, navigasi sebelumnya/berikutnya, dan tautan Beranda sudah ada. Pencarian sidebar juga sudah berjalan. Status `ROADMAP.md` diperbarui agar pengembangan berikutnya mengaudit dan memvalidasi fitur yang ada, bukan membangunnya ulang.

- Pesan kegagalan inisialisasi katalog juga diperbaiki agar tampil pada area aplikasi yang terlihat, bukan tertulis di panel pembaca yang masih tersembunyi.


## 2026-12-29 — Audit lanjutan parser Markdown dan navigasi

**Temuan dan perbaikan:**
- Parser inline sebelumnya memasukkan teks Markdown biasa ke HTML tanpa melakukan escape terhadap tag HTML mentah. Karena hasil parser dipasang melalui `innerHTML`, konten HTML mentah berpotensi menyisipkan elemen atau atribut aktif.
- Teks inline kini meng-escape karakter `<` dan `>` sebelum pemformatan Markdown. Inline code dipisahkan lebih dahulu agar karakter tersebut tetap tampil benar di dalam blok kode. Elemen HTML yang dihasilkan parser sendiri tetap berfungsi.
- Hash kategori yang mengandung percent-encoding tidak valid kini ditangani dengan fallback teks, sehingga `decodeURIComponent()` tidak menghentikan seluruh router.
- Ditambahkan nomor versi permintaan rute. Jika pengguna berpindah artikel/halaman sebelum permintaan Markdown sebelumnya selesai, hasil permintaan lama diabaikan agar tidak menimpa halaman yang sedang dibuka.

**Batas validasi:**
- Ini adalah perbaikan berbasis inspeksi kode, bukan hasil uji penetrasi atau pengujian browser langsung.
- Pencarian kode GitHub untuk pola HTML aktif dan tautan Markdown dengan fragmen tidak menemukan kecocokan, tetapi hasil pencarian kode bukan jaminan bahwa seluruh konten bebas dari pola tersebut.
- Belum ada test suite otomatis atau browser test yang dapat dijalankan dari sesi ini. Perlu validasi langsung setelah perubahan ter-deploy.

**Langkah berikutnya:**
- Audit validasi struktur `articles/index.json` dan ketahanan data tidak lengkap/salah tipe.
- Audit perilaku navigasi hash, tautan lokal `.md`, TOC, dan tombol salin kode.
- Setelah itu lakukan uji browser desktop dan ponsel; jangan menandai validasi UI selesai sebelum pengujian benar-benar dilakukan.


## 2026-12-29 — Audit struktur katalog dan tautan konten

**Hasil pemeriksaan `articles/index.json`:**
- JSON berhasil diparse.
- Katalog memiliki 12 entri.
- Seluruh entri memiliki field inti: `id`, `title`, `file`, `category`, `date`, `author`, `description`, dan `tags`.
- Tipe `id`, `title`, dan `file` valid; `tags` berupa array string.
- Tidak ditemukan ID atau jalur file duplikat.

**Hasil pemeriksaan tautan Markdown:**
- Seluruh 12 dokumen diperiksa.
- Terdapat 80 tautan/gambar Markdown yang terdeteksi; dua dokumen Tutorial memiliki empat tautan lokal.
- Seluruh tautan lokal ke dokumen Markdown dan aset yang diperiksa memiliki target yang ditemukan di repositori.
- Tidak ditemukan target lokal yang hilang.
- Pemeriksaan ini tidak memverifikasi status HTTP tautan eksternal atau kebenaran isi halaman eksternal.

**Infrastruktur pengujian:**
- Pohon repositori berisi 98 entri dan tidak ditemukan konfigurasi test runner atau workflow GitHub Actions.
- Akses browser terhubung tidak tersedia pada sesi ini. Karena itu, pemeriksaan visual, interaksi, dan uji runtime belum dapat dinyatakan lulus.

**Langkah berikutnya:** lanjutkan audit perilaku route dan kontrol interaktif secara statis, lalu lakukan pengujian browser nyata ketika konteks browser terhubung tersedia.


**Temuan tambahan pada route hash:**
- Ditemukan kondisi ketika pengguna kembali ke beranda, lalu memilih artikel yang sebelumnya dibuka. Elemen heading artikel lama masih berada di DOM meskipun area pembaca disembunyikan; pemeriksaan hash dapat keliru menganggap tautan artikel sebagai tautan heading.
- Pemeriksaan hash pada `handleRoute()` dan listener `hashchange` kini hanya memperlakukan hash sebagai heading apabila tampilan pembaca artikel sedang terlihat.
- Dua artikel memiliki heading utama dengan slug yang sama dengan ID artikelnya sendiri. Itu valid untuk tautan heading di halaman artikel, tetapi menjadi pemicu kasus di atas ketika halaman pembaca tersembunyi. Perbaikan dilakukan pada visibilitas tampilan, bukan dengan mengubah ID artikel atau slug heading.
- Belum ada pengujian browser runtime; hasil ini diverifikasi melalui inspeksi kode dan data heading/ID dari seluruh katalog.


**Temuan tambahan pada navigasi seluler:**
- Audit DOM menemukan bahwa `app.js` dan CSS sudah memiliki mekanisme sidebar seluler, tetapi `index.html` tidak memiliki elemen tombol dengan ID `sidebar-toggle`. Akibatnya, fungsi inisialisasi langsung berhenti dan sidebar yang digeser keluar layar pada lebar <=900px tidak memiliki kontrol untuk dibuka.
- Tombol menu sekarang ditambahkan ke header, dilengkapi label aksesibilitas, status `aria-expanded`, dan relasi `aria-controls`.
- Tombol hanya ditampilkan saat tampilan artikel aktif; saat beranda/kategori/tentang ditampilkan, tombol disembunyikan dan sidebar ditutup.
- Perubahan ini memperbaiki markup dan wiring yang sebelumnya hilang. Ukuran, posisi, dan interaksi aktual tetap perlu diuji pada browser ponsel karena akses browser belum tersedia.


**Pemeriksaan DOM dan tombol salin kode:**
- Seluruh 30 ID pada `index.html` unik. Semua ID yang dipakai aktif melalui `getElementById()` ditemukan, kecuali `brand-link` yang merupakan referensi lama dan tidak dipakai dalam logika aplikasi.
- Field kategori, tanggal, penulis, deskripsi, dan section pada katalog juga bertipe string; tidak ditemukan masalah tipe pada 12 entri.
- Fallback tombol salin kode sebelumnya menganggap `document.execCommand('copy')` berhasil tanpa memeriksa nilai boolean yang dikembalikan. Kini kegagalan Clipboard API akan mencoba fallback manual, dan UI hanya menampilkan status berhasil jika penyalinan benar-benar dilaporkan berhasil. Elemen textarea sementara tetap dibersihkan melalui `finally`.


**Aksesibilitas kontrol:**
- Tombol hapus pencarian diberi `type="button"` agar tidak berperilaku sebagai tombol submit jika kelak berada di dalam form.
- Input pencarian diberi `aria-label`; placeholder saja tidak cukup sebagai nama aksesibel yang andal.
- Referensi DOM lama `brand-link` yang tidak memiliki elemen pasangan dan tidak dipakai di logika aplikasi dihapus.


## 2026-12-29 — Keputusan akhir: pembaca tanpa sidebar

- Pengguna menetapkan bahwa sidebar tidak diperlukan.
- Sidebar dan seluruh mekanisme terkait dihapus, bukan sekadar disembunyikan.
- Pembaca kembali ke Beranda untuk menjelajahi daftar artikel/kategori. Header utama tetap menyediakan Beranda, Kategori, dan Tentang; navigasi sebelumnya/berikutnya tetap ada.
- Catatan audit sebelumnya yang menyatakan pencarian sidebar sebagai fitur aktif kini tidak berlaku.
- Uji browser desktop/ponsel setelah penghapusan masih perlu dilakukan.

**Koreksi catatan historis:** rencana uji sidebar ponsel dan keterangan pencarian sidebar pada catatan audit sebelumnya sudah tidak berlaku setelah keputusan penghapusan sidebar. Fokus uji berikutnya adalah alur Beranda → kategori/daftar artikel → artikel → kembali ke Beranda.


## 2026-12-29 — Serah-terima audit UI

- Audit UI awal disimpan pada `docs/audit-ui-2026-12-29.md`.
- Halaman publik berhasil diambil dengan HTTP 200; struktur Beranda memuat pengenalan, Kategori, dan Semua Artikel. Pengambilan halaman bukan pengganti pengujian visual interaktif.
- Temuan utama: batas kolom baca desktop 1040px; target sentuh header ponsel berpotensi di bawah 44px; CSS mengandung aturan lama/override; RTL otomatis baru terjamin untuk blockquote Arab; offset scroll heading tidak sepenuhnya cocok dengan tinggi header; belum ada penanda halaman aktif.
- Tidak ada kode UI yang diubah. Jangan menganggap masalah telah diperbaiki.
- Berikutnya: baseline visual pada 320/390/768/1440px, lalu perbaiki target sentuh dan lebar kolom baca, validasi RTL, konsolidasikan CSS, dan uji navigasi runtime.


## 2026-12-29 — Validasi navigasi oleh pengguna

- Pengguna menguji navigasi kategori dan artikel; hasil normal.
- Pengguna menguji tautan internal dan daftar isi; hasil normal.
- Tidak ada perubahan kode yang diperlukan berdasarkan dua rangkaian uji ini.
- Lanjutan audit UI: validasi visual/responsif, lebar kolom baca, target sentuh header, dan RTL paragraf/tabel Arab.

## 2026-12-29 — Audit tampilan lanjutan

**Yang diperiksa:**
- CSS/HTML terbaru, struktur Beranda, tipografi pembaca artikel, responsivitas header, dan dukungan RTL.
- Tangkapan desktop 1440px dan ponsel 390px berhasil diminta. URL gambar tidak dapat diperiksa secara visual pada sesi ini, sehingga validasi visual langsung tetap terbuka.

**Temuan:**
- Kolom baca prosa desktop belum dibatasi tersendiri; kontainer maksimum 1040px terlalu longgar untuk bacaan panjang.
- Tinggi target sentuh menu ponsel diperkirakan 37–38px, di bawah target 44px.
- CSS masih menyimpan selector lama dan aturan yang ditimpa berulang.
- RTL otomatis hanya diberikan parser pada blockquote Arab, belum pada paragraf dan sel tabel.
- Isi artikel ponsel sekitar 15.7px dengan line-height 1.72 masih wajar.
- Beranda ringkas, kategori satu kolom di ponsel, dan daftar judul tanpa kartu besar tetap sesuai keputusan desain.

**Perubahan kode:** tidak ada. Jangan mengubah CSS sebelum baseline visual dapat diperiksa dan dibandingkan.

**Langkah berikutnya:** dapatkan pemeriksaan visual langsung pada 320px, 390px, 768px, dan 1440px; kemudian prioritaskan lebar kolom baca, tinggi target sentuh, pengujian RTL, dan konsolidasi CSS. Jangan mengulang uji navigasi kategori/artikel, tautan internal, dan daftar isi yang telah dilaporkan normal oleh pengguna.
## 2026-12-29 — Eksekusi pembenahan tampilan

**Perubahan yang sudah masuk branch main:**
- style.css: batas kolom prosa 780px, wadah artikel 820px, target sentuh header 44px, penyesuaian header pada layar <=340px, token tinggi header 68px desktop/60px ponsel, gaya menu aktif, dan tipografi Arab.
- app.js: deteksi teks Arab dominan untuk paragraf, item daftar, serta sel tabel; sel Arab diratakan ke kanan. Teks campuran yang lebih dominan Latin tetap mengikuti arah normal.
- index.html: cache version style.css?v=6 dan app.js?v=7.

**Verifikasi:**
- Raw GitHub mengembalikan sumber terbaru dengan perbaikan yang dimaksud.
- GitHub Pages pada pemeriksaan terakhir masih menyajikan CSS lama. Jangan menyebut perubahan sudah terlihat di situs publik sampai pemeriksaan ulang menunjukkan CSS v6.
- Render HTML artikel publik berhasil, tetapi belum membuktikan stylesheet terbaru terpasang.
- Screenshot desktop/ponsel berhasil diminta, tetapi belum dapat diperiksa sebagai gambar. Belum ada klaim uji visual manual.

**Belum selesai:**
- Konsolidasi penuh selector CSS lama/override berulang.
- Uji visual dan overflow pada 320px, 390px, 768px, 1440px.
- Validasi tampilan paragraf Arab, teks campuran, dan sel tabel Arab di browser yang memuat app.js terbaru.

**Langkah berikutnya:** periksa ulang deployment GitHub Pages/cache aset. Setelah CSS/JS terbaru tampil, lakukan uji visual ukuran layar dan perbaiki hanya jika ada temuan nyata. Jangan mengulang pengujian navigasi, tautan internal, dan TOC yang telah dilaporkan normal.

## 2026-12-29 — Deployment UI terverifikasi

**Yang sudah dipastikan pada situs publik:**
- HTML GitHub Pages memanggil `style.css?v=6` dan `app.js?v=7`.
- Isi CSS publik memuat `max-width: 780px` untuk kolom prosa dan `min-height: 44px` untuk kontrol navigasi.
- Isi JS publik memuat helper deteksi teks Arab dominan dan fungsi status navigasi aktif.
- Katalog berisi 12 artikel; ID dan path unik, field metadata wajib pada index/frontmatter cocok dalam pemeriksaan.

**Batas verifikasi:**
- Screenshot viewport 390px dan 1440px berhasil dibuat, tetapi tidak tersedia sebagai gambar yang bisa diperiksa langsung. Tidak ada klaim lulus visual.
- Tidak ada browser interaktif untuk mengukur overflow, fokus keyboard, atau target sentuh aktual.
- CSS memiliki beberapa selector berulang/override; brace balance seimbang. Jangan konsolidasikan sebelum baseline visual dapat diperiksa.

**Langkah berikutnya:** validasi tampilan aktual pada 320/390/768/1440px dan uji RTL pada artikel yang memuat paragraf Arab, teks campuran, kutipan, serta tabel. Setelah itu baru putuskan konsolidasi CSS.

## 2026-12-29 — Perbaikan kartu navigasi artikel

Pengguna mengirim screenshot ponsel yang memperlihatkan kartu Sebelumnya dan Selanjutnya terlalu sempit. Judul artikel pecah menjadi banyak baris dan ruang antar-kartu tidak proporsional.

**Perubahan yang sudah di-commit:**
- `style.css`: footer nav memiliki kolom flex seimbang, `min-width:0`, kartu lebar 100% tanpa max-width 48%; pada <=600px footer menjadi satu kolom dan kartu bertumpuk vertikal.
- `index.html`: cache stylesheet `style.css?v=8`.
- Commit CSS: `92b06b0422c643b2dc5d83555e4ae2ca37bba4de`.
- Commit HTML: `273e6aff49e741e0b2ef08414ccef01e27afc9eb`.

**Validasi yang masih diperlukan:**
- Pastikan GitHub Pages menyajikan CSS v8.
- Minta pengguna memuat ulang halaman artikel yang sama dan mengirim screenshot bagian bawah yang memuat navigasi sebelumnya/selanjutnya.
- Audit desktop tetap ditunda sampai pengguna berada di komputer.

## 2026-12-29 — Konsolidasi CSS

**Perubahan:**
- Aturan efektif dari blok `Penyegaran Tampilan Artikel` dipindahkan ke selector dasar dan breakpoint responsif.
- Blok override akhir `Penyempurnaan keterbacaan dan responsivitas` dihapus setelah aturan relevannya dipindahkan.
- Breakpoint 900px dan 600px kini menampung penyesuaian layout artikel, tipografi, TOC, header, beranda, dan navigasi artikel. Aturan khusus <=340px tetap dipertahankan.
- Kartu navigasi artikel tetap full-width; mobile bertumpuk, desktop memakai dua kolom seimbang.
- `style.css?v=9` digunakan untuk menghindari cache lama.

**Commit:**
- Konsolidasi CSS: `cda9f6d5754a8e46132eb37c6a134ef45a4eee5a`.
- Penyesuaian kolom footer: `04fcd31e206bf08c2ccca7d583b538e7fdeffe23`.
- Cache stylesheet: `23eb0103478788ee3c912c50add0207aa725988b`.

**Pemeriksaan:** kurung kurawal seimbang; enam media query tersisa: tiga kelompok aturan pada 600px, satu pada 900px, satu pada 340px, dan satu reduced-motion. Belum ada uji browser visual pascakonsolidasi. Lanjutkan dengan verifikasi publik dan screenshot ponsel; desktop ditunda sampai pengguna memakai komputer.
**Koreksi dan status deployment terakhir:**
- Aturan khusus <=340px dipertahankan kembali pada sumber final; commit `442c77ec0848f702a853fd1e0f510b843365f3a7`.
- Raw GitHub `main/style.css` mengonfirmasi blok override akhir lama sudah tidak ada, breakpoint <=340px tersedia, dan aturan footer artikel sudah berada pada sumber final.
- GitHub Pages masih menyajikan aset lama saat diperiksa; HTML publik belum memanggil `style.css?v=9`. Jangan minta pengguna menguji hasil konsolidasi sampai deployment/cache publik berubah.


## Proyek baru — penerjemahan معجزة القرآن (2026-12-29)

- Proyek berada di research/terjemah-mujizat-al-quran-asy-syarawi/ pada repository mnaufalfa11/artikel, branch main.
- Kitab yang dipilih: معجزة القرآن karya Muhammad Mutawalli asy-Sya‘rawi; Maktabah Syamilah book ID 1120, author ID 17.
- Metadata Syamilah: satu jilid, 80 halaman, teks tersedia. Editor/tahqiq, penerbit, dan edisi belum tercatat.
- Daftar isi berisi مقدمة (page_id 1), معجزة القرآن (4), وشهدوا للقرآن وهم كافرون (22), آيات الله في الارض (33), القرآن والعلم (36), والأرض مددنا وهي كرة (43).
- Kerangka proyek, checklist, pedoman terjemahan, peta teks, glosarium, verifikasi, dan dokumen kesinambungan sudah dibuat.
- Belum ada teks yang diterjemahkan. Langkah berikutnya: baca muqaddimah dari Syamilah, periksa data bibliografi pada halaman awal, lalu mulai menerjemahkan.
- Jangan tertukar dengan معجزات الرسول; proyek ini khusus معجزة القرآن.


## Proyek terjemahan معجزة القرآن — posisi 2026-12-29

- Repository: mnaufalfa11/artikel, branch main.
- Folder: research/terjemah-mujizat-al-quran-asy-syarawi/.
- Sumber: Maktabah Syamilah book_id 1120, author_id 17, satu jilid, 80 halaman katalog.
- Draf terjemahan seluruh teks page_id 1–80 telah dibuat di enam file: 00-muqaddimah, 01-mujizat-al-quran, 02-syahadah-al-quran, 03-ayat-allah-di-bumi, 04-al-quran-dan-ilmu, 05-bumi-dihamparkan-dan-berbentuk-bulat.
- Pendahuluan page_id 1–3 ditandatangani Ahmad Zain; jangan mengatribusikannya kepada asy-Sya‘rawi.
- Page_id 78–79 berisi pengulangan redaksi; ditandai, tidak digandakan. Page_id 80 berisi kolofon `مطابع المختار الإسلامي دار السلام`; makna identitas Dar al-Salam belum pasti.
- Status: draf terjemahan selesai, verifikasi dan penyuntingan belum selesai.
- Langkah berikutnya: audit semua ayat dan terjemahannya; takhrij hadis/nukilan; verifikasi klaim ilmiah dan sejarah; periksa redaksi OCR dan bibliografi; lalu penyuntingan akhir.
- Pembedaan wajib: proyek ini menerjemahkan معجزة القرآن, bukan معجزات الرسول.


## 2027-01-01 — Hirarki jenis konten diterapkan

- Katalog publik sekarang memakai `items` dan tipe `article`, `book`, serta `manuscript`.
- Enam entri bagian terjemahan معجزة القرآن telah digabung menjadi satu item buku dengan enam bagian internal.
- Navigasi utama menyediakan halaman Artikel, Buku, dan Naskah; kategori tetap dapat mengelompokkan lintas tipe.
- Belum ada naskah publik yang dimasukkan, sehingga halaman Naskah saat ini kosong.
- Validasi browser visual/interaktif masih perlu dilakukan setelah GitHub Pages memperbarui deployment.
