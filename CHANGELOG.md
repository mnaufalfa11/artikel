## 2026-12-29 — Pembenahan tampilan awal

## 2027-01-01 — Kategori jamak untuk seluruh artikel lama

- Seluruh 19 entri katalog kini memiliki minimal dua kategori tematik.
- Kategori ditetapkan berdasarkan isi tulisan: tipografi/desain, tema Al-Qur’an, fikih, hadis, kisah nabi, adab, akidah, keluarga, dokumentasi, Linux, penyimpanan, dan AI/MCP.
- Tidak ada file Markdown, ID, atau isi artikel yang digandakan maupun dihapus.
- Panduan Memulai diperbarui agar contoh metadata baru menggunakan `categories` berbentuk array.
- Kategori terjemahan saat ini masih berupa label katalog; pengelompokan Buku → Terjemahan → Bab belum diterapkan.


## 2027-01-01 — Dukungan banyak kategori per artikel

- Skema katalog kini memakai properti `categories` berupa array; satu artikel dapat terdaftar pada beberapa kategori tanpa menggandakan berkas Markdown.
- Navigasi kategori, daftar kategori di Beranda, dropdown, daftar artikel kategori, dan label kategori pada halaman artikel membaca seluruh kategori.
- Hitungan kategori menghitung artikel unik, bukan jumlah kemunculan label.
- Properti lama `category` tetap dibaca sebagai fallback untuk menjaga kompatibilitas konten lama, tetapi entri katalog aktif telah dimigrasikan ke `categories`.
- Penetapan kategori substantif yang sudah ada tidak diubah; penambahan kategori kedua/ketiga dapat dilakukan langsung pada array metadata.


- Membatasi kolom baca prosa hingga 780px dan wadah artikel hingga 820px pada desktop.
- Menaikkan tinggi minimum target sentuh navigasi header menjadi 44px dan menyesuaikan padding/ukuran huruf pada layar sempit.
- Menyelaraskan tinggi header 68px desktop / 60px ponsel dengan offset scroll heading.
- Menambahkan penanda menu aktif melalui aria-current.
- Menambahkan deteksi teks Arab dominan untuk paragraf, item daftar, dan sel tabel; sel Arab diratakan ke kanan. Teks campuran yang dominan Latin tidak dipaksa RTL.
- Menaikkan versi aset menjadi style.css?v=6 dan app.js?v=7.
- Sumber branch main memuat perubahan. Pada pemeriksaan terakhir, GitHub Pages masih mengembalikan stylesheet lama; deployment/cache belum dinyatakan terverifikasi.
- Konsolidasi penuh CSS lama dan validasi visual manual masih terbuka.

## 2026-12-29 — Audit lanjutan tampilan

- Memeriksa ulang CSS/HTML, rendering landing page, dan aturan tipografi artikel.
- Mengonfirmasi kolom prosa desktop belum dibatasi terpisah; target sentuh header ponsel diperkirakan 37–38px; CSS masih memiliki selector lama dan override berulang; RTL otomatis belum mencakup paragraf/tabel Arab.
- Menilai ukuran isi artikel ponsel sekitar 15.7px dengan line-height 1.72 masih wajar.
- Tangkapan desktop 1440px dan ponsel 390px berhasil diminta, tetapi gambar tidak dapat diperiksa secara visual pada sesi ini. Tidak ada klaim lulus inspeksi visual manual.
- Tidak ada perubahan kode UI. Rincian: docs/audit-ui-2026-12-29.md.

## 2026-12-29 — Hasil uji navigasi oleh pengguna

- Pengguna menguji navigasi Beranda → kategori → artikel dan melaporkan berjalan normal.
- Tautan internal dan daftar isi juga diuji dan dilaporkan normal.
- Hasil ini dicatat sebagai pengujian langsung oleh pengguna; bukan hasil pengujian otomatis.
- Validasi tampilan responsif, lebar kolom baca, target sentuh, RTL paragraf/tabel, dan konsolidasi CSS masih terbuka.

## 2026-12-29 — Audit UI awal

- Memeriksa struktur HTML, stylesheet, rendering Beranda/kategori/artikel, metadata 12 dokumen, dan respons halaman publik GitHub Pages (HTTP 200).
- Mencatat temuan: lebar kolom baca desktop berpotensi terlalu lebar; target sentuh navigasi ponsel perlu dinaikkan; stylesheet masih mengandung selector lama dan override berulang; RTL belum otomatis mencakup paragraf/tabel Arab di luar blockquote; offset scroll heading sedikit berbeda dari tinggi header; status halaman aktif belum ditandai eksplisit.
- Memastikan keputusan desain tetap: beranda ringkas, daftar judul tanpa kartu besar, header tiga menu, dan pembaca tanpa sidebar.
- Tidak mengubah HTML/CSS/JS pada tahap audit ini agar perubahan visual tidak dibuat tanpa baseline yang dapat dibandingkan.
- Detail dan urutan tindak lanjut: `docs/audit-ui-2026-12-29.md`.

## 2026-12-27

### Pencarian frasa langsung Baqiyyah–Umar bin Harun

- Frasa «بقية عن عمر بن هارون», «بقية حدثنا عمر بن هارون», «بقية حدثني عمر بن هارون», dan «بقية عمر بن هارون» tidak menghasilkan kecocokan persis di korpus Shamela yang tersedia.
- Hasil pencarian longgar mengandung Baqiyyah → Umar bin Musa, bukan Umar bin Harun.
- Memisahkan jalur al-Syajari no. 1636 (Umar → Dharr → Khalid → 'Ubadah) dari no. 1617 (Umar → Tsaur → Khalid → Abu Umamah).
- Mencatat hasil di dokumen 14, 11, matriks, status, dan catatan perkembangan.

### Audit identitas Abu Humayd pada al-Syajari no. 1617

- Menguatkan identifikasi Ja'far sebagai Ja'far bin Ahmad bin Faris melalui perbandingan no. 1617, 1621, dan 1635.
- Mengonfirmasi keberadaan Abu Humayd al-Himsi/Ahmad al-Mughira dalam sumber-sumber lain, tetapi belum menghubungkannya dengan Umar bin Harun.
- Mencatat Abu Humayd al-Khurasani sebagai tokoh lain yang belum terkait dengan sanad ini.
- Menambahkan dokumen 15 dan memperbarui README, status, matriks, dokumen 12, dan catatan perkembangan.
- Kesimpulan: identitas Abu Humayd no. 1617 belum terverifikasi; tidak memindahkan ta'dil Ahmad al-Mughira.

### Audit pencarian Baqiyyah dari perawi bernama Umar

- Memeriksa langsung beberapa contoh Baqiyyah meriwayatkan dari Umar bin Musa, Umar al-Dimashqi, dan Umar bin Ja'tham.
- Memisahkan mereka dari Umar bin Harun al-Balkhi; belum ditemukan sanad eksplisit Baqiyyah dari Umar bin Harun.
- Mencatat hasil dan batas pencarian pada dokumen 14, status penelitian, dan catatan perkembangan.

### Audit hubungan Baqiyyah dan Umar bin Harun dalam kitab rijal

- Membaca daftar guru Baqiyyah dan daftar murid Umar bin Harun dalam *Tahdhib al-Kamal*.
- Mencatat bahwa keduanya tidak saling tercantum pada daftar yang diperiksa, dengan batasan bahwa daftar guru/murid tidak selalu lengkap.
- Mengutip penilaian al-Nasa'i tentang perbedaan lafaz periwayatan Baqiyyah serta kritik para naqqad terhadap Umar bin Harun.
- Menegaskan bahwa dugaan Umar sebagai perantara tersembunyi tetap belum terbukti.
- Menambahkan dokumen `research/hadis-malam-dua-hari-raya/14-audit-hubungan-baqiyyah-dan-umar-dalam-kitab-rijal.md`.

### Pembentukan kerangka penelitian bentuk bumi

- Membuat folder riset `research/pandangan-ulama-salaf-bentuk-bumi/`.
- Menyusun README, status dan checklist sembilan tahap, kerangka metodologi, inventaris hadis dan takhrij, dokumen pernyataan ulama tentang bumi datar/terbentang dan bumi bulat, analisis kritis, sintesis, catatan perkembangan, konteks chat baru, serta panduan perintah.
- Menetapkan Maktabah Syamilah melalui MCP Shamela sebagai sumber primer utama.
- Menetapkan kewajiban menampilkan penilaian hadis dengan atribusi kepada ulama yang menilainya.
- Menetapkan penelitian dua sisi dan larangan menganggap kesimpulan bumi datar atau bulat sebagai hasil sebelum bukti diverifikasi.
- Menetapkan pengujian khusus terhadap redaksi «بحذاء الكعبة» dan argumen rotasi bumi.
- Belum melakukan verifikasi substantif atas hadis atau perkataan ulama; seluruh tahap pengumpulan bukti masih terbuka.

# Changelog

Catatan perubahan proyek Artikel. Entri terbaru diletakkan paling atas.

## 2026-12-27

### Audit dan perbaikan artikel Fikih Salat Idul Fitri

- Mengoreksi kutipan hadis malam hari raya berdasarkan redaksi primer *Sunan Ibnu Majah* no. 1782; mengganti redaksi populer yang sebelumnya keliru dinisbatkan kepada Ibnu Majah.
- Menambahkan sanad lengkap, terjemahan, tautan langsung ke halaman hadis, dan catatan bahwa sanadnya dinilai lemah karena tadlis Baqiyyah.
- Memisahkan fungsi *Jawahir ad-Durar* sebagai rujukan pendukung pembahasan kualitas hadis, bukan sumber primer redaksi hadis.
- Memperbaiki uraian takbir muqayyad dengan menyebutkan perbedaan pendapat dalam mazhab Syafi'i mengenai Idul Fitri, berdasarkan *Al-Majmu'*, jilid 5, halaman 32.
- Menghapus klaim bahwa takbir bersama-sama lebih kuat kesunahannya karena belum didukung rujukan yang diperiksa.
- Memperbaiki tautan masbuq pada *Al-Minhaj al-Qawim* dari halaman 197 menjadi halaman 193 dan menambahkan rujukan silang *Busyra al-Karim*, halaman 425.
- Mengalihkan rujukan kesunahan hari raya ke *Busyra al-Karim*, halaman 423, serta tata cara takbir salat ke halaman 424.
- Menghapus rujukan *Busyra al-Karim* halaman 380 karena ternyata membahas jamak salat sebab sakit, bukan waktu dan tempat salat Id.
- Menunda uraian waktu/tempat salat Id dan khutbah hari raya sampai rujukan halaman yang tepat dapat diverifikasi.
- Memperbarui deskripsi artikel di `articles/index.json`.

### Publikasi artikel Fikih Salat Idul Fitri

- Menambahkan artikel “Fikih Salat Idul Fitri” ke koleksi Keislaman dengan kategori **Fikih**.
- Menempatkan naskah pada `articles/fikih-salat-idul-fitri.md` dan mendaftarkannya pada `articles/index.json`.
- Merapikan ejaan, struktur, dan keterbacaan naskah yang bersumber dari Telegraph.

## 2026-12-27 (pembaruan kategori)

- Mengubah kategori artikel “Sanad Ambigu dalam Riwayat Amr bin Syu'aib dari Ayahnya, dari Kakeknya” menjadi **Hadis**. Kategori pada halaman artikel dan daftar artikel diselaraskan. Kategori bersifat dinamis dari data artikel, sehingga kategori Hadis otomatis muncul pada navigasi kategori.

## 2026-12-27

### Publikasi artikel sanad ambigu

- Menambahkan artikel “Sanad Ambigu dalam Riwayat Amr bin Syu'aib dari Ayahnya, dari Kakeknya” ke koleksi Keislaman.
- Menempatkan naskah pada `articles/sanad-ambigu-amr-bin-syu-aib.md` dan mendaftarkannya pada `articles/index.json`.
- Menambahkan tautan langsung ke sumber pada setiap kutipan Arab dari Adz-Dzahabi, dengan rujukan *Tarikh al-Islam*, juz 7, hlm. 255.
- Menambahkan tautan biografi Amr bin Syu'aib di Maktabah Syamilah.
- Menjelaskan bahwa dugaan Adz-Dzahabi mengenai wafatnya Muhammad dan pengasuhan Syu'aib ditandai sebagai dugaan, bukan kepastian sejarah.

# Changelog

Catatan perubahan proyek Artikel. Entri terbaru diletakkan paling atas.

## 2026-12-26

### Perbaikan cache beranda

- Menaikkan versi cache JavaScript menjadi `app.js?v=5` setelah penghapusan label beranda agar browser mengambil kode terbaru, bukan salinan `v=4` yang tersimpan.

### Penyederhanaan label beranda

- Menghapus label kecil “Ruang Baca dan Dokumentasi”, “Jelajahi”, dan “Koleksi Tulisan”; judul bagian Kategori dan Semua Artikel tetap dipertahankan.
- Menghilangkan pengulangan frasa “Ruang baca dan dokumentasi” pada footer; footer kini hanya menampilkan nama situs.

### Penyederhanaan beranda

- Merampingkan beranda menjadi tiga bagian utama: pengenalan situs, kategori, dan daftar seluruh artikel.
- Menghapus bagian artikel pilihan, tulisan terbaru yang dibatasi, serta indeks koleksi dari beranda.
- Menampilkan seluruh kategori yang tersedia secara dinamis dari `articles/index.json` sebagai tautan ke halaman kategori.
- Menampilkan semua judul artikel sebagai tautan langsung, diurutkan dari tanggal terbaru; tanpa deskripsi, tanggal, atau kartu.
- Mempertahankan halaman kategori, Tentang, dropdown navigasi, dan pembaca artikel.
- Menaikkan versi cache aset menjadi `style.css?v=4` dan `app.js?v=4`.

### Transisi antarhalaman

- Menambahkan animasi masuk berupa fade dan slide vertikal 10 piksel dengan durasi 220 ms saat berpindah antara landing page, halaman kategori, Tentang, dan pembaca artikel.
- Menerapkan animasi yang sama saat berpindah dari satu artikel ke artikel lain.
- Menggunakan CSS animation pada opacity dan transform tanpa pustaka tambahan.
- Menghormati preferensi sistem `prefers-reduced-motion` dengan menonaktifkan animasi bila pengguna meminta pengurangan gerakan.
- Menaikkan versi cache aset menjadi `style.css?v=3` dan `app.js?v=3`.

### Landing page dan navigasi utama

- Mengubah halaman awal dari tampilan pembaca artikel menjadi landing page.
- Menyederhanakan header menjadi Beranda, Kategori, dan Tentang.
- Membuat dropdown kategori secara dinamis berdasarkan metadata dalam `articles/index.json`, termasuk jumlah artikel per kategori.
- Membatasi tinggi dropdown kategori dan mengaktifkan scroll untuk daftar panjang.
- Menambahkan halaman kategori dan halaman Tentang berbasis hash route.
- Menambahkan bagian pengenalan, artikel pilihan, tulisan terbaru, indeks kategori/koleksi, dan footer.
- Memindahkan pencarian ke sidebar pembaca agar header tetap minimal.
- Mempertahankan pembaca Markdown, daftar isi, metadata, navigasi antarartikel, dan tautan artikel berbasis ID.
- Menambahkan gaya landing page yang responsif dan menghindari kartu besar.
- Menaikkan versi query aset CSS dan JavaScript untuk menghindari cache lama.
- Menyelaraskan teks fallback, pesan kesalahan, judul situs default, dan jalur indeks default dengan katalog gabungan `articles/index.json`.

### Validasi

- Indeks terbaru memuat delapan artikel dan seluruh berkas Markdown yang dirujuk tersedia di repository.
- Struktur HTML dan sintaks JavaScript diperiksa melalui kode terbaru.
- Pemeriksaan visual lintas perangkat masih perlu dilakukan.
- Belum ada klaim bahwa seluruh perilaku sudah lolos pengujian browser.

### Dokumentasi kesinambungan proyek

- Menambahkan `PROJECT_CONTEXT.md`, `ROADMAP.md`, `CHANGELOG.md`, dan `SESSION_NOTES.md`.
- Mencatat keputusan landing page, navigasi minimal, dan dropdown kategori dinamis.

### Lanjutan audit identitas Abu Humayd pada sanad al-Syajari no. 1617

- Membaca *Juz' min Hadith Ibn Shahin* hlm. 351 no. 17 dan memastikan kemiripan nama Muhammad bin Harun bin Humayd tidak membuktikan hubungan Baqiyyah dengan Umar bin Harun.
- Menemukan dalam *Tarikh Dimashq* 30/333 bahwa Ja'far bin Ahmad bin Faris al-Asbahani meriwayatkan dari Ahmad bin Abi Humayd al-Aydhaji.
- Memisahkan Ahmad bin Abi Humayd al-Aydhaji dari kunyah «أبو حميد» pada sanad al-Syajari no. 1617.
- Memperbarui dokumen 15, checklist status penelitian, catatan perkembangan, dan SESSION_NOTES.md.
- Kesimpulan tetap: identitas Abu Humayd no. 1617 belum terverifikasi; tidak ada perubahan pada derajat hadis atau kesimpulan tentang dugaan tadlis Baqiyyah.

- Pemeriksaan *Tarikh Asbahan* Abu Nu'aym 1/74 menguatkan hubungan Ja'far bin Ahmad bin Faris sebagai guru Abdullah bin Muhammad bin Ja'far pada sanad al-Syajari.
- Pencarian Abu Humayd dalam kitab yang sama hanya menemukan perawi dari Thaif yang tidak terkait dengan sanad yang diteliti.
- Memperbarui dokumen 15, status penelitian, catatan perkembangan, dan SESSION_NOTES.md. Identitas Abu Humayd no. 1617 tetap belum terverifikasi.

- Membaca *Syu'ab al-Iman* 3/264, *Tahdhib al-Kamal* 1/472–473, dan *Tabaqat al-Muhaddithin* 4/208 untuk menguji kandidat Abu Humayd al-Himsi.
- Catatan tahqiq *Syu'ab al-Iman* mengidentifikasi Abu Humayd dalam sanad lain sebagai Ahmad bin Muhammad bin al-Mughira bin Sinan al-Himsi/al-'Awahi.
- Daftar guru Ahmad al-Mughira dalam *Tahdhib al-Kamal* tidak mencantumkan Umar bin Harun. Penyamaan kandidat ini dengan Abu Humayd no. 1617 belum terbukti.
- Dokumen 15, status penelitian, catatan perkembangan, dan SESSION_NOTES.md diperbarui.

- Membuat dokumen 16 untuk audit jalur al-Isfahani no. 373.
- Memeriksa *Mizan al-I'tidal* 4/182, *Su'alat al-Hakim li al-Daraqutni* hlm. 157, dan *Lisan al-Mizan* 8/153–154. Ditemukan kritik «متروك» terhadap al-Mundhir al-Qabusi; Ibn Hajar menganggapnya kemungkinan orang yang sama dengan al-Mundhir bin Muhammad bin al-Mundhir pada sanad no. 373.
- Menemukan varian nama «أحمد بن محمد بن عثمان الصيدلاني الكوفي» dalam *al-Tawalat* 2/656; al-Targhib no. 373 menulis «أحمد بن محمد عثمان», sehingga identitas belum dipastikan dan status rijalnya belum ditemukan. Mengidentifikasi Ahmad bin Musa al-Asadi sebagai Ahmad bin Musa bin Ishaq al-Himar al-Asadi al-Kufi melalui *al-Ansab*, *Syu'ab al-Iman*, dan *Su'alat al-Hakim*; al-Daraqutni menilainya «صدوق».
- Kesimpulan J-06: sangat lemah sebagai jalur mandiri karena al-Mundhir dan Umar bin Harun memiliki kritik sangat keras. Tidak menjadi penguat kuat bagi jalur Ibn Majah.
- Memperbarui README penelitian, matriks sanad, status, catatan perkembangan, SESSION_NOTES.md, dan CHANGELOG.md.


## 2026-12-28

### Pembentukan penelitian fakta biografi al-Bushiri
- Membuat folder `research/fakta-biografi-al-bushiri/` sebagai proyek penelitian mandiri.
- Menambahkan README, status/checklist, inventaris sumber awal, agenda pemeriksaan keilmuan, catatan perkembangan, konteks chat baru, dan panduan perintah.
- Mencatat temuan awal dari Ibn Shakir al-Kutubi, *Fawat al-Wafayat* 3/362 dst.; al-Safadi, *al-Wafi bi al-Wafayat* 3/88–92; dan al-Dhahabi, *Mu'jam al-Shuyukh al-Kabir* 1/113.
- Temuan awal menguatkan reputasi al-Bushiri صاحب البردة sebagai penyair/adib dan penulis; belum membuktikan atau menafikan statusnya sebagai ulama spesialis.
- Menetapkan batas penelitian: tidak menjadikan kritik 'Alawi al-Saqqaf sebagai dasar biografi; memisahkan Muhammad bin Sa'id صاحب البردة dari Ahmad bin Abi Bakr البوصيري صاحب مصباح الزجاجة.
- Langkah berikutnya: menelusuri *al-Badr al-Safir* al-Adfuwi, guru, murid, sama'at/ijazah, periwayatan, aktivitas pengajaran, dan karya non-puitis.


## 2026-12-28

### Lanjutan penelitian fakta biografi al-Bushiri
- Membaca entri no. 402 dalam al-Badr al-Safir karya al-Adfuwi, jilid 2, hlm. 784–794; menambahkan tautan halaman Shamela dan kutipan Arab.
- Menguatkan tanggal lahir 608 H dan wafat 695 H melalui al-Adfuwi dan al-Suyuti, Husn al-Muhadarah 1/570.
- Membaca penyebutan Burdah dalam al-Durar al-Kaminah Ibn Hajar 3/333, 4/43, dan 4/472; mencatat bahwa sama'/hadath di konteks itu adalah transmisi qasidah, bukan hadis Nabi.
- Membedakan ijazah qasidah yang disebut al-Adfuwi dari ijazah hadis; tidak menyimpulkan al-Bushiri muhaddits dari transmisi Burdah.
- Memperbarui inventaris sumber, checklist, analisis keilmuan, konteks chat baru, dan catatan perkembangan.
- Kesimpulan tetap sementara: reputasi sebagai penyair/adib dan jaringan transmisi sastra terbukti; status faqih/muhaddits spesialis belum terbukti maupun tertolak.


### Audit lanjutan biografi al-Bushiri
- Membaca berurutan entri al-Bushiri dalam Fawat al-Wafayat 3/362–369 dan al-Wafi bi al-Wafayat 3/88–93.
- Memperluas rentang rujukan al-Wafi menjadi 3/88–93. Al-Safadi 3/93 memperkirakan wafat sekitar 696/697 H dengan redaksi «وأظن», sedangkan al-Adfuwi dan al-Suyuti menyebut 695 H.
- Mencatat perbedaan tanggal wafat sebagai khilaf sumber, bukan menghapus salah satu riwayat.
- Mempertegas bahwa riwayat Abu Hayyan tentang al-Bushiri berkaitan dengan transmisi syair, bukan periwayatan hadis Nabi.


## 2026-12-28 — Audit homonim al-Busiri dalam sanad

- Menambahkan `research/fakta-biografi-al-bushiri/03-tahqiq-nama-al-bushiri-dalam-sanad.md`.
- Memisahkan Abu al-Qasim Hibatullah bin Ali bin Mas'ud al-Ansari al-Busiri (w. 599 H) dari Muhammad bin Sa'id al-Bushiri صاحب البردة (lahir 608 H).
- Memeriksa *Tabaqat al-Syafi'iyyah* 1/43, *Mu'jam al-Shuyukh* al-Dhahabi 1/106 dan 1/114, *Tarikh al-Islam* 52/244, *Tadhkirat al-Huffaz* 4/188, serta *al-Nujum al-Zahirah* 6/182.
- Menetapkan bahwa «أصحاب البوصيري» dalam biografi ahli hadis yang diperiksa adalah jaringan periwayatan tokoh lebih awal; bukan bukti bahwa pengarang Burdah menjadi guru hadis.
- Memperbarui checklist, pemeriksaan keilmuan, README, catatan perkembangan, dan konteks chat.


## 2026-12-28

### Audit langsung al-Badr al-Safir dan kontrol homonim internal
- Membaca entri 402 al-Bushiri pada al-Badr al-Safir 2/784–785 dan 2/794 melalui MCP Shamela.
- Mencatat nama lengkap, asal, tempat tumbuh, aktivitas, kelahiran Selasa awal Syawal 608 H, dan wafat 695 H.
- Memastikan redaksi «أنشدني البوصيري إجازة» adalah ijazah transmisi syair, bukan ijazah hadis.
- Memeriksa hasil pencarian «البوصيري» dalam kitab yang sama; penyebutan sebagai guru hadis pada biografi orang yang wafat 502 H dan lahir 557/558 H merujuk kepada tokoh lain, bukan penyair Burdah yang lahir 608 H.
- Menambahkan dokumen 04 tahqiq biografi al-Adfuwi dan memperbarui status, catatan perkembangan, konteks chat baru, README, serta dokumen kontrol homonim.


## 2026-12-28

### Audit al-Maqrizi dan homonim nama lengkap al-Bushiri
- Membaca al-Maqrizi, *al-Muqaffa al-Kabir* 5/352–353 untuk entri «البوصيري صاحب البردة».
- Mencatat perbedaan tempat lahir (Bahsyim menurut al-Adfuwi/al-Safadi; Dallash menurut al-Maqrizi) dan tiga pendapat tahun lahir menurut al-Maqrizi (608/609/610 H).
- Mencatat pekerjaan penulisan diwan/administrasi dan wafat 695 H.
- Memisahkan perawi bernama serupa, Abu Salim al-Juludi dan Abu Ishaq al-Ansari al-Harrani, dari penyair Burdah.
- Menambahkan dokumen 05-audit-al-maqrizi-dan-homonim-nama.md dan memperbarui status, catatan perkembangan, konteks chat baru, README, serta SESSION_NOTES.


## 2026-12-28

### Audit guru dan jaringan transmisi al-Bushiri
- Membaca langsung al-Adfuwi, al-Safadi, Ibn Shakir, dan al-Dhahabi untuk mengidentifikasi apakah ada guru fikih/hadis/qiraat al-Bushiri yang disebut eksplisit.
- Mengidentifikasi jalur transmisi syair melalui Sadr al-Din al-Maydomi, Abu Hayyan, dan Qadi Tripoli Ahmad bin Abi Bakr; tidak mengubahnya menjadi sanad hadis atau daftar guru al-Bushiri.
- Menguji penyebutan «البوصيري» sebagai guru hadis dalam entri lain al-Adfuwi dan memisahkan homonim/jaringan perawi lebih awal.
- Menambahkan dokumen 06-audit-guru-dan-jaringan-transmisi.md dan memperbarui README, status, catatan perkembangan, konteks chat baru, serta SESSION_NOTES.


## 2026-12-28

### Tahqiq al-Suyuti dalam Husn al-Muhadarah
- Membaca entri al-Bushiri dalam *Husn al-Muhadarah* 1/570 dan mencatat keterangan tempat lahir Dallash, Selasa awal Syawal 608 H, keunggulan syair, dan wafat 695 H.
- Membandingkan riwayat tempat lahir Bahsyim (al-Adfuwi/Abu Hayyan melalui al-Safadi) dengan Dallash (al-Maqrizi/al-Suyuti); perbedaan tetap terbuka.
- Menambahkan dokumen 07-tahqiq-al-suyuti-husn-al-muhadarah.md dan memperbarui README, status, catatan perkembangan, konteks chat baru, serta SESSION_NOTES.


## 2026-12-28 — Audit tempat lahir dan pengajaran Al-Qur'an al-Bushiri
- Membaca laporan Abu Hayyan yang dinukil al-Safadi, *al-Wafi* 3/92–93, tentang kelahiran di Bahsyim.
- Membandingkan dengan al-Maqrizi dan al-Suyuti yang menyebut Dallash; pertentangan tetap terbuka dan independensi sumber belum dipastikan.
- Menguji klaim pengajaran Al-Qur'an kepada anak-anak melalui pencarian Shamela dan pemeriksaan sumber biografi; belum ditemukan bukti yang mengidentifikasi Muhammad bin Sa'id صاحب البردة sebagai pengajar.
- Belum ditemukan karya non-puitis yang dapat diatribusikan secara aman kepadanya.
- Menambahkan dokumen 08 dan memperbarui status, catatan perkembangan, README, dan konteks sesi.


## 2026-12-28 — Audit *Masalik al-Absar* dan relasi Abu Hayyan
- Membaca entri al-Bushiri dalam *Masalik al-Absar* 18/232–235; menguatkan status penyair, pujian nabawi, dan pegawai diwan.
- Memisahkan catatan kaki editor tentang Bahsyim dari redaksi utama al-Umari.
- Memeriksa daftar Abu Hayyan dan memastikan al-Bushiri masuk kelompok sastrawan yang darinya Abu Hayyan menulis/mengambil bahan, bukan daftar guru hadis.
- Menandai penyebutan singkat «البوصيري» dalam biografi Ibn Dihya sebagai ambigu, tidak digunakan untuk atribusi kepada penyair Burdah.
- Menambahkan dokumen 09 dan memperbarui status, catatan perkembangan, README, serta konteks sesi.


## 2026-12-28 — Audit jaringan hadis dan sama' Burdah al-Bushiri
- Memeriksa Ibn al-Dafufi dalam *al-Wafi* 7/107, *Tarikh al-Islam* 52/244, *al-Muqtafi* 3/288, dan *al-Manhal al-Safi* 1/375.
- Menemukan redaksi «من أصحاب البوصيري» dalam biografi perawi hadis yang lahir 620 H; kronologi mengaitkan jaringan tersebut dengan Muhammad bin Sa'id atau lingkaran yang dinisbatkan kepadanya, bukan Hibatullah al-Busiri yang wafat 598/599 H.
- Memperjelas bahwa redaksi tersebut belum membuktikan periwayatan hadis langsung dari Muhammad bin Sa'id. Al-Barzali tidak menyebut al-Bushiri secara langsung dalam daftar guru Ibn al-Dafufi.
- Mengonfirmasi tiga bukti sama' langsung Burdah dari al-Bushiri dalam *al-Durar al-Kaminah* 3/333, 4/43, dan 4/472. Ini transmisi puisi, bukan hadis Nabi.
- Menambahkan dokumen 10 dan memperbarui dokumen 06, status, catatan perkembangan, konteks chat baru, README, serta SESSION_NOTES.


## 2026-12-28 — Koreksi identifikasi «أصحاب البوصيري»
- Mencabut inferensi sebelumnya yang mengaitkan jaringan «أصحاب البوصيري» dalam biografi Ibn al-Dafuwi dengan Muhammad bin Sa'id صاحب البردة.
- Membaca *Tadhkirat al-Huffaz* 4/188: https://shamela.ws/book/1583/982; al-Dhahabi menyebut Abu Isa Abdullah bin Abd al-Wahid sebagai «خاتمة أصحاب البوصيري» dalam konteks huffaz.
- Membaca *Tabaqat al-Shafi'iyyah al-Kubra* 1/43–44: https://shamela.ws/book/6739/39–40; sanad hadis eksplisit melalui Hibatullah bin Ali al-Busiri.
- Memperbaiki inferensi kronologi: Ibn al-Dafuwi (lahir 620 H) dapat menerima dari murid-murid Hibatullah yang masih hidup setelah wafat gurunya. Jadi frasa «أصحاب البوصيري» sangat mungkin merujuk murid Hibatullah, bukan Muhammad bin Sa'id.
- Memperbarui dokumen 06, 10, checklist, catatan perkembangan, konteks chat baru, README, dan SESSION_NOTES.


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

## 2026-12-29 — Pembenahan identitas dan dokumentasi situs

- Menyeragamkan deskripsi situs sebagai kumpulan tulisan keislaman dan dokumentasi teknis; nama koleksi **Tutorial** tetap dipertahankan.
- Menghapus penyebutan identitas lama “Arsip Tutorial” dari antarmuka, komentar stylesheet, dan dokumentasi yang diperiksa.
- Memperbarui README agar menjelaskan lokasi konten dan indeks yang benar.
- Memperbaiki panduan penambahan dokumen agar menggunakan `articles/index.json`, bukan `docs/index.json`, serta menjelaskan pemisahan folder `articles/` dan `docs/`.
- Menyeragamkan metadata penulis pada artikel Adab Menuntut Ilmu dan dokumentasi MCP Shamela.
- Audit ini belum mencakup pengujian visual langsung di browser; validasi fungsional dan audit menyeluruh metadata masih menjadi pekerjaan berikutnya.

### Konsistensi metadata artikel

- Menambahkan frontmatter pada artikel Nama Adalah Doa yang sebelumnya hanya mengandalkan metadata indeks.
- Menyelaraskan metadata deskripsi antara indeks dan frontmatter pada dokumen yang diperiksa.
- Melengkapi metadata penulis pada dua dokumentasi teknis yang sebelumnya belum mencantumkannya di frontmatter.
- Memperbarui `PROJECT_CONTEXT.md` agar identitas situs konsisten dengan koleksi Keislaman dan Tutorial.

## 2026-12-29 — Audit teknis aplikasi dan aset

- Mengubah rute ID artikel yang tidak dikenal agar menampilkan pesan **Artikel Tidak Ditemukan**, bukan diam-diam membuka artikel pertama.
- Mengubah kegagalan pengambilan berkas Markdown agar menampilkan pesan kesalahan yang sebenarnya, bukan mengalihkan pembaca ke artikel pertama.
- Menambahkan pemeriksaan skema URL pada tautan dan gambar Markdown untuk menolak skema berbahaya seperti `javascript:`, `vbscript:`, dan `file:`.
- Memperbaiki contoh gambar pada `docs/panduan-memulai.md` yang sebelumnya menunjuk `assets/diagram.png` padahal berkas tersebut tidak tersedia.
- Memeriksa 12 entri katalog: seluruh ID dan jalur berkas unik, semua berkas ditemukan, dan metadata frontmatter yang diwajibkan cocok dengan `articles/index.json`.
- Pemeriksaan browser langsung belum dilakukan; validasi visual dan interaksi nyata masih tertunda.

- Memperbarui `ROADMAP.md`: mencatat fondasi pengalaman membaca dan pencarian sidebar yang ternyata sudah diimplementasikan, tetapi masih menunggu audit/validasi.

- Memperbaiki tampilan kegagalan inisialisasi katalog agar pesan error terlihat ketika `articles/index.json` gagal dimuat atau tidak dapat diproses.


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


## 2026-12-29 — Penghapusan sidebar pembaca artikel

- Sidebar daftar artikel, pencarian sidebar, backdrop, serta tombol toggle mobile dihapus dari HTML, CSS, dan JavaScript.
- Halaman pembaca kini menggunakan area konten utama tanpa kolom navigasi samping.
- Eksplorasi artikel dilakukan melalui Beranda dan halaman kategori; navigasi artikel sebelumnya/berikutnya tetap dipertahankan.
- Dokumentasi konteks dan roadmap diselaraskan dengan keputusan desain terbaru.
- Belum dilakukan uji browser langsung setelah perubahan ini.

**Koreksi catatan historis:** entri audit sebelumnya yang menyebut sidebar/pencarian sidebar sebagai fitur aktif merekam kondisi kode pada saat itu, bukan keputusan desain final. Keputusan terbaru pada 2026-12-29 menggantinya: sidebar dihapus seluruhnya.


## 2026-12-29 — Verifikasi deployment pembenahan UI

- GitHub Pages kini menyajikan referensi aset `style.css?v=6` dan `app.js?v=7` pada HTML publik.
- Isi stylesheet publik memuat batas prosa 780px dan target sentuh navigasi 44px; JavaScript publik memuat helper RTL teks Arab dan pembaruan status navigasi aktif.
- Pemeriksaan katalog ulang menemukan 12 artikel dengan ID dan path unik; metadata index dan frontmatter konsisten pada field wajib yang diperiksa.
- Screenshot otomatis berhasil dibuat pada viewport 390px dan 1440px, tetapi URL gambar tidak dapat dibuka untuk inspeksi visual pada sesi ini. Status validasi visual tetap terbuka.
- Tidak ada perubahan kode aplikasi pada langkah verifikasi ini.

## 2026-12-29 — Perbaikan navigasi artikel pada ponsel

- Memperbaiki footer navigasi artikel yang membuat kartu Sebelumnya/Selanjutnya menyempit dan memecah judul secara berlebihan.
- Kolom footer kini memiliki pembagian flex seimbang; kartu memakai lebar penuh.
- Pada layar <=600px, kedua kartu ditampilkan bertumpuk vertikal agar judul lebih mudah dibaca.
- Cache stylesheet dinaikkan menjadi `style.css?v=8`.
- Menunggu verifikasi deployment dan screenshot ulang dari pengguna.

## 2026-12-29 — Konsolidasi stylesheet

- Memindahkan aturan penyegaran halaman artikel ke selector dasar dan breakpoint responsif utama.
- Menghapus dua blok override akhir yang sebelumnya menimpa aturan `.main-content`, `.article-wrapper`, `.article-header`, `.article-title`, `.toc-container`, `.markdown-body`, header, dan navigasi.
- Menyatukan aturan responsif artikel, header, TOC, tipografi, serta navigasi artikel pada breakpoint utama.
- Mempertahankan RTL Arab, navigasi aktif, dan kartu navigasi artikel mobile bertumpuk.
- Cache stylesheet dinaikkan menjadi `style.css?v=9`.
- Pemeriksaan kurung kurawal CSS seimbang; uji visual pascakonsolidasi masih diperlukan.- Koreksi akhir mempertahankan aturan navigasi header untuk viewport <=340px (commit `442c77ec0848f702a853fd1e0f510b843365f3a7`).
- Sumber `main/style.css` terverifikasi telah terkonsolidasi; GitHub Pages belum menyajikan referensi `style.css?v=9` pada pemeriksaan terakhir.


## 2026-12-29 — Pembentukan proyek penerjemahan معجزة القرآن

- Membuat proyek terpisah di research/terjemah-mujizat-al-quran-asy-syarawi/.
- Memverifikasi katalog Syamilah: معجزة القرآن, pengarang الشعراوي (author ID 17), book ID 1120; satu jilid dan 80 halaman menurut metadata.
- Mengambil daftar isi enam bagian dan page_id awal.
- Membuat README, status/checklist, identitas bibliografi, metode penerjemahan, peta teks, glosarium, catatan verifikasi, catatan perkembangan, konteks sesi baru, panduan perintah, dan folder terjemahan.
- Menandai data edisi/penerbit/editor sebagai belum diketahui; tidak mengarang bibliografi.
- Menegaskan objek penelitian adalah معجزة القرآن, bukan معجزات الرسول.
- Belum ada teks yang diterjemahkan. Tugas berikutnya membaca muqaddimah dan memulai terjemahan secara berurutan.


## 2026-12-29 — Penyelesaian draf terjemahan معجزة القرآن

- Menyelesaikan draf terjemahan seluruh teks Syamilah page_id 1–80 dalam enam berkas di research/terjemah-mujizat-al-quran-asy-syarawi/terjemahan/.
- Bagian terakhir والأرض مددنا وهي كرة diterjemahkan sampai page_id 79; page_id 80 berisi kolofon.
- Menandai pengulangan teks page_id 78–79 agar tidak diduplikasi tanpa catatan.
- Menemukan kolofon `مطابع المختار الإسلامي دار السلام`; identitas percetakan/penerbit/lokasi belum dipastikan.
- Memperbarui status, bibliografi, glosarium, catatan verifikasi, README proyek, konteks sesi, research/README.md, dan SESSION_NOTES.md.
- Status bergeser ke tahap verifikasi dan penyuntingan. Draf belum final.


## 2027-01-01 — Hirarki Artikel, Buku, dan Naskah

- Mengubah katalog dari daftar artikel menjadi daftar item dengan tipe `article`, `book`, dan `manuscript`.
- Menambahkan navigasi dan halaman indeks untuk Artikel, Buku, dan Naskah.
- Kategori tetap lintas jenis konten dan dapat dimiliki beberapa item.
- Menggabungkan enam entri pendahuluan/bagian terjemahan معجزة القرآن menjadi satu entri Buku dengan enam bagian di halaman buku.
- Bagian buku tidak lagi muncul sebagai entri tersendiri dalam daftar umum atau halaman kategori.
- Menambahkan gaya responsif untuk indeks jenis konten.
- Naskah belum memiliki item karena belum ada berkas naskah publik yang dipilih.
