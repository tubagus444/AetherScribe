# Verifikasi Panel Panduan tahap 1

Pengujian memakai Chromium dan impor **Lonceng Ketiga** di profil sementara.
Keenam tugas dimulai dari kolom pencarian Panduan dengan kueri yang sama.
Baseline direkam sebelum perubahan. Hasil sesudah perubahan diperiksa dari
urutan hasil, jawaban yang dibuka, dan fokus ketika kembali ke daftar.
[Audit awal](2026-12-07-audit-panduan-pengguna.md) · [Roadmap](../../../ROADMAP.md#panel-panduan-pengguna)

| Tugas dan kueri | Sebelum | Sesudah |
| --- | --- | --- |
| Membuat karakter · `buat karakter` | Hasil kosong | **Membuat karakter** menjelaskan pilihan kategori dan langkah menyimpan di Kamus Data. |
| Menyunting dengan `Magic Edit` | Tiga artikel utama terbuka termasuk Codex dan Buku Cerita | **Editor & Magic Edit** berada di urutan pertama. Satu pilihan membuka urutan memilih teks, menjalankan aksi, dan meninjau hasil. |
| Memilih alat · `Kontinuitas atau Janji Plot` | Hasil kosong | Jawaban membedakan tinjauan pola kemunculan dari pencatatan pengungkapan yang direncanakan. |
| Menghemat token · `hemat token` | Dua artikel utama dan satu fitur kecil. Bagian tips mandiri tidak dicari | **Menghemat token AI** merangkum seleksi, batas jawaban, konteks, dan opsi analisis lokal. Tips mandiri ikut dicari. |
| Memulihkan naskah · `restore` | Hasil kosong | **Cadangan dan pemulihan ruang kerja** membedakan snapshot bab, impor novel, dan penggantian ruang kerja. |
| Mengatur festival · `festival` | Dua artikel utama terbuka dan dua fitur kecil tampil | **Hari Libur & Festival Tahunan** muncul pertama dan membuka langkah khusus. |

## Cakupan teknis

- `npm run lint`, `npm run lint:strict`, dan `npm run lint:maintenance`
  lulus. Tiga berkas Vitest terkait lulus dengan **27 tes**. Suite Playwright
  terarah lulus dengan **13 tes**, termasuk lima jalur bantuan lama, tiga
  aksi modal beserta pengembalian fokus, dan draf Janji Plot. Percobaan
  awal menemukan urutan hasil festival yang keliru dan pemilih tombol
  penutup Ekspor yang tidak sesuai. Keduanya diperbaiki sebelum uji ulang.
- Pada build produksi, uji pengembalian fokus dan posisi hasil di bawah
  lipatan layar lulus pada 390 px gelap, 768 px terang, dan 1280 px gelap.
  Uji tersebut memakai reduced motion dan memeriksa lebar dokumen.
  Pengujian pembaca layar dan zoom khusus masih terbuka.
- Katalog utama mempertahankan 41 artikel lama dan menambahkan Catatan Novel,
  Moodboard Codex, serta Graf Jejaring Lore. Sebanyak 38 fitur kecil, 5 tips,
  9 pintasan dan gestur, 13 FAQ, serta informasi privasi masuk ke indeks lokal.
  Jawaban tugas memiliki tujuan sendiri. Tes memeriksa ID,
  induk bagian, cakupan tipe konten, dan peringkat istilah Indonesia/Inggris.
- Panel memakai daftar hasil ringkas dan membuka satu jawaban sekaligus.
  FAQ yang ditemukan langsung menampilkan jawabannya. Kembali mengembalikan
  kueri, fokus ke hasil yang dipilih, dan posisi daftar.
- Lensa Karakter mengarahkan ke Peta Kontinuitas dan menjelaskan cara membuka
  lensa dari peta kemunculan. Saran Entitas mengarahkan ke Kesehatan Codex dan
  menyebut tab tujuan. Lokakarya membuka berandanya sendiri. Nova dapat dicari
  dengan nama baru maupun Scribble.

## Build produksi dan offline

Build produksi berhasil. Ukuran chunk Panduan bertambah dari **86.091 byte**
pada build audit menjadi **95.582 byte** (**32,78 kB gzip** pada build baru).
Chromium dengan service worker diblokir tidak meminta chunk Panduan saat
masuk ke Editor. Pada profil terpisah, setelah service worker aktif, saya
memutus jaringan, memuat ulang Editor, membuka Panduan, mencari `restore`,
dan membaca artikel pemulihan ruang kerja.

Satu pengukuran lokal mencatat sekitar **525 ms** dari klik sampai kolom
pencarian tersedia dan **60 ms** dari pengisian kueri sampai hasil tampil.
Saat offline angkanya **538 ms** dan **83 ms**. Angka ini mencakup interaksi
Playwright. Belum ada baseline durasi dengan metode yang sama sehingga
angka tersebut memberi konteks untuk pengukuran berikutnya.

## Evaluasi penulis

### Bahasa tugas sehari-hari

Pemeriksaan lanjutan memakai sembilan kueri yang tidak memerlukan nama fitur.
Enam kueri semula kosong, dua sudah mencapai artikel yang sesuai, dan satu
membuka artikel Kalender secara umum. Istilah alternatif ditambahkan
berdasarkan hasil ini. Pencarian “mulai menulis novel” juga mendapat jawaban
singkat tentang memilih novel, membuka bab, dan mulai menulis.
Kesembilan kueri sekarang mendapat jawaban yang diharapkan sebagai hasil
pertama. Uji ulang lulus dengan 26 tes unit pencarian dan 5 tes Playwright
Panduan.

| Kueri | Hasil pertama sesudah penyesuaian |
| --- | --- |
| mulai menulis novel | Mulai menulis novel |
| buat tokoh baru | Membuat karakter |
| ubah kalimat | Editor & Magic Edit |
| tokoh lama tidak muncul | Peta Kontinuitas |
| mengingat petunjuk | Janji Plot |
| hemat biaya AI | Menghemat token AI |
| kembalikan naskah | Cadangan dan pemulihan ruang kerja |
| kembalikan versi bab | Riwayat Versi |
| perayaan tahunan | Hari Libur & Festival Tahunan |

### Uji dengan penulis

Pengujian otomatis menunjukkan hasil pertama untuk keenam kueri dan
memeriksa pemilihan jawaban serta fokus kembali. Pengujian ini belum mengukur
waktu yang diperlukan penulis untuk memahami langkah, salah pilih pertama
dalam penggunaan bebas, atau kelancaran menyelesaikan tugas sampai akhir di
fitur tujuan.

Penulis melaporkan berhasil menemukan yang dicari, dengan sedikit kesulitan
karena daftarnya cukup banyak. Tugas yang dicoba dan daftar yang menyulitkan
belum diketahui. Hasil ini mendukung mempertahankan tahap 1 sebagai titik
selesai sementara. Jika hambatan berulang, cek apakah terjadi saat menyisir
katalog kategori atau membaca hasil pencarian. Perbaikan dapat difokuskan
pada daftar yang bersangkutan.
