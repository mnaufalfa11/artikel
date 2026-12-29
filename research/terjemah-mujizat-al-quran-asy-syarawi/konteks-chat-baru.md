# Konteks untuk Percakapan Baru

Proyek ini menerjemahkan kitab معجزة القرآن karya Syaikh Muhammad Mutawalli asy-Sya‘rawi.

## Identitas
- Repository: https://github.com/mnaufalfa11/artikel
- Branch: main
- Folder: `research/terjemah-mujizat-al-quran-asy-syarawi/`
- Maktabah Syamilah book ID: 1120
- Author ID: 17 (الشعراوي)
- Satu jilid; 80 halaman menurut katalog.
- Teks tersedia dan dapat dibaca.
- Pada page_id 80 terdapat kolofon `مطابع المختار الإسلامي دار السلام`; identitas penerbit/lokasi belum dipastikan.

## Pembedaan wajib
Objeknya **معجزة القرآن**, bukan **معجزات الرسول**.

## Format wajib terjemahan
Setiap paragraf harus ditampilkan berpasangan:
1. Paragraf asli dalam bahasa Arab, disalin dari teks sumber Syamilah.
2. Terjemahan bahasa Indonesia tepat di bawah paragraf Arab tersebut.

Jangan pisahkan semua teks Arab ke satu bagian dan semua terjemahan ke bagian lain. Jangan membuat teks Arab melalui terjemahan balik. Pertahankan urutan dan batas paragraf sumber. Jika ada bacaan yang janggal atau diduga rusak OCR, jangan diam-diam memperbaikinya; catat masalahnya dan tandai untuk pemeriksaan.

## Posisi terakhir
- `terjemahan/00-muqaddimah.md` — page_id 1–3; sudah diubah ke format Arab–terjemahan berpasangan.
- `terjemahan/01-mujizat-al-quran.md` — page_id 4–21; teks Arab sumber per unit halaman sudah ditambahkan, diikuti terjemahan Indonesia. Penyelarasan paragraf satu-per-satu masih perlu dikerjakan.
- `terjemahan/02-syahadah-al-quran.md` — page_id 22–32; draf Indonesia tersedia, format dwibahasa belum diterapkan.
- `terjemahan/03-ayat-allah-di-bumi.md` — page_id 33–35; draf Indonesia tersedia, format dwibahasa belum diterapkan.
- `terjemahan/04-al-quran-dan-ilmu.md` — page_id 36–42; draf Indonesia tersedia, format dwibahasa belum diterapkan.
- `terjemahan/05-bumi-dihamparkan-dan-berbentuk-bulat.md` — page_id 43–80; draf Indonesia tersedia, format dwibahasa belum diterapkan.

Page_id 78–79 dalam teks Syamilah mengulang redaksi yang sudah muncul; pengulangan ditandai dan tidak diterjemahkan dua kali. Page_id 80 memuat kolofon.

## Tahap proyek sekarang
Penerjemahan draf bahasa Indonesia telah mencakup page_id 1–80. Format Arab–Indonesia sudah diterapkan pada pengantar dan teks Arab sumber per unit halaman sudah ditambahkan pada berkas bagian pertama. Pekerjaan berikutnya adalah menyelaraskan paragraf Arab dan Indonesia secara satu-per-satu pada berkas 01, kemudian mengonversi berkas 02–05. Setelah itu lakukan verifikasi:
- redaksi Syamilah yang janggal atau rusak OCR;
- identifikasi dan penyelarasan ayat Al-Qur’an;
- takhrij hadis dan nukilan yang dinisbatkan kepada ulama;
- klaim ilmiah (biologi, embriologi, fisika, astronomi);
- klaim sejarah dan statistik;
- konsistensi istilah, transliterasi, dan bahasa Indonesia;
- identitas percetakan/penerbit dari kolofon.

## Aturan melanjutkan
1. Baca README, status, metode, bibliografi, glosarium, catatan verifikasi, dan catatan perkembangan.
2. Gunakan MCP Maktabah Syamilah book_id 1120 untuk mengambil teks Arab asli.
3. Jangan menganggap pernyataan pengarang sebagai fakta ilmiah/historis yang telah terverifikasi.
4. Pisahkan teks pengarang, ayat, hadis, kutipan, dan komentar penerjemah.
5. Jangan membetulkan teks Arab yang rusak secara diam-diam.
6. Perbarui catatan verifikasi dan checklist setelah setiap tahap audit.
7. Jangan menyebut naskah final sebelum audit paragraf, rujukan, atribusi, dan penyuntingan selesai.

## Langkah berikutnya
Selesaikan penyelarasan paragraf Arab dan terjemahan pada `terjemahan/01-mujizat-al-quran.md` (page_id 4–21). Lanjutkan berurutan ke berkas 02–05. Setelah format semua berkas seragam, lakukan audit rujukan Al-Qur’an, takhrij hadis dan nukilan, audit klaim ilmiah/sejarah, lalu penyuntingan bahasa akhir.
