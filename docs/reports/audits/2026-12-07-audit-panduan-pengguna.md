# Audit UI/UX dan kelayakan redesign Panduan AetherScribe

## I. Executive Summary

**Guide Panel layak didesain ulang secara terbatas.** Saya merekomendasikan **Help Center hibrida** dengan tiga cara masuk: mencari istilah, menelusuri kategori yang dikenal dari studio, atau membuka bantuan langsung saat bekerja. Ketiganya mengarah ke **satu artikel atau satu bagian artikel yang sama**. Sidebar dokumentasi permanen, mesin pencari baru, dan tutorial interaktif belum sebanding dengan biayanya.

Tiga temuan paling menentukan:

1. **Pencarian sudah gagal pada kebutuhan yang konkret.** Pada build lokal, `backup` tidak menampilkan artikel *Cadangan dan pemulihan ruang kerja*. `restore` tidak menemukan apa pun. Sebaliknya, `token` membuka **21 artikel utama sekaligus**, ditambah tiga fitur kecil, sementara bagian *Tips Efisiensi & Token* justru disembunyikan.
2. **Halaman panjang bahkan sebelum pengguna membuka artikel.** Jumlah awal terkonfirmasi: **41 fitur utama, 38 fitur kecil, 5 tips, dan 9 entri pintasan atau gestur**. Di desktop, konten awal sepanjang **8.811 px** berada dalam area baca setinggi **794 px**. Di ponsel, panjangnya **12.138 px** dalam area **788 px**. Ini membuktikan biaya penelusuran visual. Dampaknya terhadap beban kognitif pengguna masih perlu diuji.
3. **AetherScribe sudah memiliki contoh bantuan kontekstual yang bekerja dengan baik.** Pada Janji Plot, saya mengisi draf, membuka panduan, lalu kembali. Fokus berpindah ke topik yang benar dan **isi draf tetap utuh** pada lebar 1280 maupun 390 px. Ini merupakan kontrak produk yang perlu dipertahankan. Jaminan serupa belum berlaku untuk semua panel.

**Prioritas pertama adalah ketepatan isi, tujuan tombol, dan hasil pencarian.** Beranda baru memberi manfaat setelah tiga hal itu benar. Jika tahap pertama sudah cukup membantu penulis menyelesaikan tugas, pengembangan dapat berhenti sebelum membangun explorer yang lebih besar.

## II. Current State Audit

Audit dilakukan pada checkout `main`, commit `2a997a7`. Saya membaca implementasi, kontrak fitur, arsitektur, roadmap, serta tes terkait. Saya juga membuka build produksi lokal yang sudah tersedia menggunakan Chromium dengan profil sementara dan proyek sintetis.

| Aspek | Kondisi saat ini |
|---|---|
| Pintu masuk | Panduan merupakan utilitas sistem di footer sidebar. Header menampilkan nama panel. Lima studio kerja tetap menjadi navigasi utama aplikasi. |
| Tampilan awal | Kategori `all`. Sebanyak 41 kartu utama mulai dalam keadaan tertutup. Seluruh kartu fitur kecil, lima tips, tabel pintasan, dan informasi privasi tetap dirender. |
| Organisasi | Lima kelompok utama: Menulis & Editor **7**, Dunia, Lore & Codex **15**, Analisis & Konsistensi **7**, AI & Asisten **5**, Progres, Data & Ekspor **7**. Toolbar memiliki sembilan pilihan termasuk Semua, Fitur Kecil, Tips, dan Shortcut. |
| Isi artikel | Judul, lokasi, ringkasan, langkah, catatan, FAQ opsional, tip opsional, dan aksi apabila ada. Struktur ini sudah cukup kuat untuk menjadi dasar artikel terfokus. |
| Pencarian | Pencocokan substring lokal terhadap beberapa bidang. Hasil mengikuti urutan katalog. Artikel utama yang cocok terbuka otomatis. Memilih kategori menghapus kueri. |
| Aksi | Sebagian tombol berpindah panel. Tiga aksi khusus membuka modal ganti global, ekspor, atau manajer proyek. Beberapa panduan memang hanya menerangkan kontrol di dalam panel induk. |
| Bantuan kontekstual | Lima topik analisis menerima `initialTopic`. Topik dibuka, tombolnya difokuskan, lalu digulir ke posisi baca. |
| Tampilan dan state | Lebar konten dibatasi `max-w-4xl`. Toolbar pencarian melekat di atas. Tema mengikuti `UIContext`. Kategori, pencarian, dan kartu terbuka merupakan state lokal komponen. |
| Kekuatan yang dipertahankan | Konten tersedia lokal, panduan dimuat secara lazy, lokasi dan langkah sudah tersedia, FAQ memakai elemen native, dan pengguna dapat langsung menuju fitur. |

**Sembilan entri terakhir lebih tepat diberi judul “Pintasan & gestur”.** Satu entri khusus membahas dobel-klik penanda Atlas dan satu lagi menggabungkan Enter dengan dobel-klik. Selain 93 entri terhitung, ada blok **Privasi & Keamanan** yang ditulis langsung di komponen. Inventaris migrasi perlu menyertakannya. [Katalog dan skema konten](../../../src/components/panels/guide/guideContent.tsx#L51) · [Render Guide Panel](../../../src/components/panels/GuidePanel.tsx) · [Navigasi studio](../../../src/lib/studioNavigation.ts#L24)

## III. Verified Findings

### 1. Pencarian dapat melewatkan jawaban yang tersedia

Hasil berikut berasal dari interaksi dengan input pencarian pada build lokal.

| Kueri | Hasil aktual | Implikasi |
|---|---|---|
| `backup` | Satu artikel utama, *Impor/Ekspor Codex*, dan satu fitur kecil. Artikel cadangan ruang kerja tidak muncul. | Pengguna dapat salah memilih prosedur ekspor ketika membutuhkan pemulihan. |
| `restore` | Tidak ada hasil. | Istilah Inggris yang lazim belum terhubung ke pemulihan. |
| `cadangan` | Lima artikel utama dan dua fitur kecil, termasuk artikel yang benar. | Istilah Indonesia berhasil, tetapi artikel tujuan berada setelah beberapa kecocokan sampingan. |
| `pemulihan` | Artikel Snapshot dan Cadangan Ruang Kerja serta satu fitur kecil. | Keduanya relevan. Cuplikan perlu membedakan memulihkan **satu bab** dan **seluruh ruang kerja**. |
| `token` | 21 artikel utama terbuka dan tiga fitur kecil. Bagian tips tersembunyi. | Menyebut kata *token* di catatan memiliki efek tampilan yang sama dengan membahas token sebagai pokok artikel. |
| `festival` | Dua artikel utama dan dua fitur kecil. | Jawabannya tersedia, tetapi pembaca harus memilah artikel Kalender, Timeline, dan subfitur. |
| `Magic Edit` | Tiga artikel utama terbuka. | Nama yang tepat ditemukan, tetapi penjelasan sekunder ikut mengambil ruang baca. |
| `Ctrl + K` | Tidak ada hasil, meskipun tulisan yang sama muncul di tabel pintasan. | Ada konten yang terlihat di panduan tetapi tidak dapat ditemukan melalui pencariannya. |
| `Nova` | Satu artikel utama, *Cari Adegan*. | Substring `nova` cocok dengan `Xenova`. Artikel asisten sendiri masih berjudul *Scribble*. |
| `Catatan Novel`, `moodboard` | Keduanya tidak memberikan hasil. | Ada kemampuan aktual yang sulit atau tidak dapat ditemukan melalui istilah UI-nya. |

`featureMatches` sudah mencari **pertanyaan dan jawaban FAQ**, selain judul, lokasi, ringkasan, langkah, detail, dan tip per artikel. Kekurangannya adalah pemeringkatan dan cara menyajikan kecocokan. Lima tips mandiri, sembilan pintasan, dan blok privasi berada di luar pencarian. Header kartu hasil juga tetap berupa tombol dengan `aria-expanded`, tetapi klik tidak dapat menutupnya selama pencarian aktif. [Pencocokan konten](../../../src/components/panels/guide/guideContent.tsx#L861) · [Pemilihan dan pembukaan hasil](../../../src/components/panels/GuidePanel.tsx#L48) · [Nama Nova di panel aktual](../../../src/features/assistant/components/ScribbleAssistantPanel.tsx#L171)

### 2. Masalah panjang halaman juga berasal dari konten yang selalu terbuka

| Viewport | Tinggi konten awal | Tinggi area baca | Lebar deret kategori tersedia / dibutuhkan |
|---|---:|---:|---:|
| Desktop 1280 × 850 | 8.811 px | 794 px | 848 / 848 px |
| Tablet 768 × 1024 | 12.179 px | 968 px | 380 / 664 px |
| Ponsel 390 × 844 | 12.138 px | 788 px | 326 / 664 px |

Pada ketiga ukuran, lebar dokumen sesuai viewport. **Yang meluber secara horizontal ialah deret kategori.** Pada tablet, sidebar studio mengambil cukup banyak ruang sehingga kurang dari dua pertiga lebar deret kategori terlihat. Menambah sidebar dokumentasi pada ukuran ini akan mempersempit area baca lagi.

Kartu utama yang tertutup tetap membutuhkan satu baris besar per fitur. Di bawahnya, 38 deskripsi fitur kecil ditampilkan penuh. Pada layar kecil, lokasi fitur utama justru baru terlihat setelah artikel dibuka. Memperkecil animasi accordion saja tidak mengatasi ketiga hal tersebut. [Toolbar, kategori, dan kartu](../../../src/components/panels/GuidePanel.tsx#L81) · [Sidebar studio](../../../src/components/layout/Sidebar.tsx#L239)

### 3. Beberapa petunjuk sudah tertinggal dari navigasi aktual

| Kasus | Bukti dan koreksi yang diperlukan |
|---|---|
| Lensa Karakter | Artikel menyebut “Menu: Lensa Karakter”. Mode lama `arc` dinormalisasi ke `continuity`. Lensa sekarang berada di dalam Peta Kontinuitas. Pertahankan nama pencarian lama, jelaskan langkah aktual, dan beri nama tombol sesuai tujuan yang benar-benar dapat dibuka. |
| Saran Entitas | Artikel menyebut menu tersendiri. Mode `orphans` menuju `completeness`. Panel Kesehatan Codex menyediakan tab **Saran Entitas (Yatim)**. Membuka panel induk belum sama dengan memilih tab tersebut. |
| Lokakarya Codex | Isi sudah menyebut tab Lokakarya, tetapi CTA masih **Buka Kamus Data**. Jalur melalui entri Codex tetap berguna untuk membahas entitas tertentu. Untuk pembaca yang meminta beranda Lokakarya, tersedia mode `workshop`. |
| Scribble / Nova | Panduan menggunakan nama lama untuk judul dan langkah. Panel menampilkan **Nova Assistant**. Gunakan Nova sebagai nama tampil, simpan Scribble sebagai alias. |
| Cari Adegan, Timeline, Atlas, Relasi | Cari Adegan berada di kategori panduan Editor tetapi di studio Analisis. Timeline berada di kategori Analisis tetapi di studio Dunia & Lore. Atlas dan Relasi berada di kategori Dunia tetapi memiliki studio Visual & Peta. |
| Graf Lore | Artikel `lore-graph` membahas **integritas tautan di Codex** dan memang masuk akal membuka Codex. Itu berbeda dari panel visual **Graf Jejaring Lore** (`graph`). Memindahkan tombol artikel lama ke `graph` akan menciptakan kesalahan baru. Keduanya perlu pintu masuk dan istilah yang jelas. |
| Cakupan fitur baru | Catatan Novel memiliki mode `notes` dan renderer sendiri. Moodboard Codex memiliki komponen dan tercatat selesai di roadmap. Keduanya tidak ditemukan dengan nama aktual di panduan. Artikel Faksi sudah ada, tetapi alur utamanya masih dimulai dari entri Codex, sedangkan proyek telah menambahkan pembuatan faksi langsung dari panel. |

[Katalog lama dan CTA Lokakarya](../../../src/components/panels/guide/guideContent.tsx#L305) · [Definisi dan normalisasi mode](../../../src/lib/studioNavigation.ts) · [Lensa di Kontinuitas](../../../src/features/consistency/components/ContinuityDashboard.tsx#L269) · [Tab Kesehatan Codex](../../../src/features/codex/components/CodexHealthDashboard.tsx#L42) · [Moodboard Codex](../../../src/features/codex/components/CodexMoodboard.tsx) · [Status fitur aktual](../../../ROADMAP.md#L7)

### 4. Kontrak “kembali” berbeda menurut panel asal

`MainView` mengikat topik asal ke **ID proyek**. Janji Plot, Kontinuitas, dan Cek AI dapat tetap terpasang dalam keadaan tersembunyi ketika membuka panduan dari panel masing-masing. Gaya Prosa dan Heatmap juga memiliki pintu masuk kontekstual, tetapi renderernya bergantung pada `viewMode` aktif. Kedua panel itu dilepas saat beralih ke Panduan. Sebagian datanya mungkin dapat dimuat kembali, tetapi pola ini tidak menjamin semua pilihan, fokus, dan posisi gulir pulih.

Editor memiliki perlindungan tersendiri. Sesi editor terikat pada proyek dan bab. Navigasi keluar melewati mekanisme `flushActiveEditor` yang dapat menolak perpindahan bila penyimpanan gagal. Sebuah tombol bantuan baru harus menghormati hasil navigasi tersebut. [Asal panduan dan sesi editor](../../../src/components/layout/MainView.tsx#L60) · [Panel yang dipertahankan](../../../src/components/layout/MainView.tsx#L133) · [Renderer Prosa dan Heatmap](../../../src/components/layout/MainView.tsx#L288) · [Kontrak navigasi dan penyimpanan](../../../src/contexts/NavigationContext.tsx#L136)

### 5. Panjang dan istilah perlu ditangani secara editorial

Ringkasan, langkah, dan detail Atlas berjumlah sekitar **538 kata**, termasuk **7 langkah dan 9 catatan**. Kalender sekitar **451 kata**, dengan **7 langkah dan 7 catatan**. Keduanya mencakup beberapa tugas mandiri. Pengguna yang ingin menetapkan satu festival hanya memerlukan sebagian kecil dari artikel Kalender. Sebaliknya, FAQ Janji Plot menjawab pertanyaan spesifik melalui contoh surat Raka dan sudah layak dipertahankan.

Istilah seperti *TTL*, *cap cache*, *RAG*, *embedding*, *backlink*, dan *streak* berguna bagi sebagian pembaca. Tampilkan tujuan dalam bahasa penulis lebih dulu, misalnya **“Berapa lama konteks AI digunakan kembali?”**. Simpan istilah teknis di penjelasan dan indeks pencarian. [Atlas dan Kalender](../../../src/components/panels/guide/guideContent.tsx#L406) · [Tips dan istilah optimasi](../../../src/components/panels/guide/guideContent.tsx#L799) · [Kontrak contoh Janji Plot](../../../docs/features.md#L270)

## IV. Root Cause Analysis

| Dugaan awal | Putusan audit | Akar penyebab |
|---|---|---|
| Terlalu banyak informasi pada beranda | **Terverifikasi secara struktural dan runtime.** | Beranda merangkap indeks lengkap, daftar fitur kecil, tips, pintasan, dan privasi. |
| Cognitive overload | **Hipotesis kuat, belum terukur pada penulis.** | Pengguna harus memilih kategori, membaca nama fitur, dan menilai relevansi sebelum menemukan langkah. Tidak ada data waktu tugas atau tingkat kegagalan pengguna. |
| Accordion menyebabkan halaman panjang | **Sebagian benar.** | Panjang awal sudah tinggi saat semua artikel utama tertutup. Menampilkan seluruh koleksi sekaligus lebih menentukan. |
| Fitur relevan sulit ditemukan | **Terverifikasi untuk istilah tertentu.** | Ada nama lama, substring palsu, kata kunci yang hilang, dan sumber konten yang tidak terindeks. |
| Navigasi kategori kurang optimal | **Ketidakselarasan dan luapan terverifikasi.** | Satu deret mencampur domain kerja, ukuran fitur, format konten, dan tujuan pengguna. Dampak relatif tiap masalah perlu uji tugas. |
| Pencarian membuka terlalu banyak penjelasan | **Terverifikasi.** | `searching` secara langsung menentukan semua hasil utama menjadi `isOpen`. |
| Bantuan kontekstual kurang | **Cakupan terbatas terverifikasi.** | Sudah ada pola matang pada lima topik analisis. Belum ada bukti bahwa setiap panel memerlukan ikon bantuan. |
| Panduan sulit tumbuh | **Risiko pemeliharaan dengan contoh drift aktual.** | Nama, lokasi, CTA, dan istilah pencarian dipelihara terpisah dari tujuan UI. Belum ada pemeriksaan yang menjamin sebuah fitur baru dapat ditemukan di Guide. |

## V. Proposal Evaluation

| Usulan | Keputusan | Alasan |
|---|---|---|
| A. Beranda Help Center | **ACCEPT** | Tampilkan pencarian, beberapa tugas awal, kategori studio, dan referensi. Pertahankan “Semua topik” sebagai indeks ringkas bagi pengguna yang sudah hafal nama fitur. |
| Topik “sering dibutuhkan” | **NEEDS VALIDATION** | Belum ada data frekuensi. Gunakan label faktual seperti **Mulai di sini**. Pilihan awal dapat dikurasi berdasarkan tugas yang dapat diselesaikan. |
| B. Documentation Explorer | **MODIFY** | Gunakan daftar kategori dan artikel yang menggantikan isi area baca. Pada tablet 768 px, sidebar kedua memiliki biaya ruang yang nyata. Master-detail dapat diuji kelak pada desktop lebar jika pengguna memang sering membandingkan artikel. |
| C. Progressive disclosure | **ACCEPT** | Beranda → kategori → artikel cukup. Hasil pencarian dan bantuan panel melompat langsung ke bagian tujuan. Pertanyaan lanjutan dapat dibuka di artikel tanpa halaman keempat. |
| D. Detail per fitur | **MODIFY** | Sediakan artikel untuk pekerjaan yang utuh; fitur kecil cukup memperoleh subbagian beralamat. Isi pokoknya ringkasan, lokasi, langkah, dan batasan penting. Contoh, FAQ, serta tautan terkait bersifat selektif. |
| CTA membuka fitur | **MODIFY** | Letakkan satu aksi berlabel spesifik dekat lokasi fitur, misalnya **Buka Pengaturan**. Jika hanya menuju panel induk, tuliskan langkah berikutnya. Saat berasal dari formulir, utamakan **Kembali ke Janji Plot**. |
| E. Pencarian lokal ringkas | **ACCEPT** | Pencocokan JavaScript deterministik cukup untuk korpus ini. Beri bobot pada judul, alias, subjudul, lalu isi. Tampilkan alasan kecocokan dalam satu cuplikan. |
| Fuzzy search, AI, dependency baru | **DEFER** untuk toleransi salah ketik; **REJECT** untuk AI atau dependency baru pada tahap awal | Kasus `backup`, `restore`, dan `Nova` bisa ditangani dengan alias, batas kata, serta ranking. Pertimbangkan fuzzy hanya bila variasi salah ketik terbukti menjadi penyebab kegagalan setelah perbaikan dasar. |
| F. Bantuan kontekstual | **MODIFY** | Teruskan pola ringkasan lokal → panduan penuh. Untuk formulir aktif, bantuan inline atau dialog yang mempertahankan form lebih sesuai. Tooltip hanya untuk arti kontrol singkat. |
| G. Fitur kecil | **ACCEPT** untuk pengelompokan ke induk | Setiap subfitur harus dapat ditemukan dan dilompati langsung. Sediakan indeks “Semua topik” agar pengguna lama tetap dapat memindai koleksi. |
| H. Fitur terkait, mulai menulis, daftar isi | **ACCEPT** secara selektif | Tautan Kontinuitas ↔ Janji Plot menjawab kebingungan nyata secara konseptual. Panduan mulai menulis memberi titik masuk tanpa jargon. Daftar isi lokal layak untuk Atlas dan Kalender. |
| Riwayat, bookmark, sebelumnya/berikutnya | **DEFER** | Pulihkan kueri, posisi, dan hasil saat menekan Kembali terlebih dahulu. Belum ada bukti pengguna perlu mengoleksi artikel atau membaca katalog secara berurutan. |
| Tutorial interaktif, galeri screenshot | **DEFER** | Mahal dijaga ketika UI berubah, terutama lintas tema dan ukuran. Satu gambar terarah dapat diuji bila instruksi spasial Atlas tetap gagal dipahami dari teks. |
| Indikator AI/token | **MODIFY** | Gunakan kalimat bermakna pada tindakan relevan, misalnya “Pencarian ini berjalan lokal” atau “Langkah ini mengirim konteks ke penyedia AI”. Hindari badge berulang pada setiap judul. |

## VI. Design Alternatives Comparison

Skor **1–10**, semakin tinggi semakin cocok. Untuk biaya dan risiko, skor tinggi berarti lebih ringan atau lebih aman. Ini adalah penilaian desain relatif berdasarkan implementasi dan pengamatan di atas. Selisih satu poin belum memiliki signifikansi empiris.

| Kriteria | A · Accordion diperbaiki | B · Explorer lengkap | C · Search-first | D · Kontekstual dahulu | E · Hibrida ringan |
|---|---:|---:|---:|---:|---:|
| Beban informasi awal | 6 | 8 | 9 | 9 | 9 |
| Menemukan fitur yang namanya belum diketahui | 6 | 8 | 5 | 5 | 9 |
| Kejelasan navigasi | 7 | 7 | 7 | 7 | 8 |
| Efisiensi jumlah interaksi | 8 | 6 | 9 | 9 | 8 |
| Belajar bagi pengguna baru | 6 | 8 | 5 | 7 | 9 |
| Efisiensi pengguna lama | 7 | 7 | 9 | 8 | 9 |
| Konsistensi dengan UI studio | 8 | 6 | 8 | 9 | 9 |
| Responsif | 6 | 5 | 9 | 8 | 9 |
| Kelayakan aksesibilitas | 7 | 6 | 8 | 7 | 8 |
| Skalabilitas konten | 5 | 9 | 8 | 6 | 9 |
| Performa yang dapat dicapai | 8 | 7 | 9 | 7 | 8 |
| Kemudahan pemeliharaan | 8 | 6 | 8 | 5 | 8 |
| Ringannya implementasi | 9 | 5 | 8 | 5 | 7 |
| Rendahnya risiko regresi | 9 | 6 | 8 | 5 | 7 |
| Kesesuaian arsitektur | 9 | 6 | 9 | 7 | 9 |

**A layak menjadi tahap awal.** Mengganti hasil pencarian dan membenahi lokasi memberi nilai dengan sedikit perubahan. Kelemahannya muncul ketika topik baru tetap menambah panjang katalog.

**B kuat untuk referensi mendalam**, tetapi menambah model navigasi dan mempersempit tablet. **C unggul untuk pengguna yang mengetahui istilah**, sementara kegagalan `Nova` memperlihatkan betapa rapuh pendekatan itu ketika istilah meleset. **D unggul ketika penulis sudah berada di fitur yang benar**, tetapi tidak membantu orang yang belum tahu harus membuka panel mana.

**E paling sesuai** karena menggunakan satu korpus untuk ketiga perjalanan. Biaya tambahannya terutama terletak pada ID subbagian, pengembalian fokus, dan kontrak panel asal. Itu dapat diuji dan dirilis bertahap.

## VII. Recommended Information Architecture

Gunakan **lima nama studio yang sudah dikenal**, ditambah **Sistem & Data**. Pisahkan tiga hal dalam model informasi: **tempat pembaca mencari**, **lokasi aktual kontrol**, dan **aksi yang benar-benar bisa dibuka**. Sebagai contoh, penghematan token wajar ditemukan di Asisten AI walaupun pengaturannya berada di Sistem.

### Pemetaan 41 entri utama

ID di bawah adalah ID katalog saat ini. Semuanya memperoleh tujuan; beberapa menjadi subbagian artikel induk.

| Kategori usulan | ID lama dan penempatannya |
|---|---|
| **Menulis** | `editor` → Editor dan Magic Edit; `mentions` → menyebut dan memeriksa Codex; `revision-notes` → catatan revisi; `inline-consistency` → peringatan saat menulis; `replace` → ganti seluruh naskah; `snapshots` → riwayat satu bab; `planning` → Papan Rencana dan bab; `stats` → target dan progres menulis. |
| **Dunia & Lore** | `codex`, `codex-fields`, `codex-secret`, `codex-bridge`, `name-forge` → keluarga Kamus Data; `glossary`, `workshop`, `bible`, `factions` → artikel masing-masing; `completeness` → Kesehatan Codex; `orphans` → bagian Saran Entitas di Kesehatan Codex; `lore-graph` → integritas tautan di Codex; `timeline`, `worldcalendar` → kronologi cerita dan penanggalan dunia. |
| **Visual & Peta** | `atlas` → Atlas; `relationships` → Relasi Karakter. Tambahkan jalan masuk tersendiri untuk **Graf Jejaring Lore**, dengan tautan silang ke integritas tautan Codex. |
| **Analisis & Naskah** | `search-scene`, `consistency`, `continuity`, `prose`, `heatmap`, `promises`; `arc` → bagian Lensa Karakter dalam Kontinuitas. |
| **Asisten AI** | `studio` → Diskusi AI; `scribble` → Nova; `snippets` → Snippet; `ai-settings` → penyedia dan model; `ai-optimization` → menghemat token; `context-meter` → membaca anggaran konteks; `dashboard` → membaca penggunaan AI, dengan petunjuk menuju Statistik & Progres di studio Menulis. |
| **Sistem & Data** | `projects`, `export`, `backup` → mengelola novel, mengekspor naskah, serta mencadangkan dan memulihkan ruang kerja. Tautkan Snapshot untuk pembaca yang hanya ingin mengembalikan satu bab. |

Tambahkan **Catatan Novel** ke Menulis dan **Moodboard** sebagai bagian Codex. Bedakan *Catatan Novel*, *catatan untuk bab*, dan *catatan revisi pada kutipan* melalui contoh lokasi dan cakupannya. Untuk Faksi, perbarui artikel yang ada agar pengguna dapat memulai langsung dari panel. [Mode dan nama studio](../../../src/lib/studioNavigation.ts#L24) · [Renderer Catatan Novel](../../../src/components/layout/MainView.tsx#L160) · [Perubahan Faksi dan Moodboard](../../../ROADMAP.md#L7)

### Pemetaan 38 fitur kecil

| Artikel induk | Entri lama yang dipertahankan sebagai bagian atau referensi |
|---|---|
| Antarmuka dan proyek **(4)** | Tema Gelap/Terang, Toggle Sidebar, Ganti nama proyek inline, Log Error. |
| Editor dan bab **(7)** | Mode Fokus, Mode Mesin Tik, Ukuran Teks, Dock menu seleksi, Bandingkan snapshot, Snapshot otomatis pengaman, POV per-bab. |
| Codex dan konsistensi **(3)** | Kategori Codex kustom, Alias Codex, Periksa Ejaan Nama. Tautkan pemeriksaan ejaan dari Editor. |
| Penggunaan dan pengaturan AI **(8)** | Pemilih provider per-aksi, Auto-summarizer, Topik Awal Chat, Smart Auto-Context, Stop & Regenerasi, Kedalaman Konteks, TTL & cap cache/suhu rewrite, Cek koneksi provider. |
| Pencarian dan data **(3)** | Pencarian Global, Bersihkan Cache Penyematan, Sinkronisasi Google Drive. Bedakan pencarian naskah dari pencarian panduan. |
| Atlas **(7)** | Peta Bertingkat, Pohon Hierarki Peta, Kalibrasi Skala & Waktu Tempuh, Sorot Wilayah Yatim, Linimasa Bab Peta, Lompat ke Peta dari Codex, Katalog Wilayah Terpadu. |
| Kalender **(6)** | Kalkulator Perjalanan, Hari Libur & Festival Tahunan, Pelacak Usia Karakter, Audit Kronologi Mundur, Heatmap Tahunan, Mode Zen Kalender. Tautkan usia dari formulir karakter dan audit dari Kontinuitas. |

Kelima tips tetap memiliki tujuan yang dapat dicari: **Blok Seperlunya Saja** → Magic Edit; **Batasi Ukuran Output** dan **Kelompokkan Edit Lore** → penghematan token; **Manfaatkan @Mention** → menyertakan konteks; **Pakai Alat Nol-Token** → memilih analisis lokal. Halaman ringkas “Menghemat token” dapat merujuk kelimanya.

Pertahankan satu referensi **Pintasan & gestur** untuk `@`, `Ctrl+K`, `Ctrl+F`, `Ctrl+H`, `Ctrl+Alt+F`, `Ctrl+Enter`, `Esc`, Enter/dobel-klik untuk geometri Atlas, dan dobel-klik penanda. Indeks juga perlu mengenali variasi spasi serta istilah “cari”, “temukan”, dan “pintasan”. Pindahkan penjelasan **Privasi & Keamanan** ke Sistem & Data dengan tautan dari artikel AI dan cadangan. [Inventaris fitur kecil, tips, dan pintasan](../../../src/components/panels/guide/guideContent.tsx#L785) · [Handler pintasan global](../../../src/hooks/useGlobalEvents.ts#L25)

### Perjalanan empat tipe pengguna

| Pengguna dan tugas | Perjalanan sekarang | Perjalanan yang diusulkan |
|---|---|---|
| Pengguna baru membuat karakter | Harus mengenali istilah Dunia & Codex, membuka Kamus Data, lalu membaca instruksi umum. | **Panduan → Membuat karakter** langsung ke langkah membuat entri kategori karakter. Alternatif lewat Dunia & Lore → Kamus Data. |
| Penulis yang berfokus pada editor menggunakan Magic Edit | Mencari nama fitur membuka tiga artikel. Panduan awal menggabungkan pengenalan editor dan AI. | **Cari “Magic Edit” → Menyunting teks terpilih**. Tunjukkan urutan seleksi, pemanggilan aksi, peninjauan hasil. |
| Penulis dengan lore kompleks mengatur festival | `festival` menampilkan empat kecocokan dan membuka dua artikel panjang. | **Cari “festival” → Kalender Dunia / Festival tahunan**, langsung ke pengaturan tanggal dan pengulangan. Dari formulir Kalender, ringkasan tetap bisa dibaca di tempat. |
| Penulis intensif analisis membedakan Kontinuitas dan Janji Plot | Kedua artikel ada, tetapi pengguna perlu membaca dan menyimpulkan perbedaannya. | Masuk melalui **Memeriksa alur cerita**. Contoh singkat membedakan “tokoh lama tidak disebut” dari “surat yang saya janjikan belum mendapat pengungkapan”. Lanjut ke alat yang sesuai. |
| Pengguna AI berpengalaman menghemat token | `token` membuka 21 artikel dan melewatkan koleksi tips. | **Cari “hemat token” → Menghemat token AI**; cuplikan membedakan pemilihan konteks, batas jawaban, dan alat lokal. |
| Penulis memulihkan naskah | `restore` kosong, `backup` tidak menemukan artikel utama, `cadangan` menemukan beberapa hal. | **Cari “restore” → Memulihkan ruang kerja**. Di awal, bedakan arsip ruang kerja, impor satu novel, dan snapshot satu bab. CTA membuka Pengaturan; konfirmasi pemulihan tetap di alur aslinya. |

## VIII. Proposed UI/UX Concept

Wireframe berikut menunjukkan informasi dan tindakan yang diperlukan. Teks tugas adalah contoh untuk diuji.

```text
BERANDA
Panduan
[ Cari fitur, tugas, atau pintasan                         ]

Mulai di sini
Mulai menulis novel   ·   Membuat karakter   ·   Memulihkan naskah

Telusuri studio
Menulis                Dunia & Lore          Visual & Peta
Analisis & Naskah       Asisten AI            Sistem & Data

Semua topik            Pintasan & gestur     Privasi dan data
```

```text
KATEGORI                           ARTIKEL
Panduan › Dunia & Lore             Panduan › Dunia & Lore › Kalender Dunia
Dunia & Lore                       Mengatur festival tahunan
Kamus Data                         Festival muncul setiap tahun pada
Kalender Dunia                     tanggal yang Anda tentukan.
  Kalender dan penanggalan         Lokasi: Kalender Dunia › Editor Kalender
  Mengatur festival tahunan        [Buka Kalender Dunia]
  Menghitung usia karakter         1. Buka Editor Kalender.
Timeline Cerita                    2. Temukan Hari Libur & Festival.
                                   3. Isi tanggal dan nama, lalu simpan.
                                   Terkait: Melihat festival di kalender
```

```text
HASIL PENCARIAN
[ restore                                           × ]
Cadangan dan pemulihan ruang kerja
Sistem & Data · Memulihkan seluruh ruang kerja dari arsip.

Memulihkan versi satu bab
Menulis · Bandingkan snapshot dengan isi bab sekarang.
```

```text
BANTUAN DI FITUR                    PONSEL
Kalender Dunia                     ‹ Hasil untuk “festival”
[Cara menggunakan]                 Mengatur festival tahunan
  Untuk acara yang berulang,       Lokasi dan langkah
  gunakan Hari Libur & Festival.   [Buka Kalender Dunia]
  [Baca langkah festival]          Satu kolom, satu area gulir
```

**Hierarki visual.** Pertahankan tipografi aplikasi, permukaan terang/gelap, aksen indigo untuk interaksi, dan ukuran baca yang nyaman. Gunakan baris teks dengan judul dan satu ringkasan untuk hasil. Ikon cukup pada kategori atau tindakan yang terbantu olehnya. Lokasi fitur sebaiknya berupa teks yang terbaca di ponsel; label kapital kecil yang terpotong kurang cocok untuk informasi navigasi penting.

**Scroll dan fokus.** Pertahankan satu area gulir utama. Sticky search masuk akal pada daftar panjang; pada artikel, breadcrumb dan tombol kembali lebih penting daripada toolbar permanen. Saat membuka artikel, fokus masuk ke judul atau subbagian tujuan. Saat kembali, kembalikan fokus dan posisi ke hasil yang dipilih. Beri nama aksesibel permanen pada kolom pencarian, tampilkan status kategori secara semantik, dan umumkan jumlah hasil tanpa membacakan seluruh daftar. Hindari animasi tinggi puluhan hasil; hormati reduced motion.

**Pola yang dapat dipinjam.** Beranda Lokakarya sudah menggunakan pencarian, baris navigasi, state fokus, dan ukuran kontrol yang lebih sesuai dengan pekerjaan ini daripada menambah sistem kartu baru. Untuk dialog yang memang diperlukan, `ModalDialog` sudah menangani fokus awal, Tab, Escape, dan pengembalian fokus. [Pola beranda Lokakarya](../../../src/features/codex-workshop/components/WorkshopHome.tsx#L26) · [ModalDialog](../../../src/components/common/ModalDialog.tsx#L17) · [Tema aplikasi](../../../src/contexts/UIContext.tsx#L38)

## IX. Technical Feasibility

**Kelayakan tinggi** untuk beranda, artikel terfokus, dan pencarian lokal. **Kelayakan berbeda per panel** untuk bantuan yang menjanjikan kembali ke keadaan kerja persis sebelumnya.

| Bagian usulan | Penilaian teknis |
|---|---|
| `GuidePanel` | Pertahankan sebagai batas lazy dan pengelola state internal. Beranda, kategori, hasil, dan artikel dapat menjadi lokasi internal di dalam satu `ViewMode='guide'`. |
| `GuideHome`, `GuideArticle` | Pemisahan masuk akal karena memiliki fungsi, fokus awal, dan struktur berbeda. Renderer artikel dapat memakai data ringkasan, langkah, tip, dan FAQ yang sudah ada. |
| `GuideCategory`, `GuideSearch` | Daftar kategori dan hasil dapat memakai pola baris yang sama. Pisahkan komponen ketika perilaku atau aksesibilitasnya memang berbeda. |
| `GuideSidebar` | Belum diperlukan. Sidebar studio dan area konten sudah hadir. Pada desktop lebar, daftar isi lokal artikel merupakan eksperimen yang lebih kecil. |
| `guideSearch` | Layak menjadi fungsi murni yang dapat diuji. Indeks ringan dibentuk ketika panduan dimuat. Normalisasi kapitalisasi, spasi, tanda baca pintasan, dan alias Indonesia/Inggris. Utamakan kecocokan judul/alias dan kata utuh sebelum substring isi. |
| `guideContent`, `guideTypes` | Pertahankan sumber data sekarang, tambahkan ID stabil untuk subfitur, FAQ atau bagian yang perlu dituju. ID artikel tetap terpisah dari `ViewMode`. File tipe sendiri berguna ketika kontraknya dipakai lintas panel. |
| `GuideContextHelp` | Tunda abstraksi visual sampai sedikitnya dua panel membutuhkan perilaku sama. Ringkasan dan target artikel boleh berbagi data sejak awal. Hindari impor seluruh katalog beserta ikon ke setiap panel fitur. |
| `NavigationContext` | Gunakan untuk perpindahan panel aktual dan hormati `Promise<boolean>`. Riwayat pencarian atau breadcrumb panduan cukup lokal. Jangan memperluas union `ViewMode` menjadi satu mode per artikel. |
| `UIContext` | Pertahankan kepemilikan modal dan tema. Tiga aksi modal perlu tetap membuka dialog asli dari artikel, dengan fokus kembali ke pemicu ketika ditutup. |
| `initialTopic` | Terima kelima ID lama, selesaikan ke artikel atau bagian kanonis. Masuk langsung dari fitur harus melewati beranda. Jika berubah saat Guide masih terpasang, perbarui lokasi secara eksplisit; initializer `useState` saat ini hanya berjalan saat mount. |
| Kembali dan persistensi | Simpan asal proyek/panel serta lokasi baca selama perjalanan. Saat kembali dari artikel ke pencarian, pulihkan kueri, hasil, fokus, dan gulir. State ini cukup dalam memori untuk tahap awal. Abaikan target lama setelah ganti proyek. |
| Deep link | Kebutuhan aktual adalah tautan **di dalam aplikasi**. Belum ditemukan kebutuhan URL publik, riwayat browser per artikel, skema Dexie baru, atau sinkronisasi bookmark. ID stabil memberi ruang untuk URL kelak. |
| Performa dan offline | Build lokal memiliki chunk `GuidePanel` **86.091 byte sebelum kompresi**. Pertahankan lazy import di `MainView`. Periksa ukuran chunk dan request startup sesudah perubahan. PWA memiliki aturan precache aset; unduhan service worker dan pemuatan modul saat startup perlu diukur terpisah. |
| Pengujian | Unit untuk indeks, alias, ranking, ID, dan target; pengujian komponen untuk hasil, fokus, dan empty state; Playwright untuk perjalanan lintas panel, modal, viewport, dan pemulihan draf. |

**Pencarian yang saya sarankan:** untuk `restore`, prioritaskan alias tindakan pemulihan ruang kerja, lalu snapshot satu bab. Untuk `Nova`, kecocokan nama aktual harus mengalahkan substring dalam `Xenova`. Untuk `festival`, kembalikan subbagian yang tepat beserta induknya. Saat kosong, tampilkan kueri, pilihan membersihkan, dan jalur kategori. Jika yang cocok adalah FAQ tertutup, buka atau fokuskan pertanyaan itu. Sorotan teks membantu bila menjelaskan kecocokan; gunakan elemen teks semantik pada cuplikan.

**Pencarian global aplikasi.** Semua subfitur harus dapat ditemukan melalui pencarian **seluruh isi Panduan**. Integrasi ke `Ctrl+K` adalah keputusan produk terpisah karena alat itu dipakai untuk melompat ke naskah dan entitas. Bila dibutuhkan kelak, uji satu pilihan eksplisit “Cari di Panduan” agar hasil dokumentasi tidak menggeser hasil bab atau Codex.

[Lazy loading Guide](../../../src/components/layout/MainView.tsx#L27) · [Kontrak navigasi](../../../src/contexts/NavigationContext.tsx#L39) · [Tipe ViewMode](../../../src/types.ts#L133) · [Pencarian global](../../../src/components/common/GlobalSearch.tsx) · [Konfigurasi PWA](../../../vite.config.ts#L35) · [Arsitektur modal dan navigasi](../../../docs/architecture.md#L408)

## X. Risks and Trade-offs

Tingkat kemungkinan berikut adalah estimasi jika redesign dilakukan tanpa mitigasi.

| Risiko | Dampak | Kemungkinan | Mitigasi |
|---|---|---|---|
| Pengguna lama kehilangan jalur yang dihafal | Sedang | Tinggi | Pertahankan Semua topik, alias lama, dan lima `initialTopic`. |
| Fitur kecil tersembunyi terlalu dalam | Tinggi | Tinggi | ID subbagian, hasil mandiri, tautan dari induk, dan audit cakupan 38/38. |
| Bertambahnya klik atau kategori ambigu | Sedang | Sedang | Batasi jalur telusur ke kategori → artikel; tugas, pencarian, dan bantuan panel boleh langsung ke tujuan. |
| Sidebar bertumpuk atau nested scroll | Sedang | Tinggi pada tablet | Satu kolom utama dengan penggantian tampilan; uji dengan sidebar studio terbuka dan tertutup. |
| Ranking mengarahkan pengguna ke prosedur salah | Tinggi untuk pemulihan | Sedang | Bedakan snapshot, impor proyek, dan restore ruang kerja di judul/cuplikan. Uji istilah nyata dan hasil teratas. |
| Deep link atau CTA lama kehilangan tujuan | Tinggi | Sedang | Peta kompatibilitas ID, tes tujuan aktual, dan label jujur bila hanya membuka induk. |
| Draf, pilihan tanggal, atau konteks proyek hilang | Tinggi | Sedang–tinggi menurut panel | Gunakan ringkasan setempat untuk formulir; pertahankan kontrak per panel. Uji ganti proyek serta navigasi yang ditolak. |
| Konten menyimpang lagi dari UI | Tinggi | Tinggi | Gunakan label navigasi kanonis bila tepat; tetapkan lokasi kontrol dan pemilik artikel; cek entri terkait saat fitur berubah. |
| Konten ganda antara bantuan panel dan artikel | Sedang | Tinggi | Ringkasan bersama atau ringkasan pendek dengan tautan ke satu langkah kanonis. |
| Penurunan performa/startup | Sedang | Rendah untuk indeks lokal; meningkat bila katalog diimpor global | Pertahankan batas lazy, ukur chunk dan request, hindari mesin pencarian atau worker tambahan sebelum ada bukti kebutuhan. |
| Regresi keyboard, pembaca layar, atau motion | Tinggi | Sedang | Fokus judul dan pemicu, status hasil, heading yang runtut, kontrol native, tema dan reduced motion diuji. |
| Biaya pemeliharaan screenshot, tutorial, bookmark | Sedang | Sedang | Tunda sampai masalah pengguna yang spesifik membenarkan biaya tersebut. |

## XI. Development Roadmap Proposal

Roadmap repositori saat audit menyatakan belum ada paket implementasi berikutnya yang dijadwalkan. Tahapan berikut merupakan **usulan keputusan produk**. [Roadmap proyek](../../../ROADMAP.md#L3)

| Tahap | Tujuan dan ruang lingkup | Dependensi | Kompleksitas / risiko | Kriteria selesai |
|---|---|---|---|---|
| **1. Fondasi** | Inventaris 93 entri dan privasi, ID stabil, lokasi aktual, alias lama, tujuan CTA, identifikasi isi yang perlu diperbarui. | Katalog dan navigasi saat ini. | Rendah–sedang; risiko editorial pada fitur yang berubah nama. | Semua entri punya tujuan, lima topik kontekstual tetap sah, celah Catatan Novel/Moodboard/Graf dibedakan dengan jelas. |
| **2. Perbaikan UI utama** | Beranda ringkas, daftar kategori, artikel terfokus, aksi kembali, dan hasil awal berupa daftar ringkas. | ID dan renderer artikel. | Sedang; risiko fokus dan hilangnya posisi baca. | Pengguna dapat menelusuri tanpa membuka semua isi; kembali memulihkan posisi. |
| **3. Peningkatan pencarian** | Indeks seluruh jenis konten, alias, ranking, cuplikan, FAQ/subbagian, dan empty state. | Struktur konten stabil; dapat dikembangkan atau diuji lebih awal daripada beranda final. | Rendah–sedang; risiko hasil terlalu luas. | Kueri pembanding pada audit menghasilkan tujuan yang disepakati, termasuk `backup`, `restore`, `Nova`, `Ctrl+K`, dan `festival`. |
| **4. Bantuan kontekstual** | Port lima jalur lama. Uji satu perluasan bernilai tinggi pada Kalender, terutama ketika formulir atau tanggal sedang aktif. | Navigasi dan fokus artikel stabil. | Sedang–tinggi; paling bergantung pada siklus hidup panel. | Draf Janji Plot dan hasil Cek AI terjaga; pembaca Kalender dapat membaca bantuan dan melanjutkan tugas yang sama. |
| **5. Penyempurnaan opsional** | Daftar isi untuk artikel panjang, tautan terkait terkurasi, ilustrasi terarah atau toleransi salah ketik jika diperlukan. | Hasil uji tugas tahap sebelumnya. | Bervariasi; risiko perluasan ruang lingkup. | Hanya dilanjutkan ketika ada kegagalan tugas spesifik yang belum tertangani. |

**Titik keputusan biaya:** jika perlu memilih satu paket kecil, gabungkan inventaris dan koreksi istilah tahap 1 dengan **hasil pencarian ringkas** serta alias prioritas. Ukur kembali enam skenario sebelum membiayai perubahan navigasi yang lebih luas.

## XII. Acceptance Criteria

1. **Cakupan.** Semua **41/41 fitur utama, 38/38 fitur kecil, 5/5 tips, 9/9 pintasan/gestur**, FAQ lama, dan blok privasi memiliki tujuan eksplisit. Setiap penggabungan dapat dilacak dari ID atau judul lama. Catatan Novel, Moodboard, dan Graf Jejaring Lore ditemukan lewat nama UI.
2. **Relevansi.** `backup`, `cadangan`, `restore`, dan `pemulihan` menampilkan pemulihan ruang kerja di tiga hasil pertama. `Nova` dan `Scribble` menemukan artikel Nova. `Ctrl+K` dan `Ctrl + K` menemukan pintasan yang sama. `festival` menuju bagian tahunan. `hemat token` memunculkan petunjuk penghematan.
3. **Presentasi hasil.** Mengetik kueri menampilkan hasil ringkas. Memilih satu hasil membuka satu tujuan. FAQ dan fitur kecil dapat dibuka tepat pada bagian yang cocok. Kueri kosong dan tanpa hasil memiliki perilaku yang jelas.
4. **Efisiensi.** Dari beranda Panduan, artikel utama dapat dijangkau dengan maksimal dua pilihan melalui kategori. Setelah kueri diisi, satu pilihan membawa pembaca ke jawaban. Bantuan langsung dari fitur melewati beranda.
5. **Kompatibilitas.** Kelima topik lama — `promises`, `continuity`, `consistency`, `prose`, `heatmap` — membuka judul atau bagian yang benar. ID lama `arc`, `orphans`, dan `scribble` tetap dapat diselesaikan ke tujuan kanonis.
6. **Keselamatan state.** Draf Janji Plot yang belum disimpan bertahan setelah pergi dan kembali. Hasil Cek AI dan tinjauan Kontinuitas yang sebelumnya dipertahankan tetap tersedia. Pergantian proyek membatalkan asal lama. Kegagalan menyimpan editor tidak meninggalkan pengguna di Panduan.
7. **Modal dan aksi.** Ganti Global, Ekspor, dan Manajer Naskah membuka modal yang benar. Menutup modal mengembalikan fokus ke kontrol yang masuk akal. Membaca bantuan pemulihan tidak menjalankan operasi pemulihan.
8. **Responsif dan aksesibel.** Uji minimal 390, 768, dan 1280 px, tema terang/gelap, sidebar studio terbuka/tertutup, keyboard, zoom, dan reduced motion. Lokasi fitur dan tindakan utama tetap terbaca. Pembaca layar memperoleh nama pencarian, status hasil, judul tujuan, dan urutan fokus yang bermakna.
9. **Performa dan offline.** Bandingkan ukuran chunk, request startup, latensi pencarian lokal, dan pembukaan Panduan dengan baseline pada perangkat yang sama. Katalog penuh tetap di luar jalur render awal editor. Setelah aset aplikasi tersedia offline, membaca dan mencari bantuan berjalan tanpa layanan eksternal.
10. **Pemeliharaan.** Menambahkan satu topik cukup mendaftarkan isi, ID, lokasi/aksi, dan alias yang diperlukan. Pemeriksaan otomatis mendeteksi ID duplikat, target bagian hilang, serta rujukan artikel yang putus. Perubahan label studio tidak mengharuskan penyuntingan salinan yang tersebar.
11. **Uji penulis.** Bandingkan UI sekarang dan konsep dengan enam tugas pada bagian VII. Catat keberhasilan tanpa bantuan, waktu menuju jawaban, salah pilih pertama, dan keberhasilan kembali ke pekerjaan. Sepakati target menggunakan baseline dari sesi ini sebelum menjadikan angka sebagai syarat rilis.

## XIII. Final Recommendation

**Ya, redesign sebanding dengan biaya untuk cakupan hibrida ringan.** Manfaat paling jelas terlihat pada pengguna yang mengetahui tujuannya tetapi belum mengetahui istilah aplikasi. Penulis yang mengetik *restore* seharusnya bisa memahami perbedaan memulihkan satu bab dan seluruh ruang kerja dalam satu daftar hasil. Penulis yang sedang mengisi Janji Plot seharusnya bisa membaca contoh dan kembali ke kalimat yang sedang disusun. Dua kebutuhan itu menuntut pintu masuk berbeda, tetapi dapat dilayani oleh satu sumber panduan.

**Terima** beranda ringan, artikel terfokus, hasil ringkas, tautan langsung ke subbagian, dan pengelompokan fitur kecil. **Sesuaikan** kategori dengan studio sambil mempertahankan akses lintas tugas. **Tolak untuk tahap awal** sidebar dokumentasi permanen, pencarian AI, dan dependency baru. **Tunda** bookmark, riwayat persisten, tutorial interaktif, serta screenshot sistematis.

Sebelum implementasi, keputusan produk yang paling bernilai adalah **memvalidasi bahasa dan jalur masuk**, khususnya untuk pemulihan naskah, penciptaan karakter, dan perbedaan alat analisis. Secara teknis, prioritas validasinya adalah **perilaku kembali per panel**. Janji Plot sudah memberikan standar nyata yang dapat dijadikan pembanding.

## XIV. Evidence, Assumptions and Limitations

| Jenis bukti | Cakupan |
|---|---|
| **Fakta source** | Jumlah entri dihitung dari ekspor katalog. Struktur kategori, heuristik pencarian, sumber FAQ, lima `initialTopic`, normalisasi mode lama, aksi modal, tema, dan kondisi mount panel diperiksa pada checkout `2a997a7`. |
| **Fakta runtime** | Build produksi lokal yang sudah tersedia diperiksa di Chromium dengan profil sementara. Saya mengukur tiga viewport dalam tema terang, memeriksa tampilan gelap desktop/ponsel, menjalankan sebelas kueri, dan memeriksa fokus serta draf Janji Plot pada dua lebar. Akses aset dibatasi ke build lokal. |
| **Bukti tes repositori** | Terdapat E2E terkait alur Janji Plot, Kontinuitas, dan Cek AI. Saya membaca tes yang relevan serta menjalankan perjalanan Janji Plot secara terpisah. Seluruh suite Vitest, E2E, audit screen reader, dan benchmark startup tidak dijalankan dalam audit ini. [Janji Plot](../../../e2e/plotPromises.spec.ts#L30) · [Kontinuitas](../../../e2e/continuityCards.spec.ts#L29) · [Cek AI](../../../e2e/consistencyEvidence.spec.ts#L62) · [Strategi pengujian](../../../docs/testing.md#L50) |
| **Asumsi** | Build lokal yang tersedia cukup representatif untuk mengamati Guide. Jumlah kartu dan perilaku pencarian yang diperiksa konsisten dengan source. Build tidak dibuat ulang, sehingga kesetaraan seluruh bundle terhadap commit tidak ditetapkan. |
| **Hipotesis UX** | Beranda berbasis tugas, hasil ringkas, dan artikel terfokus diperkirakan mempercepat keberhasilan serta mengurangi beban membaca. Besar manfaat dan pilihan istilah terbaik membutuhkan pengujian dengan penulis. |
| **Estimasi teknis** | Skor alternatif, kompleksitas tahap, dan tingkat kemungkinan risiko adalah estimasi relatif. Ukuran chunk adalah ukuran file lokal sebelum kompresi, bukan biaya jaringan atau waktu startup. |
| **Batas verifikasi** | Audit tidak mengukur frekuensi kebutuhan pengguna, kontras seluruh kombinasi warna, performa perangkat fisik kelas bawah, atau semua jalur kembali pada setiap panel. Cakupan konten dipetakan menyeluruh, sedangkan kecocokan setiap kalimat dengan seluruh fitur diperiksa secara terarah. |

Audit selesai pada tahap analisis. Status Git bersih pada akhir pemeriksaan. Tidak ada perubahan implementasi, dependensi, roadmap, commit, atau push.
