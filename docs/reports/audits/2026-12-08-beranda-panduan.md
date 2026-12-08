# Verifikasi penyempurnaan beranda Panduan

Beranda menampilkan lima kategori dengan ikon dan contoh topik. **Mulai menulis novel** membuka jawaban yang sudah ada. **Lihat semua topik** membuka indeks dari samping judul kategori pada panel lebar dan dari bawah kartu pada panel sempit. Empat referensi tampil sebagai daftar ringkas. Atlas, Peta Relasi, dan Graf Lore tetap dikelompokkan bersama topik Dunia & Codex.

- **Pemeriksaan kode.** Lint, strict, dan maintenance lulus. Vitest meluluskan 29 tes pencarian dan sesi Panduan.
- **Chromium.** 14 skenario Panduan lulus, termasuk akses **Mulai menulis novel** lewat keyboard, pemulihan fokus dari indeks dan referensi, pencarian, bantuan kontekstual, dan kategori pada ukuran teks CSS 200%.
- **Tampilan.** Proyek contoh diperiksa pada lebar 320, 390, 768, 1280, dan 1672 px. Grid beralih ke satu kolom pada tiga ukuran tersempit dengan konfigurasi sidebar yang diuji. Beranda dapat digulir secara vertikal dan muat tanpa gulir horizontal. Sampel kontras teks pada deskripsi, akses memulai, dan indeks berada antara 5,71:1 dan 8,88:1 pada kedua tema.

Pemeriksaan pembaca layar dan pembesaran melalui menu zoom peramban masih terbuka.

## Alur Analisis & Naskah dan Janji Plot

Kategori menampilkan ikon di judul dan menerangkan kegunaan Peta Kontinuitas, Gaya Prosa, serta Janji Plot. Lokasi Timeline Cerita tetap terlihat karena fitur itu dibuka dari Dunia & Lore. Artikel Janji Plot memakai tiga judul langkah untuk contoh Raka, diikuti tombol membuka fitur bagi pembaca yang datang dari daftar atau pencarian. Tips dan pertanyaan umum tampil setelah langkah.

Pemeriksaan visual di Chromium dengan proyek contoh mencakup desktop terang 1440 px, ponsel gelap 390 px, serta ponsel terang 320 px. Artikel muat tanpa gulir horizontal pada ketiga lebar. Pencarian mengenali judul langkah dan pertanyaan contoh “Apa isi surat ibu Raka?”. Tiga pemeriksaan lint dan 31 tes unit lulus.

Rangkaian Panduan dan Janji Plot lulus 19 skenario Chromium. Uji baru membuka artikel dari kategori dalam tema gelap, memeriksa urutan tombol dan FAQ, serta memulihkan fokus saat kembali. Uji bantuan kontekstual memeriksa isian formulir setelah kembali dari artikel. Pada putaran awal, pemilih kategori di tes juga menemukan tombol sidebar yang bernama sama. Pemilih dibatasi ke bagian Telusuri topik sebelum seluruh rangkaian dijalankan ulang.
