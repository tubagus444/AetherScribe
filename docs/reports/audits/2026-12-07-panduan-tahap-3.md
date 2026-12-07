# Tahap 3 — Rancangan UI/UX Panduan AetherScribe

## Konsep final

**Satu panel Panduan, satu area baca.** Dari footer, penulis melihat pencarian, lima kategori yang sudah ada, **Semua topik**, dan referensi. Memilih kategori menampilkan daftar judulnya. Memilih judul menampilkan satu artikel. Mengetik menampilkan hasil dari seluruh Panduan, dan memilih hasil membuka satu jawaban. Kelima tautan **Cara menggunakan** dari fitur langsung membuka topiknya. Setiap tampilan punya satu tujuan kembali yang terlihat dan dapat diprediksi.

Rancangan ini merinci opsi Tahap 2 bila hambatan memang ada pada penelusuran katalog. Persetujuan untuk merancang memberi ruang untuk menilai konsep ini. Kebutuhan merilisnya masih bergantung pada apakah keluhan daftar panjang berasal dari katalog tanpa kueri atau dari hasil pencarian. Alias, ranking, dan jawaban Tahap 1 menjadi baseline. Ikon bantuan baru, riwayat, bookmark, dan tutorial interaktif berada di luar cakupan desain ini. [Review Tahap 2](2026-12-07-panduan-tahap-2.md#konsep-cakupan-dan-prioritas) · [Baseline Tahap 1](2026-12-07-panduan-tahap-1.md)

## Arsitektur informasi

| Tampilan | Isi dan jalur ke berikutnya | Alasan |
| --- | --- | --- |
| **Panduan Pengguna** | Kolom **Cari di Panduan**, **Telusuri topik**, lalu **Referensi**. Lima pilihan kategori memakai nama **Menulis & Editor**, **Dunia & Codex**, **Analisis & Konsistensi**, **AI & Asisten**, dan **Progres, Data & Ekspor**. **Semua topik** ada di kelompok telusur. | Mengganti katalog panjang dengan pilihan yang dapat dipindai. Memakai kelompok yang sudah ada agar perubahan layout dapat dinilai tanpa sekaligus memindahkan artikel. |
| **Daftar kategori** | Judul kategori dan daftar artikel sesuai urutan katalog yang ada. Baris berisi judul, serta lokasi singkat bila dua topik mudah tertukar. Memilih baris membuka artikel. | Penulis bisa membaca nama fitur sebelum membuka isinya. Lokasi kontrol tetap merujuk UI aktual meskipun kategori baca berbeda. |
| **Semua topik** | Indeks 44 judul artikel, dikelompokkan menurut lima kategori. Di bawahnya tersedia akses ke referensi yang sama seperti di tampilan awal. FAQ dan jawaban tugas tetap tersedia di artikel terkait serta melalui pencarian. | Pengguna yang terbiasa memindai seluruh katalog tetap punya jalur tersebut. Deskripsi, FAQ, dan isi artikel dimuat dalam area baca ketika dipilih. |
| **Referensi** | **Fitur kecil** membuka 38 judul dengan lokasi dan hubungan induk yang sudah ada. **Tips efisiensi & token** membuka lima judul tip. **Pintasan & gestur** menampilkan sembilan entri dengan tombol/gestur dan fungsinya. **Privasi & data** langsung membuka isi rujukan privasi. | Materi dengan bentuk berbeda tetap mudah ditemukan tanpa menumpuk di halaman awal. Pintasan singkat bisa dibaca sekaligus. |
| **Hasil pencarian** | Daftar berurutan berisi judul, lokasi atau jenis yang membantu membedakan, dan satu cuplikan. Satu pilihan membuka artikel, FAQ, jawaban tugas, fitur kecil, tip, pintasan, atau privasi. | Mempertahankan hasil ringkas dan kecocokan lokal yang sudah teruji. |
| **Artikel atau jawaban** | Judul, lokasi bila relevan, ringkasan, langkah, detail dan FAQ sesuai jenisnya. Aksi fitur atau modal tampil hanya jika tersedia. | Mempertahankan isi yang dapat dipakai untuk bertindak. Hasil `festival`, misalnya, langsung menampilkan langkah Festival Tahunan. |

**Peta cakupan.** Semua 114 entri baseline tetap tersedia. Sebanyak **44 artikel** dapat dibuka dari kategori, indeks dan pencarian. **38 fitur kecil**, **5 tips**, **9 pintasan/gestur** dan **1 entri privasi** dapat dibaca dari Referensi dan pencarian. **13 FAQ** serta **4 jawaban tugas** tersedia di artikel induk dan sebagai hasil pencarian mandiri. Pemetaan tetap memakai ID dan relasi induk yang ada. Fitur kecil tercatat di daftar referensinya meski artikel induknya belum memiliki subbagian tersebut. Nama lokasi mengikuti tujuan aktual, misalnya **Analisis & Naskah → Cari Adegan** meskipun artikel masih dikelompokkan di **Menulis & Editor**. [Koreksi dan pemetaan Tahap 2](2026-12-07-panduan-tahap-2.md#koreksi-atas-audit-awal) · [Sumber katalog](../../../src/components/panels/guide/guideContent.tsx) · [Definisi studio](../../../src/lib/studioNavigation.ts#L24)

Akses **Diskusi AI** tetap melalui studio Asisten AI. Tampilan awal Panduan memakai ruangnya untuk menemukan petunjuk lokal. Keterangan pengiriman konteks AI dan cadangan opsional tetap mudah dijangkau lewat **Privasi & data**. [Evaluasi indikator AI dan footer](2026-12-07-panduan-tahap-2.md#usulan-utama-audit)

## Wireframe

Teks dalam kurung siku menunjukkan kontrol. Panah kiri menunjukkan tindakan kembali. Elipsis dalam sketsa mewakili entri katalog lainnya. Studio dan header aplikasi mengikuti shell yang ada.

### 1. Tampilan awal

```text
Panduan Pengguna
Cari di Panduan
[ Cari fitur, tugas, atau pintasan                      ]

Telusuri topik
[ Menulis & Editor         › ] [ Dunia & Codex         › ]
[ Analisis & Konsistensi   › ] [ AI & Asisten          › ]
[ Progres, Data & Ekspor   › ] [ Semua topik           › ]

Referensi
[ Fitur kecil              › ] [ Tips efisiensi & token › ]
[ Pintasan & gestur        › ] [ Privasi & data         › ]
```

### 2. Kategori dan indeks Semua topik

```text
KATEGORI                               SEMUA TOPIK
[ ← Kembali ke Panduan ]               [ ← Kembali ke Panduan ]
Dunia & Codex                          Semua topik
Cari di Panduan                        Cari di Panduan
[ Cari fitur, tugas, atau pintasan ]   [ Cari fitur, tugas, atau pintasan ]

[ Kamus Data                    › ]    Menulis & Editor
[ Lokakarya Codex                › ]   [ Editor & Magic Edit          › ]
[ Kalender Dunia                 › ]   [ Riwayat Versi                › ]
…                                      …
                                       Dunia & Codex
                                       [ Kamus Data                    › ]
                                       …
                                       Referensi
                                       [ Fitur kecil                  › ]
                                       …
```

### 3. Referensi

```text
FITUR KECIL / TIPS                     PINTASAN & GESTUR
[ ← Kembali ke Panduan ]               [ ← Kembali ke Panduan ]
Fitur kecil                            Pintasan & gestur
Cari di Panduan                        Cari di Panduan
[ Cari fitur, tugas, atau pintasan ]   [ Cari fitur, tugas, atau pintasan ]

[ Mode Fokus                      › ]  Ctrl + K      Cari bab atau entri Codex
  Editor · Toolbar                     @             Sebut entri Codex di Editor
[ Hari Libur & Festival Tahunan    › ]  Dobel-klik    Buka sub-peta dari penanda
  Kalender Dunia · Editor Kalender                    bertaut
…                                       …

PRIVASI & DATA
[ ← Kembali ke Panduan ]
Privasi & data
Naskah disimpan di peramban. Ketika fitur AI digunakan,
konteks yang diperlukan dapat dikirim ke penyedia yang dipilih.
Cadangan lokal dan salinan Google Drive mengikuti pengaturan Anda.
```

**Tips efisiensi & token** memakai daftar seperti Fitur kecil, dengan lima judul tip dan jawaban saat dipilih. Pintasan ditata sebagai pasangan tombol dan fungsi. Pada lebar sempit, fungsi dapat turun ke baris berikutnya. Akses Privasi dari indeks menggunakan tombol kembali ke **Semua topik**. [Isi pintasan, tips, dan privasi saat ini](../../../src/components/panels/guide/guideContent.tsx#L866)

### 4. Pencarian, hasil, dan keadaan kosong

```text
PANDUAN PENGGUNA                        PANDUAN PENGGUNA
Cari di Panduan                         Cari di Panduan
[ festival                      × ]     [ pesta batu                  × ]

Hasil pencarian                         Hasil pencarian
4 hasil                                 Tidak ada hasil untuk “pesta batu”.
[ Hari Libur & Festival Tahunan   › ]   Coba nama fitur atau istilah yang lebih singkat.
  Kalender Dunia · Editor Kalender      [ Kembali ke Panduan ]
  Atur acara yang berulang setiap tahun.
[ Kalender Dunia                  › ]
  …
```

Tampilan hasil menggantikan isi daftar asal. Jika pencarian dimulai dari kategori, indeks atau referensi, tindakan keluar dari keadaan kosong menyebut tujuan tersebut, misalnya **Kembali ke Dunia & Codex**. Tombol **×** punya nama aksesibel **Bersihkan pencarian**. Kueri kosong atau hanya spasi menampilkan daftar asal. Jika hanya berisi tanda yang tidak dapat dicari, pesan berbunyi **Coba masukkan nama fitur, tugas, atau pintasan.** Tanda yang memang merupakan pintasan, seperti `@`, tetap dapat dicari.

### 5. Artikel dan jawaban ringkas

```text
ARTIKEL LENGKAP                         JAWABAN RINGKAS
[ ← Kembali ke hasil pencarian ]        [ ← Kembali ke hasil pencarian ]
Cadangan dan pemulihan ruang kerja     Hari Libur & Festival Tahunan
Pengaturan → Data & Cadangan            Kalender Dunia → Editor Kalender

Pilih cakupan pemulihan yang dibutuhkan.  Buka bagian Hari Libur & Festival,
• Satu bab → Riwayat Versi               lalu isi nama dan tanggal perayaan.
• Tambah satu novel → Impor proyek
• Ganti ruang kerja → Pemulihan arsip

Cara pakai
1. Buka Pengaturan, pilih Data & Cadangan.
2. …
Detail dan catatan
▸ Pertanyaan yang relevan
[ Buka Pengaturan ]
```

Artikel dari kategori menampilkan **Kembali ke [kategori]**. Artikel dari indeks menampilkan **Kembali ke Semua topik**. Jawaban FAQ menampilkan pertanyaan dan jawabannya langsung. Jawaban yang sudah memiliki aksi induk mempertahankan aksi tersebut. Tampilan jawaban menempatkan tindakan kembali di awal untuk memperjelas asalnya. Contoh cuplikan dan langkah cadangan mengikuti batas cakupan yang sudah ada di katalog. [Renderer jawaban saat ini](../../../src/components/panels/GuidePanel.tsx#L261) · [Artikel cadangan](../../../src/components/panels/guide/guideContent.tsx#L779)

### 6. Bantuan kontekstual dan aksi modal

```text
DARI FITUR                              DARI ARTIKEL EKSPOR
[ ← Kembali ke Janji Plot ]             [ ← Kembali ke hasil pencarian ]
Janji Plot                              Ekspor Multi-Format
Analisis & Naskah → Janji Plot          …
Contoh surat Raka dan langkah …         [ Buka Ekspor ]
▸ Kapan petunjuk perlu dicatat?
[ Telusuri Panduan ]                    ┌ Ekspor Naskah             [ Tutup ] ┐
                                        │ Dialog Ekspor yang sudah tersedia   │
                                        └──────────────────────────────────────┘
```

Tiga modal asli memakai pola yang sama. Ganti Global, Ekspor, dan Manajer Naskah membuka dialog masing-masing di atas artikel yang sedang dibaca. Saat dialog ditutup, penulis melihat artikel yang sama dan fokus kembali ke tombol pemicunya. Tindakan **Telusuri Panduan** dari artikel kontekstual membuka tampilan awal. Tampilan awal dalam perjalanan tersebut menyediakan **Kembali ke panduan [nama fitur]** agar jalur kembali ke panel kerja tetap jelas. [Aksi modal saat ini](../../../src/components/panels/GuidePanel.tsx#L69) · [Pola fokus modal](../../../src/components/common/ModalDialog.tsx)

### 7. Ponsel dan kondisi khusus

```text
PONSEL · HASIL                           PEMBUKAAN AWAL
Panduan Pengguna                         Memuat Panduan…
Cari di Panduan                          (memakai status pemuatan panel)
[ restore                 × ]
1 hasil                                  TOPIK TIDAK TERSEDIA
[ Cadangan dan pemulihan                 Panduan Pengguna
  ruang kerja            › ]             Topik panduan tidak tersedia.
  Pengaturan → Data & Cadangan           Cari topik lain atau pilih kategori.
  Ganti data dari arsip ruang kerja.     Cari di Panduan
                                         [ Cari fitur, tugas, atau pintasan ]
                                         Telusuri topik …

PANEL GAGAL DIMUAT · DARI SHELL
Panel ini gagal dimuat
[ Coba Lagi ]
```

Jika target bantuan tidak dikenali, tampilkan tampilan awal dengan pesan di atas. Jika proyek berubah, lepaskan asal sebelumnya. Pertahankan artikel umum yang sudah terbuka bila masih valid, serta ganti tindakan kembali ke panel lama menjadi **Kembali ke Panduan**. Sesi offline dengan aset tersedia memakai tampilan dan interaksi yang sama. Bila aset panel gagal dimuat, gunakan pesan kegagalan dan tindakan dari shell. [Shell dan lazy load](../../../src/components/layout/MainView.tsx#L27) · [Penanganan galat panel](../../../src/components/common/PanelErrorBoundary.tsx) · [Ketersediaan offline Tahap 1](2026-12-07-panduan-tahap-1.md#build-produksi-dan-offline)

## Alur dan interaksi

| Tindakan | Respons tampilan dan fokus |
| --- | --- |
| Buka dari footer | Tampilkan Panduan Pengguna, fokus ke judul dan mulai dari atas. Kolom pencarian berada pertama pada urutan Tab. Fokus awal pada judul mencegah keyboard layar ponsel muncul tanpa diminta. |
| Pilih kategori, indeks, atau referensi | Ganti isi area baca, fokus judul daftar, dan gulir ke atas. Kembali memulihkan posisi dan fokus pada baris yang membuka daftar tersebut. Referensi yang dibuka dari indeks kembali ke indeks. |
| Ketik di kolom pencarian | Cari di seluruh Panduan, termasuk ketika kolom dibuka dari kategori atau referensi. Judul area hasil dan status jumlah tersedia. Fokus tetap di input selama mengetik. Urutan hasil memakai baseline Tahap 1. Kueri luas menampilkan semua hasil yang tersedia, satu baris per jawaban. |
| `Tab` dari kolom pencarian dan pilih hasil | `Tab` bergerak ke **Bersihkan pencarian** jika tersedia, lalu ke hasil. `Enter` atau `Space` mengaktifkan baris yang difokuskan. `Enter` di input sendiri tetap menjaga kueri dan fokus. Pembaca bisa memutuskan jawaban setelah melihat hasil. `Ctrl+K` tetap membuka Pencarian Global novel. |
| Hapus kueri | Tombol **Bersihkan pencarian** atau penghapusan teks menampilkan kembali bagian atas daftar asal dengan fokus di input, sehingga penulis bisa langsung mengganti istilah. Tindakan **Kembali ke [daftar]** di keadaan kosong menempatkan fokus pada heading daftar. |
| Pilih topik atau jawaban | Buka satu tujuan dan fokus judulnya. Urutan baca dimulai dari judul. Dari judul, `Shift+Tab` mencapai tombol kembali yang terlihat di atas. `Tab` menuju kontrol pertama dalam isi jika tersedia. FAQ native dapat dibuka dengan keyboard. Membuka FAQ dari hasil langsung menampilkan jawabannya. |
| Kembali dari artikel atau jawaban | Pulihkan kueri atau daftar yang tepat, posisi gulir, dan fokus pada baris pemicu. Jika pemicu sudah hilang, gunakan judul daftar. Posisi disimpan selama perjalanan dalam Panduan. |
| Pilih aksi fitur | Buka tujuan aktual melalui navigasi aplikasi. Jika aksi hanya membuka panel induk, lokasi atau langkah menjelaskan kontrol berikutnya. Jika navigasi ditolak, pertahankan artikel dan fokus pada tombol yang dipakai, serta gunakan umpan balik simpan/navigasi yang sudah tersedia. |
| Pilih aksi modal | Buka modal asli. Fokus masuk sesuai pola dialog asli. Tutup mengembalikan fokus ke pemicu atau heading artikel jika pemicu sudah hilang. `Escape` bekerja sesuai kontrak dialog yang terbuka. |
| Buka bantuan dari fitur | Langsung tampilkan topik dan fokus judul. **Kembali ke [fitur]** kembali ke panel asal dalam proyek yang sama. Janji Plot mempertahankan draf, Kontinuitas mempertahankan hasil pindai, dan Cek AI mempertahankan hasil tinjauan sesuai kontrak sekarang. Gaya Prosa dan Heatmap kembali ke panel masing-masing dengan perilaku mount yang ada. Fokus kembali ke pemicu yang masih tersedia, atau heading panel. |
| Keluar lalu buka lewat footer | Mulai dari Panduan Pengguna. Pintu masuk kontekstual yang baru memakai asalnya sendiri. Bila asal tidak lagi valid, arahkan tindakan kembali ke Panduan atau daftar yang masih valid. |

Jalur di atas mengutamakan tombol kembali di dalam Panduan. Riwayat browser dan penyimpanan bacaan lintas sesi tetap mengikuti aplikasi sekarang. Saat bantuan kontekstual membuka Panduan, state panel asal tetap tunduk pada batas proyek dan siklus hidup masing-masing fitur. [Navigasi Guide dan fokus saat ini](../../../src/components/panels/GuidePanel.tsx#L16) · [Asal bantuan](../../../src/components/layout/MainView.tsx#L60) · [Panel yang dipertahankan](../../../src/components/layout/MainView.tsx#L133) · [Prosa dan Heatmap](../../../src/components/layout/MainView.tsx#L288) · [Kontrak simpan saat navigasi](../../../src/contexts/NavigationContext.tsx#L136)

## Spesifikasi visual dan responsif

| Komponen | Spesifikasi |
| --- | --- |
| Area baca | Satu area gulir milik shell, konten terpusat dengan lebar maksimal **56 rem** sesuai batas Guide saat ini. Artikel menggunakan kolom baca sekitar **70 karakter** per baris bila ruang cukup. Satu judul utama per tampilan. |
| Tipografi dan jarak | Ikuti Inter dengan fallback sans-serif aplikasi. Judul utama **20 px** pada ruang sempit dan **24 px** saat lega. Judul baris **16 px**, lokasi/cuplikan **14 px**, isi artikel **16 px** dengan line-height sekitar **1,5–1,6**. Jarak antarbagian **24 px**, jarak antarunsur terkait **8–12 px**, padding isi **16 px** pada panel sempit mengikuti ruang shell. Ukuran ini merupakan acuan rancangan yang mengikuti pola Lokakarya. |
| Permukaan dan aksi | Gunakan warna latar, permukaan sekunder, garis pemisah dan teks dari tema aplikasi. Indigo menandai fokus atau aksi yang memerlukan penekanan. Baris bisa diklik sepanjang lebarnya, dengan pemisah tipis dan perubahan permukaan saat hover. Ikon pencarian, bersihkan, dan penunjuk arah menyertai label yang bermakna. Tampilan awal menonjolkan pencarian dan judul bagian. |
| Pencarian | Input selebar kolom dengan label **Cari di Panduan** di atasnya. Contoh hanya pada placeholder. Tombol bersihkan memiliki area tekan sendiri. Pencarian dan header mengikuti gulir normal. Ini mencegah lapisan menutupi heading atau baris yang difokuskan saat kembali, dan menyisakan tinggi baca pada ponsel. |
| Baris hasil | Satu target fokus. Nama topik dan lokasi dibungkus sesuai ruang. Cuplikan boleh dipotong hingga dua baris selama jawaban dapat dibaca penuh setelah dibuka. Gunakan lokasi atau keterangan cakupan yang berbeda ketika ada hasil serupa, misalnya **Pintasan & gestur** dan **Pencarian Global untuk bab dan Codex**. |
| Back, CTA, dan FAQ | Tombol kembali berupa ikon panah dan teks. Tombol aksi fitur memakai gaya aksi aplikasi. FAQ memakai pembuka native. Daftar memakai semantik daftar. Entri yang hanya berisi referensi, seperti keterangan gestur, dapat dibaca sebagai teks. |

Lebar diukur dari area isi yang tersisa setelah shell dan sidebar. **Di bawah 36 rem**, semua pilihan turun menjadi satu kolom. **Mulai 36 rem**, daftar pilihan pada tampilan awal dapat memakai dua kolom dengan urutan baca per baris. Daftar kategori, indeks, hasil, dan artikel tetap satu kolom pada semua ukuran. Pada lebar sempit atau zoom, label dan tombol membungkus. Ikon bersifat pendamping. Informasi lokasi, tujuan tombol dan cakupan pemulihan tetap terlihat sebagai teks. Uji pada 390, 768, dan 1280 px, termasuk sidebar terbuka maupun tertutup ketika tersedia. [Tema dan token aplikasi](../../../src/index.css) · [Baris dan kolom Lokakarya](../../../src/features/codex-workshop/components/WorkshopHome.tsx#L82) · [Area gulir Guide](../../../src/components/layout/MainView.tsx#L337)

## Standar aksesibilitas

- Gunakan WCAG 2.2 AA sebagai acuan desain. Teks biasa mencapai **4,5:1**, teks besar **3:1**, dan informasi visual yang diperlukan untuk mengenali kontrol serta status mencapai **3:1** terhadap warna pembanding yang berlaku. Untuk kontrol daftar, pencarian, hapus, kembali, dan aksi utama, rancangan menargetkan area tekan **44 × 44 CSS px** atau baris selebar kolom dengan tinggi minimal **44 px**. Ukuran tersebut merupakan target rancangan Panduan. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Target Size Minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)
- Pastikan `Tab` dan `Shift+Tab` mengikuti urutan baca. Aktivasi tombol memakai perilaku native. Fokus harus terlihat penuh setelah masuk atau kembali, termasuk ketika posisi dipulihkan. Arahkan fokus programatis ke heading tujuan, dan pertahankan indikator fokus pada kontrol yang dapat diaktifkan. Hilangkan animasi perpindahan dan gulir yang tidak diperlukan ketika reduced motion aktif. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Pola fokus aplikasi](../../../src/index.css)
- Input punya label yang selalu dapat ditemukan. Jumlah hasil diumumkan sebagai status sopan tanpa memindahkan fokus atau membacakan daftar berulang. Heading, daftar dan FAQ punya struktur semantik. Ikon dekoratif dikeluarkan dari nama aksesibel. Warna dan tema berpadu dengan teks serta indikator fokus, sehingga makna tetap terbaca tanpa membedakan warna. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Status hasil saat ini](../../../src/components/panels/GuidePanel.tsx#L284)
- Uji pembesaran teks **200%** dan reflow pada area tampilan setara **320 CSS px**. Panduan tetap dapat dibaca dengan satu arah gulir. Gestur dan pintasan dijelaskan dengan kata. Modal menggunakan kontrol keyboard serta pemulihan fokus yang sudah berlaku. [Reflow W3C](https://www.w3.org/WAI/WCAG22/Understanding/reflow) · [Pola dialog aplikasi](../../../src/components/common/ModalDialog.tsx)

## Temuan tambahan saat merancang

| Temuan | Dampak dan penyesuaian dalam cakupan |
| --- | --- |
| Toolbar sekarang sticky, dan jawaban diposisikan memakai gulir ke awal elemen. | Ada risiko judul atau fokus kembali tertutup toolbar, terutama ketika ruang vertikal kecil. Source menunjukkan kedua mekanisme itu. Gejala belum diuji ulang pada viewport fisik. Spesifikasi memakai header normal dan menjadikan fokus yang terlihat sebagai kriteria wajib. [Fokus dan gulir saat ini](../../../src/components/panels/GuidePanel.tsx#L37) · [Toolbar saat ini](../../../src/components/panels/GuidePanel.tsx#L222) |
| Font visual aplikasi diminta melalui Google Fonts dengan fallback lokal sistem. | Panduan yang tersedia offline tetap harus bisa dibaca ketika font web belum tersedia. Ukur pembungkusan teks dengan fallback juga. Rancangan ini memakai font stack aplikasi dan membiarkan metrik baris fleksibel. [Font aplikasi](../../../src/index.css#L1) · [Bukti offline sebelumnya](2026-12-07-panduan-tahap-1.md#build-produksi-dan-offline) |

## Kriteria penerimaan desain

1. **Penelusuran.** Tampilan awal menawarkan pencarian, lima kategori, Semua topik, dan empat referensi. Isi artikel baru muncul ketika dipilih. Penulis dapat mencapai artikel utama melalui kategori lalu judul. Seluruh 114 entri dapat dilacak dari katalog, referensi, artikel induk atau hasil pencarian sesuai peta cakupan.
2. **Pencarian.** `restore`, `Nova`, `Ctrl+K`, `Ctrl + K`, dan `festival` mempertahankan jawaban yang sudah teruji. Satu pilihan membuka satu jawaban. Kueri kosong, spasi, simbol tidak valid, pintasan `@`, dan nol hasil memiliki perilaku yang ditentukan. Kembali mengembalikan istilah, hasil, fokus dan posisi yang sama bila masih tersedia.
3. **Arah kembali.** Uji kategori → artikel → kategori, indeks → referensi → indeks, kategori → cari → jawaban → hasil → kategori, serta bantuan fitur → panduan → telusur → artikel asal → fitur. Setiap langkah punya label tujuan dan aturan fokus. Asal proyek lama dilepas dengan jalur kembali yang masih sah.
4. **Tindakan yang aman.** Ketiga modal membuka UI aslinya dan mengembalikan fokus. Cadangan membedakan Riwayat Versi, impor satu novel, dan pemulihan ruang kerja. Membaca panduan dan membuka Pengaturan tidak menjalankan pemulihan. Janji Plot, Kontinuitas, dan Cek AI mempertahankan state yang sudah dijamin. Prosa dan Heatmap diuji sesuai perilaku panel masing-masing.
5. **Visual dan aksesibilitas.** Penuhi spesifikasi tema terang/gelap, keyboard, fokus, kontras, zoom, ukuran target, dan reflow. Teks panjang serta fallback font tetap terbaca dalam lebar panel yang tersedia. Sidebar studio dan modal mempertahankan peran serta fokusnya.
6. **Uji penulis sebelum memutuskan rilis.** Bandingkan Tahap 1 dan rancangan ini pada tugas yang pernah menyulitkan, dengan penulis memilih jalurnya sendiri. Catat salah pilih pertama, keberhasilan menemukan jawaban, dan keberhasilan melanjutkan pekerjaan. Jika hambatan utama terjadi pada hasil pencarian, pembukaan kembali pekerjaan mengikuti prioritas Tahap 2 untuk perbaikan kueri, cuplikan, atau isi yang terbukti bermasalah. [Kriteria dan pemicu Tahap 2](2026-12-07-panduan-tahap-2.md#kriteria-keberhasilan-bila-pekerjaan-dibuka-kembali)

## Keputusan yang menunggu persetujuan

1. **Paket desain.** Setujui atau koreksi pilihan memakai lima kategori lama, satu indeks **Semua topik**, serta akses Diskusi AI melalui studio Asisten AI. Rekomendasi saya mempertahankan pengelompokan fitur agar pengaruh layout dapat dinilai pada katalog yang sama.
2. **Pencarian saat menggulir.** Setujui kolom pencarian yang ikut menggulir. Desain menukarnya dengan area baca dan fokus yang lebih jelas. Uji khusus pada hasil luas seperti `token` untuk mengetahui apakah penulis kesulitan kembali mengubah kueri.
3. **Lanjut ke perencanaan teknis.** Konfirmasi eksplisit diperlukan setelah meninjau laporan ini. Jika tugas yang menyulitkan sudah diketahui, sertakan apakah hambatannya muncul sebelum mengetik, di daftar hasil, atau setelah membuka jawaban. Informasi itu menentukan porsi rancangan yang perlu direncanakan.

Tahap ini selesai pada spesifikasi dan wireframe. Kode sumber, komponen produksi, dependensi, dan roadmap tidak diubah. Pemeriksaan perilaku baru akan dilakukan setelah tahap berikutnya disetujui.
