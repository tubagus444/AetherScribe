/**
 * Konten Panduan (data-driven) — dipisah dari GuidePanel.tsx agar komponen tetap
 * ramping dan konten mudah tumbuh.
 *
 * Menambah fitur baru = tambahkan satu objek ke FEATURES (atau SMALL_FEATURES untuk
 * fitur mikro). Isi:
 *   - what   : ringkasan 1 kalimat (tampil sebagai pembuka artikel)
 *   - steps  : "Cara pakai" langkah demi langkah
 *   - detail : "Detail & catatan" — nuansa, jebakan, kaitan antar-fitur, hal kecil
 *   - tip    : catatan hemat token (opsional)
 *   - view   : mengaktifkan tombol "Buka <panel>"; actionKey untuk fitur berupa modal
 */

import type { ViewMode } from '@/src/types';

export type GroupId = 'write' | 'world' | 'analysis' | 'ai' | 'output';
export interface Feature {
  id: string;
  group: GroupId;
  title: string;
  where: string;          // lokasi/menu tempat fitur diakses
  what: string;           // apa gunanya (ringkas)
  steps: (string | { title: string; text: string })[];
  browseSummary?: string;
  detail?: string[];      // detail & catatan mendalam
  aliases?: string[];
  questions?: { id: string; question: string; answer: string }[];
  tip?: string;           // tips hemat token (opsional)
  view?: ViewMode;        // untuk tombol "Buka <panel>"
  actionKey?: 'replace' | 'export' | 'project'; // fitur berupa modal
  openLabel?: string;
}

export interface SmallFeature {
  id: string;
  parentId: string;
  aliases?: string[];
  openParent?: boolean;
  title: string;
  where: string;
  desc: string;
}

export const GROUPS: { id: GroupId; title: string; subtitle: string }[] = [
  { id: 'write', title: 'Menulis', subtitle: 'Editor, catatan, dan revisi.' },
  { id: 'world', title: 'Dunia & Codex', subtitle: 'Tokoh, Atlas, Peta Relasi, dan Graf Lore.' },
  { id: 'analysis', title: 'Analisis & Naskah', subtitle: 'Kontinuitas, Janji Plot, dan Gaya Prosa.' },
  { id: 'ai', title: 'Asisten AI', subtitle: 'Diskusi AI, Nova, dan Snippet.' },
  { id: 'output', title: 'Progres, Data & Ekspor', subtitle: 'Rencana bab, target menulis, cadangan, dan ekspor naskah.' },
];

export const FEATURES: Feature[] = [
  // ── MENULIS & EDITOR ───────────────────────────────────────────────────────
  {
    id: 'editor', group: 'write', view: 'write',
    title: 'Editor & Magic Edit (Tanya AI)',
    aliases: ['ubah kalimat', 'sunting kalimat'],
    where: 'Menu: Editor',
    what: 'Kanvas rich-text bebas distraksi. Menyorot teks memunculkan menu mengambang yang jadi pusat semua aksi: AI, konsistensi, dan catatan.',
    steps: [
      'Sorot teks (minimal 5 karakter) → muncul menu mengambang berbentuk pil.',
      'Klik "Tanya AI" untuk membuka Asisten Editor: ketik instruksi bebas di kotak (mis. "buat lebih puitis"), atau pilih aksi cepat bawaan.',
      'Pilih "Beri masukan" untuk mendapat komentar pada kutipan, dengan pertanyaan opsional. Gunakan "Salin" atau "Tutup" di pratinjau.',
      'Tiga aksi bawaan: "Show, don\'t tell" (ubah kalimat pasif jadi aksi), "Senses" (perkaya deskripsi indra), "Intensify" (tingkatkan ketegangan).',
      'Setelah AI memproses, muncul pratinjau "Naskah Asli" vs "Hasil Tenunan". Pilih: "Ganti Teks" (timpa), "Sisipkan di Bawah" (tambah di bawah), atau "Abaikan".',
    ],
    detail: [
      'Selain "Tanya AI", pil menu mengambang juga memuat tombol "Cek Konsistensi" (ungu) dan "Catatan" (amber) — lihat fitur terpisahnya di bawah.',
      'Snippet AI kustom Anda muncul di menu AI pada bagian "Kustom (Personal)", di bawah aksi bawaan.',
      'Bila beberapa kunci provider aktif, ada pemilih provider mini (huruf awal tiap provider) di kanan atas menu AI — kirim aksi ini ke provider tertentu tanpa mengubah setelan global.',
      'Ikon pin (Dock) menyematkan menu di bawah layar agar tak menutupi teks yang sedang Anda baca; posisi ini diingat.',
      'Footer editor menampilkan jumlah kata, karakter, perkiraan waktu baca (~200 kata/menit), dan status simpan (Menyimpan…/Tersimpan).',
    ],
    tip: 'Magic Edit hanya memproses teks yang disorot — sorot seperlunya untuk menghemat token. Instruksi eksplisit ("dalam 50 kata") menekan panjang output.',
  },
  {
    id: 'mentions', group: 'write', view: 'write',
    title: 'Mentions (@) & Sorotan Codex',
    where: 'Di dalam Editor',
    what: 'Cara tercepat mengarahkan perhatian AI ke karakter/lore tertentu tanpa keluar dari layar ketik.',
    steps: [
      'Ketik @ di editor → daftar muncul; pilih karakter, entri Codex, atau bab.',
      'Kata yang cocok dengan nama/alias Codex otomatis bergaris-titik saat Anda mengetik.',
      'Arahkan mouse ke kata bergaris-titik untuk membaca biografinya (tooltip) tanpa membuka menu apa pun.',
    ],
    detail: [
      'Perbedaan penting: sorotan garis-titik itu deterministik (pencocokan nama, gratis). @mention lebih kuat — memaksa AI membaca SELURUH profil entitas itu saat aksi berikutnya.',
      'Karena itu, saat menyuruh AI menulis/mengubah dialog tokoh yang di-@mention, ia sudah tahu kepribadian, gaya bahasa, dan relasinya.',
      'Agar semua variasi nama terdeteksi (mis. "Budi", "Bos Budi", "si Bos"), daftarkan Alias di entri Codex-nya.',
    ],
    tip: '@mention adalah cara paling terfokus menyuntik konteks: AI hanya membaca profil yang Anda tunjuk, bukan seluruh dunia — hemat token sekaligus akurat.',
  },
  {
    id: 'revision-notes', group: 'write', view: 'write',
    title: 'Catatan Revisi (margin notes)',
    where: 'Editor: tombol "Catatan" di menu seleksi → panel "Catatan Revisi"',
    what: 'Tempel catatan pada bagian teks tertentu ("perbaiki tempo di sini", "cek nama") tanpa mengotori naskah. Cocok untuk pass revisi.',
    steps: [
      'Sorot teks → klik "Catatan" (ikon nota kuning) di menu mengambang. Bagian teks itu ditandai.',
      'Panel "Catatan Revisi" terbuka dengan editor catatan; tulis isinya, simpan dengan tombol Simpan atau Ctrl+Enter.',
      'Klik kutipan sebuah catatan untuk melompat & menyorot teksnya di editor.',
      'Tandai selesai (ikon centang ganda) — catatan jadi tercoret & redup; hitungan "N terbuka" di header berkurang.',
    ],
    detail: [
      'Catatan menempel pada teks (bukan posisi tetap), jadi tetap benar walau Anda menyunting bagian lain.',
      'Setiap catatan bisa diedit ulang, ditandai selesai/belum, atau dihapus dari panel.',
      'Berbeda dari Snapshots (menyimpan versi) — Catatan Revisi hanya penanda tugas untuk diri sendiri, tidak mengubah isi bab.',
    ],
  },
  {
    id: 'inline-consistency', group: 'write', view: 'write',
    title: 'Konsistensi Inline (garis bawah)',
    where: 'Di dalam Editor',
    what: 'Menandai potensi kontradiksi & salah-eja langsung di bawah teks. Merah menandai kandidat salah eja nama, teal menandai glosarium, dan ungu menandai kutipan dari pemeriksaan AI.',
    steps: [
      'Garis bawah MERAH putus-putus = Buku Gaya: kata berhuruf kapital yang MIRIP tapi tak persis nama/alias Codex (kandidat salah-eja). Deterministik & nol token; arahkan mouse untuk melihat saran ejaan yang benar.',
      'Garis bawah UNGU = temuan AI. Pemicu utama: sorot teks → tombol "Cek Konsistensi" di menu mengambang (on-demand, pakai token).',
      'Arahkan mouse ke garis bawah untuk membaca penjelasan temuannya.',
    ],
    detail: [
      'Buku Gaya (garis merah) bisa dimatikan lewat menu "Tampilan" di editor → "Periksa Ejaan Nama" (default menyala; sepenuhnya gratis token).',
      'Mode otomatis-saat-idle untuk lapisan AI (memeriksa paragraf sendiri saat Anda berhenti mengetik) TERSEDIA tapi default MATI. Nyalakan di Pengaturan (toggle "ai_inline_consistency") hanya bila Anda siap dengan konsumsi token pasif.',
      'Hasil AI di-cache per-paragraf dan tidak diperiksa ulang selama teksnya tak berubah — jadi mengulang buka bab tidak membakar token lagi.',
      'Cache ungu juga bertahan setelah refresh halaman (disimpan lokal), sehingga garis bawah muncul lagi tanpa memanggil AI ulang.',
    ],
    tip: 'Biarkan mode otomatis mati; jalankan "Cek Konsistensi" hanya pada paragraf yang Anda ragukan. Itu memberi kendali penuh atas token.',
  },
  {
    id: 'replace', group: 'write', actionKey: 'replace', openLabel: 'Buka Ganti Global',
    title: 'Cari & Ganti Seluruh Naskah',
    where: 'Ikon ⇄ di bilah atas (Header)',
    what: 'Ganti sebuah kata/nama di SEMUA bab sekaligus — bukan hanya bab yang sedang dibuka.',
    steps: [
      'Klik ikon ⇄ di header → ketik kata yang dicari dan penggantinya. Modal menampilkan jumlah kecocokan per bab beserta cuplikan konteks.',
      'Aktifkan "Aa" (case-sensitive) atau ".*" (regex) bila perlu. Mode regex mendukung backref seperti $1.',
      'Klik "Ganti Semua" untuk seluruh bab, atau tombol "Ganti" per bab untuk kendali lebih halus. Klik judul bab untuk melompat ke sana.',
    ],
    detail: [
      'Aman terhadap data-loss: bab yang sedang Anda buka disimpan lebih dulu, penggantian dilakukan, lalu bab dimuat ulang — tidak ada perubahan editor yang hilang.',
      'Berbeda dari Cari & Ganti dalam-bab (Ctrl+H di footer editor) yang hanya menyentuh bab aktif. Yang ini lintas-bab.',
      'Ideal untuk mengganti nama tokoh/tempat setelah revisi worldbuilding. Setelahnya, perbarui juga entri Codex terkait.',
    ],
  },
  {
    id: 'search-scene', group: 'write', view: 'search',
    title: 'Cari Adegan (pencarian semantik)',
    where: 'Analisis & Naskah ? Cari Adegan',
    what: 'Temukan adegan berdasarkan MAKNA, bukan kata persis — mis. "protagonis merasa dikhianati" walau kata itu tak muncul. Nol token.',
    steps: [
      'Kali pertama: klik "Bangun indeks". Aplikasi meng-embed adegan naskah secara lokal (progress bar muncul; tanpa token AI).',
      'Ketik deskripsi adegan/momen yang Anda ingat, tekan Enter.',
      'Hasil diurutkan dengan skor "% cocok"; klik sebuah kartu untuk melompat ke bab & menyorot posisinya di editor.',
      'Setelah menulis lagi, klik "Perbarui indeks" — hanya bab yang berubah yang di-embed ulang (cepat).',
    ],
    detail: [
      'Memakai model embedding lokal (Xenova/all-MiniLM-L6-v2) di dalam browser — data tak keluar perangkat dan tidak ada biaya token.',
      'Indeks disimpan di IndexedDB, jadi bertahan antar sesi; cukup "Perbarui" secara berkala, tak perlu bangun ulang dari nol.',
      'Berbeda dari Cari & Ganti (mencari kata literal). Cari Adegan memahami maksud — berguna saat Anda ingat "apa yang terjadi" tapi lupa kata persisnya.',
    ],
    tip: 'Sepenuhnya lokal & gratis token — pakai sebebasnya. Kualitas hasil ikut membaik setelah indeks diperbarui.',
  },
  {
    id: 'snapshots', group: 'write', view: 'write',
    title: 'Snapshots (Riwayat Versi)',
    aliases: ['kembalikan versi bab', 'pulihkan versi bab'],
    where: 'Panel kanan Editor',
    what: 'Mesin waktu per bab. Penyelamat saat sebuah revisi besar ternyata salah arah dan Anda ingin kembali.',
    steps: [
      'Buka panel "Riwayat Versi" dari sisi kanan editor.',
      'Sebelum perombakan besar, isi "Nama snapshot…" (mis. "Sebelum ubah ending") lalu klik ikon kamera untuk mengabadikan kondisi bab.',
      'Pada tiap snapshot: klik "Bandingkan" untuk melihat diff terhadap naskah sekarang, atau "Pulihkan" untuk mengembalikan isinya.',
    ],
    detail: [
      'Snapshot berlabel "Otomatis" (amber) dibuat sistem sebelum aksi destruktif — mis. tepat sebelum sebuah pemulihan — jadi pemulihan pun bisa dibatalkan.',
      'Pulihkan meminta konfirmasi dan membuat snapshot otomatis dari naskah sekarang lebih dulu, sehingga tidak ada versi yang benar-benar hilang.',
      'Snapshot manual bertahan sampai Anda hapus; snapshot per bab, bukan per proyek.',
    ],
  },

  // ── DUNIA, LORE & CODEX ────────────────────────────────────────────────────
  {
    id: 'codex', group: 'world', view: 'codex',
    title: 'Kamus Data / Codex',
    where: 'Menu: Kamus Data',
    what: 'Ensiklopedia dunia Anda (karakter, lokasi, item, dll) — memori jangka panjang proyek yang otomatis jadi konteks AI.',
    steps: [
      'Buat entri per kategori. Ada 6 kategori bawaan, plus kategori kustom buatan Anda (mis. "Faksi", "Ras") lengkap dengan ikon & warna lewat pengelola kategori.',
      'Isi deskripsi; tambahkan Alias (variasi nama) agar semua bentuk terdeteksi di naskah dan oleh AI.',
      'Gunakan "Lengkapi via AI" untuk memperkaya deskripsi sebuah entri, atau buka Lokakarya untuk membangunnya lewat diskusi.',
    ],
    detail: [
      'Setiap entri otomatis dikenali di naskah (sorotan garis-titik) dan menjadi bahan konteks di semua jalur AI (Magic Edit, Studio, Konsistensi).',
      'Menghapus kategori kustom mengalihkan entri terkait ke kategori "other", bukan menghapusnya.',
      'Enrichment AI bawaan hanya memakai 6 kategori inti; kategori kustom bersifat manual (Anda yang mengisi).',
    ],
    tip: 'Selesaikan editing Codex/Bible dulu sebelum sesi menulis — mengedit lore membatalkan cache prompt sehingga panggilan AI berikutnya jadi lebih mahal.',
  },
  {
    id: 'codex-fields', group: 'world', view: 'codex', openLabel: 'Buka Kamus Data',
    title: 'Template field per kategori (bestiari, herbologi, dll)',
    where: 'Kamus Data → pengelola "Kategori" → ikon sliders pada kategori kustom',
    what: 'Beri kategori kustom field terstruktur khas (mis. Bestiari: Habitat, Kelemahan Fatal, Level Ancaman) — satu mekanisme menggantikan banyak "modul" terpisah.',
    steps: [
      'Buka "Kategori" → buat/pilih kategori kustom (mis. "Bestiari") → klik ikon sliders untuk mengelola field.',
      'Tambahkan field: beri nama, pilih tipe (teks singkat / teks panjang / angka / pilihan). Untuk "pilihan", isi opsinya (pisahkan koma).',
      'Buat/ubah entri berkategori itu → seksi "Detail {kategori}" muncul otomatis dengan field tadi untuk diisi.',
    ],
    detail: [
      'Nilai field tampil ringkas di kartu (≤2 field kunci) dan lengkap di detail entri.',
      'Nilai IKUT ke AI (Cek Konsistensi bisa menangkap kontradiksi anatomi/kelemahan) dan ke ekspor Markdown Codex.',
      'Hanya kategori kustom yang bisa punya field; 6 kategori bawaan tetap polos. Menghapus field tak menghapus nilai lama di entri (tersembunyi hingga entri disimpan ulang).',
    ],
    tip: 'Deterministik & nol token: satu fitur ini menggantikan modul bestiari/herbologi/artefak/quest terpisah — cukup buat kategori + field-nya.',
  },
  {
    id: 'codex-secret', group: 'world', view: 'codex', openLabel: 'Buka Kamus Data',
    title: 'Kebenaran Tersembunyi (kanon vs rahasia penulis)',
    where: 'Form entri Codex: kotak ungu "Rahasia penulis"',
    what: 'Simpan yang BENAR-BENAR terjadi terpisah dari yang diketahui pembaca — untuk mystery-box & dramatic irony, tanpa bocor ke naskah.',
    steps: [
      'Centang "Rahasia penulis" agar SELURUH entri disembunyikan dari pembaca (mystery-box: entitas yang keberadaannya sendiri masih rahasia).',
      'Atau isi "Kebenaran tersembunyi" pada entri yang tetap publik — pola "Dunia percaya… / Yang sebenarnya…" (mis. raja yang tampak bijak, sebenarnya dalang kudeta).',
      'Entri rahasia bertanda ikon mata-tercoret di kartu & detailnya.',
    ],
    detail: [
      'Yang disembunyikan TIDAK muncul di sorotan editor, saran @-mention, maupun ekspor Codex.',
      'Tetapi TETAP diberikan ke AI: Cek Konsistensi bisa menangkap bila prosa keceplosan membocorkan atau bertentangan dengan rahasia sebelum saatnya reveal.',
      'Penanda "reveal di bab N" + deteksi kebocoran otomatis direncanakan menyusul (fase 2).',
    ],
    tip: 'Nol biaya tambahan: rahasia menumpang knowledge base yang sudah dikirim ke AI. Gunakan untuk menjaga twist tetap konsisten sepanjang novel panjang.',
  },
  {
    id: 'codex-bridge', group: 'world', view: 'codex', openLabel: 'Buka Kamus Data',
    title: 'Impor/Ekspor Codex (jembatan teks ⇄ Markdown)',
    where: 'Kamus Data: tombol "Tempel teks" (form entri baru) & "Ekspor" (header)',
    what: 'Isi entri Codex dengan menempel teks lore terstruktur, dan ekspor seluruh Codex ke berkas Markdown. Deterministik & nol token.',
    steps: [
      'Untuk mengisi dari teks, pilih "Buat entri manual" → "Tempel teks" → tempelkan satu blok (heading + isi, mis. "#### Ironhaven — Kota Dermaga" lalu deskripsinya) → "Isi form dari teks".',
      'Form terisi otomatis: heading jadi Nama; sufiks "— X" atau "(X)" jadi Alias; sisanya jadi Deskripsi. Tinjau, betulkan kategori bila perlu, lalu Simpan.',
      'Ekspor: di header Kamus Data klik "Ekspor" → mengunduh berkas .md berisi semua entri, dikelompokkan per kategori & diurutkan A–Z (lengkap alias/tag).',
    ],
    detail: [
      'Tempel-teks hanya muncul saat membuat entri BARU (bukan mengedit). Bila teks berisi beberapa blok/heading, hanya blok pertama yang dipakai — pola "satu entitas per tempel".',
      'Ekspor bersifat SATU ARAH (Codex → Markdown): untuk cadangan yang terbaca, versioning git, cetak/berbagi, atau menyunting lore di editor luar. Tidak ada sinkronisasi balik otomatis.',
      'Untuk memasukkan BANYAK entri sekaligus dari berkas lore lama, gunakan jalur "Impor Novel" (Pengaturan → Backup) memakai berkas ekspor per-novel — masuk sebagai proyek baru, non-destruktif.',
    ],
    tip: 'Seluruhnya lokal & nol token. Tempel-teks memangkas entri manual; ekspor rutin memberi cadangan lore yang enak dibaca & mudah di-diff.',
  },
  {
    id: 'name-forge', group: 'world', view: 'codex', openLabel: 'Buka Kamus Data',
    title: 'Cari ide nama',
    where: 'Formulir Codex, di bawah Nama Entri',
    what: 'Coba nama untuk tokoh, tempat, atau entri lain dengan merangkai bunyi secara lokal.',
    steps: [
      'Saat membuat atau mengubah entri, klik Cari ide nama.',
      'Pilih Lembut atau Keras untuk mencoba gaya bunyi. Klik Cari lagi untuk melihat pilihan lain.',
      'Klik nama untuk mengisi formulir. Anda bisa menyuntingnya sebelum menyimpan entri.',
    ],
  },
  {
    id: 'glossary', group: 'world', view: 'glossary', openLabel: 'Buka Glosarium',
    title: 'Glosarium istilah in-world',
    where: 'Menu: Glosarium (grup Dunia & Lore)',
    what: 'Jaga konsistensi ejaan istilah NON-nama (satuan, kalender, pangkat, idiom) — generalisasi "Buku Gaya" di luar nama Codex. Deterministik & nol token.',
    steps: [
      'Tambahkan istilah baku (mis. "liga", "Bulan Sabit") beserta definisi & kategori opsional.',
      'Isi "Varian ejaan salah" (mis. "leage, liege") — ejaan keliru yang ingin Anda tangkap.',
      'Di editor, istilah tak baku digarisbawahi teal putus-putus dengan saran ejaan baku (arahkan mouse).',
    ],
    detail: [
      'Dua jenis temuan: varian yang Anda deklarasikan (presisi mutlak) + kandidat salah-eja mirip istilah baku (dibatasi ke kata berkapital agar tak salah-tanda).',
      'Underline teal berbeda dari merah "Periksa Ejaan Nama" (yang khusus nama Codex). Toggle terpisah "Periksa Glosarium" di menu Tampilan.',
    ],
    tip: 'Sepenuhnya lokal & gratis token. Untuk istilah huruf-kecil (satuan/pangkat), andalkan daftar "Varian" karena deteksi mirip hanya untuk kata berkapital.',
  },
  {
    id: 'workshop', group: 'world', view: 'workshop', openLabel: 'Buka Lokakarya',
    title: 'Lokakarya Codex (buat/edit via diskusi AI)',
    where: 'Tab "Lokakarya" di Dunia & Lore, tombol "Buat entri dengan AI" di header Codex, atau "Kembangkan [nama] di Lokakarya" di detail entri',
    what: 'Bahas ide untuk entri Codex di Diskusi dan tinjau isinya di Draf Entitas.',
    steps: [
      'Untuk merancang entri baru lewat diskusi, pilih "Buat entri dengan AI" di header Kamus Data. Diskusi dapat mengisi draf otomatis. Gunakan "Tarik dari diskusi" untuk meringkas percakapan ke draf.',
      'Untuk mengembangkan entri yang sudah ada, pilih "Kembangkan [nama] di Lokakarya" di detail entri. Sunting sendiri kolom yang ingin diubah.',
      'Di halaman entitas, lihat kategori, alias, tag, dan cuplikan deskripsi. Pilih topik untuk melanjutkan diskusi atau "Lihat profil di Codex" untuk membuka detail lengkap.',
      'Dalam obrolan entitas, buka tab "Naskah" di panel kanan atau tombol "Lihat kemunculan" di ponsel untuk membaca kutipan dan memilih rujukan.',
      'Buka "Konteks permintaan" di bawah pertanyaan untuk melihat rujukan, profil, bab, relasi, dan model yang tercatat.',
      'Saat draf siap, pilih tombol simpan. Untuk entri yang sudah ada, periksa ringkasan perubahan dan konfirmasi.',
      'Pilih "Perbarui dari naskah" di detail entri untuk meninjau usulan tambahan deskripsi berdasarkan kutipan bab.',
    ],
    detail: [
      'Buka "Alias dan tag" untuk menyunting detail tambahan. Tombol "Audit" menawarkan "Audit lore" untuk membandingkan entri dengan Codex, Story Bible, dan relasi, serta "Audit naskah" untuk memakai cuplikan bab. Hasilnya tampil di obrolan.',
      'Pesan yang belum dikirim dan pilihan dari "Lampirkan rujukan" tersimpan per percakapan. Setelah draf disimpan ke Codex, percakapannya tersedia di riwayat entri baru.',
      'AI tidak pernah menulis ke database sendiri — Anda selalu pemegang keputusan simpan. Riwayat Lokakarya terpisah dari Studio Asisten.',
    ],
  },
  {
    id: 'orphans', group: 'world', view: 'completeness', openLabel: 'Buka Kesehatan Codex',
    title: 'Saran Entitas',
    where: 'Dunia & Lore ? Kesehatan ? Saran Entitas (Yatim)',
    what: 'Menemukan nama-diri yang sering muncul di naskah tapi belum tercatat di Codex — agar tak ada tokoh/tempat terlewat.',
    steps: [
      'Di Kesehatan Codex, pilih tab Saran Entitas (Yatim) untuk melihat kandidat: nama berhuruf kapital yang berulang namun belum punya entri Codex, beserta frekuensinya.',
      'Tambahkan kandidat relevan ke Codex sekali klik; AI dapat membantu mengisi deskripsi awalnya.',
    ],
    detail: [
      'Ini kebalikan dari pencocokan biasa: alih-alih menyorot yang sudah ada di Codex, ia mencari yang BELUM ada.',
      'Berjalan deterministik & lokal (nol token); enrichment deskripsi barulah opsional memakai AI.',
    ],
  },
  {
    id: 'completeness', group: 'world', view: 'completeness', openLabel: 'Buka Kesehatan Codex',
    title: 'Kelengkapan Dunia (status & TODO lore)',
    where: 'Menu: Dunia & Lore → Kelengkapan Dunia',
    what: 'Peta seberapa matang tiap bagian worldbuilding Anda: status kematangan per entri (Solid/Parsial/Rangka) plus daftar pekerjaan (TODO) yang tersisa.',
    steps: [
      'Di form entri Codex, tetapkan Status kelengkapan (atau biarkan "Otomatis" — alat menyarankan dari kepadatan isi) dan tuliskan catatan/TODO (satu baris per item).',
      'Buka Kelengkapan Dunia untuk melihat rekap: persentase solid, rincian per kategori, daftar entri "Masih Rangka", dan semua TODO tersisa.',
      'Klik entri atau item TODO untuk langsung melompat ke detailnya di Kamus Data dan menggarapnya.',
    ],
    detail: [
      'Filosofi "penulis mendeklarasikan, alat membukukan": status yang Anda set menang; bila kosong, badge menampilkan saran (bertanda "?") tanpa mengubah data.',
      'Deterministik & nol token — murni metadata alur kerja. Status/TODO TIDAK diberikan ke AI maupun ekspor manuskrip.',
      'Berguna untuk melihat bagian dunia mana yang masih kerangka dan perlu diprioritaskan sebelum menulis jauh.',
    ],
    tip: 'Nol token: hanya menghitung & meringkas data yang sudah ada.',
  },
  {
    id: 'relationships', group: 'world', view: 'relationships',
    title: 'Relasi Karakter (Peta Hubungan)',
    where: 'Visual & Peta ? Peta Relasi',
    what: 'Panel untuk mencatat & mengelola ikatan dan konflik antar entitas Codex. Relasi dibaca AI secara pasif saat menulis dialog agar sentimen antar tokoh terjaga.',
    steps: [
      'Pilih karakter di daftar kiri (terurut otomatis per jumlah koneksi; centang "Hanya yang terhubung" untuk menyaring) — hubungannya tampil di panel kanan.',
      'Tekan "Koneksi Baru" untuk menautkan ke entitas lain, pilih jenis hubungan (Teman, Musuh, Keluarga, Kekasih, Sekutu, Tinggal di, Memiliki, Lainnya), lalu isi deskripsi opsional.',
      'Saat AI menulis percakapan antar keduanya, ia otomatis tahu sentimen mereka tanpa Anda ingatkan.',
    ],
    detail: [
      'Label hubungan sadar-arah: mis. "Memiliki" dari sisi sumber tampil "Dimiliki oleh" dari sisi target.',
      'Diagram ikatan muncul saat sebuah karakter punya ≥2 koneksi; untuk satu koneksi cukup kartunya.',
      'Relasi ikut menjadi bahan Cek Konsistensi & Peta Kontinuitas (mis. mendeteksi relasi yang dua tokohnya tak pernah bertemu di naskah).',
    ],
  },
  {
    id: 'factions', group: 'world', view: 'factions',
    title: 'Faksi & Kelompok',
    where: 'Menu: Faksi & Kelompok',
    what: 'Mengelompokkan entitas jadi faksi (kerajaan/ordo/kubu) lalu menampilkan politik antar-kelompok. Nol token, deterministik — menumpang tag & relasi yang sudah ada.',
    steps: [
      'Di panel Faksi, pilih ?Buat faksi atau kelompok?, isi nama, lalu simpan. Untuk entri yang sudah ada, kamu juga bisa mengaktifkan pengaturan faksi dari Codex.',
      'Buka sebuah entri Codex (mis. "Kerajaan Merah"), aktifkan "Jadikan Faksi / Kelompok", lalu tentukan tag keanggotaan (default = nama entri).',
      'Beri tag keanggotaan yang sama pada entri anggotanya (karakter/tempat), atau pakai "Tambah anggota" di panel ini.',
      'Panel menampilkan anggota tiap faksi + hubungan antar-faksi: status yang KAMU deklarasikan berdampingan dengan potret relasi antar-anggota.',
    ],
    detail: [
      'Dua sinyal disajikan netral tanpa penghakiman: "Deklarasi" (kebenaran penulis, mis. Sekutu) + "Antar-anggota" (potret relasi anggota, mis. 3× Musuh). Sekutu yang anggotanya bermusuhan itu SAH — bukan error.',
      'Catatan "kenapa bersekutu/bermusuhan" ditulis di kolom catatan tiap deklarasi (tersimpan sebagai deskripsi relasi antar entri faksi).',
      'Faksi = entri Codex ber-tag keanggotaan; menandai/mengedit di sini juga memperbarui data Relasi & Codex yang sama.',
      'Mode Kanvas (toggle Daftar/Kanvas di kanan atas): tata kartu faksi seperti papan politik — seret untuk memindah (posisi tersimpan), tarik titik ○ di tepi kartu untuk menghubungkan dua faksi, klik kartu untuk detail (drawer kanan). Garis diwarnai per tipe relasi (tegas = dideklarasikan, putus-putus = potret turunan). Tombol Snap merapikan ke grid; "Susun rapi" menata ulang otomatis.',
    ],
  },
  {
    id: 'lore-graph', group: 'world', view: 'codex', openLabel: 'Buka Kamus Data',
    title: 'Integritas tautan Codex',
    aliases: ['Integritas Graf Lore', 'backlink', 'tautan menggantung'],
    where: 'Kamus Data (Codex): detail entri + banner di atas daftar',
    what: 'Menjaga tautan antar-entri Codex tetap utuh: menampilkan "siapa yang menyebut entri ini" (backlink) dan menandai relasi/janji plot yang menunjuk entri yang sudah dihapus.',
    steps: [
      'Buka sebuah entri — bagian "Disebut oleh" mendaftar entri lain yang menyebut namanya di deskripsi, plus janji plot yang dibayar entri ini. Klik untuk melompat ke entri sumber.',
      'Bila ada referensi menggantung, banner amber muncul di atas daftar Codex — buka untuk meninjau.',
      'Tekan "Hapus" (relasi yatim) atau "Lepas" (tautan janji yatim) untuk membersihkan referensi yang menunjuk entri yang sudah tiada.',
    ],
    detail: [
      'Melengkapi sorotan MAJU di deskripsi (nama entri lain otomatis jadi tautan) dengan arah SEBALIKNYA — backlink yang selama ini tak terlihat dari sisi entri yang ditunjuk.',
      'Menghapus entri otomatis membersihkan relasinya; banner menangkap sisa yatim dari data lama atau tautan janji plot (yang tak ikut terhapus saat entri dihapus).',
      'Menyoal konsistensi lore ITU SENDIRI (bukan prosa) — itu sebabnya ia tinggal di Codex, bukan di Peta Kontinuitas.',
    ],
    tip: 'Deterministik & nol token — satu pemindaian nama+alias tanpa AI; aman dijalankan kapan saja.',
  },
  {
    id: 'atlas', group: 'world', view: 'atlas',
    title: 'Atlas Dunia (peta interaktif & bertingkat)',
    where: 'Visual & Peta ? Peta Atlas',
    what: 'Kanvas peta multilayer offline: unggah gambar peta, tandai lokasi/wilayah/rute, kalibrasi skala nyata, hitung waktu tempuh rute, bangun hierarki sub-peta bertingkat, dan lacak kontinuitas kehadiran adegan. Sepenuhnya lokal, nol token.',
    steps: [
      'Unggah gambar peta (PNG/JPG/WEBP/GIF, maks 5 MB — otomatis dioptimalkan). Anda bisa memiliki banyak peta per proyek (dunia, benua, kota, denah kastil).',
      'Tandai fitur geografis dengan alat "Pin", "Area", atau "Rute". Untuk rute, pilih Lurus atau Melengkung, lalu klik titik-titik di peta. Hapus titik terakhir dengan tombol atau Backspace. Dobel-klik atau Enter untuk menyimpan, Esc untuk mengosongkan draf.',
      'Kalibrasi Skala (tombol "Skala"): tarik garis sepanjang mistar skala grafis di peta, lalu masukkan jarak nyata (mis. 100 km). Rute otomatis menampilkan jarak riil dan waktu tempuh berdasarkan metode perjalanan (Jalan Kaki, Kuda, Kapal, dll di tombol "Kecepatan").',
      'Katalog Wilayah & Direktori Semesta: Sidebar kanan otomatis menampilkan katalog seluruh wilayah (tab "Peta Ini" dan "Semua Peta"). Dilengkapi pencarian instan, filter jenis (Area/Pin/Rute), filter Yatim, dan tombol kembali "← Daftar Wilayah".',
      'Peta Bertingkat (Sub-Maps): pilih Pin atau Area → tautkan ke sub-peta di sidebar lewat Kartu Pratinjau Sub-Peta. Penanda portal berpendar terang di kanvas; dobel-klik penanda untuk langsung menjelajahi sub-peta.',
      'Navigasi Cepat & Pohon Peta: gunakan bilah remah roti (breadcrumbs) di atas atau tombol melayang "← Kembali ke [Peta Induk]" di kanvas. Klik tombol "Pohon" di toolbar untuk melihat pohon hierarki seluruh peta dunia novel Anda.',
      'Analitik Kontinuitas: aktifkan tombol "Yatim" (deteksi lokasi yang belum pernah dikunjungi di naskah), "Linimasa" (slider bab untuk meredupkan penanda bab masa depan), "Heatmap" (konsentrasi aktivitas adegan), dan "Kabut" (menyamarkan rahasia penulis).',
    ],
    detail: [
      'Katalog Wilayah Terpadu: Sidebar kanan dual-mode menampilkan daftar wilayah terindeks saat tidak ada penanda dipilih. Tab "Semua Peta" mengelompokkan wilayah per peta novel dengan teleportasi 1-klik (otomatis berganti peta dan meluncurkan kamera langsung ke wilayah target). Anda juga bisa menutup sidebar dengan tombol "Wilayah" di toolbar untuk memaksimalkan kanvas.',
      'Peta Bertingkat & Memori Spasial: Penanda portal memiliki cincin pendar pulsa (pin) atau badge interaktif di pusat poligon (area). Saat kembali ke peta induk lewat breadcrumbs atau tombol melayang kanvas, aplikasi mengingat penanda asal dan secara halus memusatkan kamera kembali ke titik tersebut.',
      'Pohon Hierarki Peta: Tombol "Pohon" membuka direktori visual pohon relasi (Peta Dunia → Benua → Kota), status peta aktif, pencarian instan, dan daftar peta mandiri yang belum tertaut.',
      'Deep-Link Balik dari Codex: Entri Codex lokasi/faksi/tokoh yang ditandai di peta memiliki tombol ikon MapPin ("Lihat di Peta"). Sekali klik langsung berpindah ke peta yang tepat, memusatkan kamera, dan membuka panel detailnya.',
      'Wilayah Yatim (Orphan Markers): Mengidentifikasi lokasi yang belum memiliki entri Codex atau belum pernah menjadi latar adegan di bab mana pun (mengecek nama & sebutan region); lokasi aktif diredupkan (ghosting) agar yang belum ditulis terlihat jelas.',
      'Estimasi Jarak & Waktu Tempuh: Jarak rute dihitung secara matematis berdasarkan kalibrasi piksel. Tombol "Kecepatan" memungkinkan Anda membuat profil transportasi kustom (mis. Naga Terbang: 150 km/hari, Gerobak: 20 km/hari).',
      'Mode Kabut Rahasia: Penanda yang menaut entri berkategori "Rahasia Penulis" (hidden: true) otomatis disamarkan namanya menjadi "??? (Lokasi Rahasia)" dengan pendar ungu kabut (FOG_HEX) dan sensor deskripsi ramah spoiler.',
      'Heatmap Kehadiran: Memvisualisasikan frekuensi dan bobot sebutan adegan per wilayah secara native di atas kanvas Leaflet tanpa dependensi luar.',
      'Penyuntingan Geometri: Pilih penanda → "Ubah posisi/bentuk": seret titik untuk memindah, klik titik-tengah untuk menambah lekukan, klik-kanan titik untuk menghapus.',
    ],
    tip: 'Seluruh komputasi analitik (skala, jarak, pohon hierarki sub-peta, wilayah yatim, linimasa bab, heatmap) berjalan 100% lokal & gratis token. Gambar peta disimpan lokal di IndexedDB dan disertakan dalam Ekspor Cadangan Novel penuh.',
  },
  {
    id: 'worldcalendar', group: 'world', view: 'worldcalendar', openLabel: 'Buka Kalender Dunia',
    title: 'Kalender Dunia (era, festival, usia tokoh, kalkulator & audit)',
    where: 'Menu: Dunia & Lore → Kalender Dunia',
    what: 'Rancang penanggalan in-world (bulan, minggu, musim, era, festival tahunan), nikmati layout 2-kolom lapang & heatmap tahunan, pantau usia karakter dinamis, hitung estimasi jarak/waktu tempuh perjalanan, serta audit urutan kronologi secara otomatis.',
    steps: [
      'Buka panel — bila belum ada kalender, pilih preset ("Seperti Masehi" / "Fantasi 8-bulan") atau klik "Atur Kalender" untuk menyusun sendiri.',
      'Lewat Editor Kalender, tentukan nama & jumlah hari tiap bulan, nama hari dalam seminggu, musim (rentang bulan & warna), era berurutan, dan Hari Libur/Festival Tahunan (tanggal, nama, warna & tradisi).',
      'Pilih mode tampilan: "Bulan" untuk grid bulanan yang lapang dan bernapas lega, atau "Tahun (Heatmap)" untuk memantau kepadatan peristiwa setahun penuh dalam satu layar bird\'s-eye view (klik tanggal untuk zoom langsung).',
      'Gunakan Panel Samping Terpadu (kanan): Tab "Detail Tanggal" menampilkan festival aktif, daftar peristiwa, usia karakter, dan tombol aksi cepat; Tab "Agenda" menyediakan pencarian instan dan hierarki lipat Era → Tahun → Peristiwa (klik nama peristiwa untuk melompat ke tanggalnya).',
      'Klik tanggal di grid → "Tambah peristiwa di tanggal ini" (atau tombol "Peristiwa baru" di header) untuk mengisi tanggal serta opsi rentang waktu ("Berlangsung beberapa hari").',
      'Tautkan tokoh Codex: kalender otomatis menghitung usia karakter saat peristiwa terjadi secara real-time (lengkap dengan penanda ulang tahun "🎂" dan peringatan belum lahir "⚠️").',
      'Klik "Kalkulator" di header atau "Hitung perjalanan dari tanggal ini" di Detail Tanggal untuk mengukur selisih waktu, estimasi jarak/waktu tempuh 6 moda transportasi fantasi, dan proyeksi tanggal tiba.',
    ],
    detail: [
      'Arsitektur 2-Kolom & Inspector Terpadu: Grid kalender mendapat prioritas ruang visual utama. Anda dapat menyembunyikan/membuka panel samping kapan saja lewat tombol toggle di header (ikon panel) untuk menikmati mode layar penuh 100% (Zen Mode).',
      'Hari Libur & Festival Tahunan (Recurring Holidays): Festival otomatis berulang setiap tahun dengan lencana berkilau bintang (Sparkles) di kalender bulanan/heatmap dan spanduk perayaan tematik emas di kartu detail tanggal.',
      'Pelacak Usia Karakter Dinamis (Dynamic Age Tracker): Isi tanggal lahir (birthDate) pada entri Codex kategori Karakter; usia in-world karakter otomatis dihitung di setiap kartu peristiwa kalender secara presisi.',
      'Kalkulator Jarak Waktu & Perjalanan: Menghitung selisih hari/bulan/tahun in-world antar dua tanggal dan estimasi waktu tempuh berbagai moda (jalan kaki, kereta kafilah, kuda santai, kurir kilat, kapal layar, burung pos) dengan opsi 1-klik membuat peristiwa rentang di linimasa.',
      'Audit Kronologi Deterministik (Nol Token): Tombol lencana peringatan audit di header mendeteksi tanggal peristiwa bab yang mundur secara tidak logis dari bab sebelumnya, urutan tanggal terbalik di bab yang sama, dan rentang tanggal salah — lengkap dengan deteksi cerdas kilas balik (flashback) agar tidak memicu false alarm.',
      'Tautan Bab & Codex: Peristiwa kalender terhubung langsung ke Bab dan entri Kamus Data, tersinkronisasi 100% dengan Timeline Cerita dan Peta Kontinuitas tanpa duplikasi data.',
      'Era bersifat berurutan: urutan di editor (bukan angka tahun) yang menentukan kronologi — tiap era mulai ulang dari Tahun 1.',
    ],
    tip: 'Sepenuhnya deterministik & nol token — merancang kalender, visualisasi heatmap, kalkulator perjalanan, dan audit kronologi berjalan 100% lokal tanpa mengonsumsi kuota AI.',
  },
  {
    id: 'bible', group: 'world', view: 'bible',
    title: 'Buku Cerita (Story Bible)',
    where: 'Menu: Buku Cerita',
    what: 'Konstitusi cerita: genre, tone, POV, tempo, tema, dan aturan baku yang mengikat seluruh respons AI.',
    steps: [
      'Tetapkan Tone (mis. "Gelap, gotik, tanpa romansa") dan POV (mis. "Orang pertama, Aku").',
      'Isi Premis, Tema, dan Catatan Penulis sebagai arahan tambahan.',
      'Buntu? Klik "Kembangkan dengan AI" di bidang Tagline/Premis/Latar/Tema/Target Pembaca — AI membaca profil yang sudah terisi lalu mengusulkan draf yang konsisten.',
    ],
    detail: [
      'Nilai ini disuntikkan ke instruksi AI di semua jalur (Magic Edit, Studio, Konsistensi) sehingga keluaran selalu sesuai pakem cerita.',
      'Bersama Codex, Buku Cerita membentuk "knowledge base" statis yang di-cache provider — itu sebabnya menyuntingnya membatalkan cache.',
      'Saran AI bisa diterima dengan "Ganti isi" atau "Tambahkan", diulang untuk variasi, atau dibatalkan di tengah jalan — Anda tetap pemegang keputusan; tak ada yang tersimpan sebelum Anda menerapkannya.',
    ],
    tip: 'AI-assist paling akurat setelah Judul + Genre + Tone terisi; makin lengkap profilnya, makin nyambung sarannya.',
  },

  // ── ANALISIS & KONSISTENSI ─────────────────────────────────────────────────
  {
    id: 'consistency', group: 'analysis', view: 'consistency',
    title: 'Cek AI',
    where: 'Analisis & Naskah → Cek AI',
    what: 'Saat merevisi adegan, kamu bisa meminta AI membandingkan detailnya dengan catatan dunia cerita dan bagian lain dari bab yang sama. Gunakan hasilnya untuk memilih bagian yang ingin dibaca ulang.',
    steps: [
      'Pilih bab, lihat panjang teks yang akan dibaca, lalu buka “Lihat isi sumber pembanding” untuk memeriksa catatan yang tersedia. Kalau adegan ada setelah batas 48.000 karakter, pemeriksaan ini belum menjangkaunya. Mode beberapa bab memeriksa bab terpilih bergiliran.',
      'Misalnya AI menyoroti “Raka menggenggam pena dengan tangan kanan”. Jika kutipannya ditemukan, pilih “Buka di editor” untuk membaca kalimat di sekitarnya.',
      'Baca kutipan pembanding. Codex mungkin mencatat tangan kanan Raka pernah terluka. Tanyakan kapan cedera itu terjadi dan apakah ia sudah pulih. Selama waktunya masuk akal, kamu bisa melanjutkan menulis.',
    ],
    questions: [
      { id: 'unverified-source', question: 'Bagaimana jika sumber pembanding belum terverifikasi?', answer: 'Aplikasi belum menemukan kutipan pendukung yang cocok dalam sumber yang disebut AI. Periksa fakta asli di Codex, Story Bible, Linimasa, atau bab terkait sebelum memutuskan untuk menyunting. Jika kutipannya cocok sekalipun, penafsiran AI masih perlu kamu nilai.' },
      { id: 'compare-chapters', question: 'Apakah memilih Bab 2 dan Bab 8 akan membandingkan kedua naskah?', answer: 'AI membaca Bab 2 dan Bab 8 secara terpisah. Catatan dunia dapat membantu menghubungkan keduanya. Jika kejadian penting hanya tertulis di Bab 2, buka bab itu saat menilai dugaan tentang Bab 8.' },
      { id: 'empty-check', question: 'Bagaimana membaca hasil kosong?', answer: 'AI tidak melaporkan dugaan yang dapat ditampilkan untuk bahan yang diperiksa. Bagian bab di luar batas, detail yang belum dicatat, dan informasi yang tidak masuk dalam konteks tetap perlu kamu tinjau sendiri.' },
    ],
  },
  {
    id: 'timeline', group: 'analysis', view: 'timeline',
    title: 'Timeline Cerita',
    where: 'Dunia & Lore → Timeline',
    what: 'Kronologi peristiwa untuk mencegah plot hole dan urutan kejadian yang bertabrakan.',
    steps: [
      'Tambahkan peristiwa penting beserta urutan/waktunya.',
      'Data ini jadi acuan bagi Cek Konsistensi, dan Peta Kontinuitas.',
    ],
    detail: [
      'Pilih Lihat seluruh linimasa untuk melihat seluruh rentang, lalu buka periode atau tanggal untuk melihat peristiwa.',
      'Gunakan Catat ke Linimasa dari seleksi teks editor. Bab dan entitas Codex terkait bisa dikosongkan.',
      'Peristiwa tanpa tanggal, termasuk catatan waktu bebas dari proyek lama, tetap tersedia di Belum bertanggal.',
      'Semakin lengkap Timeline, semakin tajam deteksi kontradiksi kronologi antar bab.',
    ],
    tip: 'Untuk penanggalan dunia sendiri (bulan/musim/era/festival), pelacak usia tokoh, dan kalkulator perjalanan, buka modul Kalender Dunia.',
  },
  {
    id: 'continuity', group: 'analysis', view: 'continuity',
    title: 'Peta Kontinuitas',
    browseSummary: 'Tinjau jeda penyebutan tokoh dan kecocokan peristiwa dengan Linimasa.',
    aliases: ['tokoh lama tidak muncul', 'tokoh lama tidak disebut'],
    where: 'Analisis & Naskah → Kontinuitas',
    what: 'Gunakan Kontinuitas saat membaca ulang beberapa bab, terutama setelah mengubah nama tokoh, memindahkan adegan, atau menyusun kilas balik. Panel ini mencari nama dan alias Codex di teks bab serta membandingkan catatan Linimasa. Setiap kartu menunjukkan sesuatu yang bisa kamu periksa sebelum memutuskan apakah cerita perlu diubah.',
    steps: [
      'Pilih “Pindai Kontinuitas”. Untuk pemindaian pertama, biarkan “Jeda penyebutan” pada 4 bab. Artinya, jika nama tokoh terdeteksi di Bab 1 lalu kembali di Bab 6, empat bab di antaranya akan ditampilkan sebagai jeda.',
      'Mulai dari satu kartu di “Temuan Aktif”. Misalnya, Linimasa masih mencatat Kael menghadiri penobatan di Bab 3. Buka bab pada kartu. Jika adegan itu sudah kamu pindahkan ke Bab 5, perbaiki tautan bab pada peristiwa penobatan di Linimasa, lalu pindai kembali.',
      'Contoh lain: di Bab 2–5, anak Kael memanggilnya “Ayah”. Jika panggilan itu tidak tercatat sebagai alias, nama Kael bisa tampak berjeda meski ia hadir. Baca bab pembanding di kartu. Jika adegan sudah sesuai, pilih “Sengaja”.',
    ],
    questions: [
      { id: 'undetected-entry', question: 'Mengapa ada entri Codex yang belum terdeteksi?', answer: 'Misalnya, kamu sudah mencatat Kota Aruna untuk Bab 12, sementara naskah baru sampai Bab 7. Wajar jika namanya belum ditemukan. Jika kota itu sudah disebut, periksa apakah naskah memakai ejaan atau alias lain.' },
      { id: 'separate-chapters', question: 'Dua tokoh berelasi tetapi disebut di bab berbeda. Perlukah mereka bertemu?', answer: 'Dua saudara bisa saling berkirim surat sepanjang novel tanpa berada dalam satu adegan. Kartu menunjukkan bab pertama yang memuat nama atau alias masing-masing. Buka bab itu jika kamu ingin meninjau bagaimana hubungan mereka terbaca.' },
      { id: 'flashback', question: 'Bagaimana membaca temuan tanggal saat ada kilas balik?', answer: 'Bandingkan nama peristiwa dan tanggal pada kartu. Bab 6 bisa menceritakan masa kecil Kael sesudah Bab 5 menceritakan kepulangannya. Jika urutan baca itu disengaja, pilih “Sengaja”. Jika tanggal akhir suatu peristiwa justru mendahului tanggal mulainya, periksa kedua tanggal di Linimasa.' },
      { id: 'ignore-finding', question: 'Apa bedanya “Sengaja” dan “Abaikan”?', answer: 'Pilih “Sengaja” ketika kamu sudah memeriksa pola itu dan memang menginginkannya. Pilih “Abaikan” ketika temuan itu tidak perlu ditinjau sekarang. Keduanya memindahkan kartu ke “Disembunyikan” dan menyimpan keputusanmu tanpa mengubah naskah. Untuk meninjaunya lagi, buka tab itu dan pilih “Batal”.' },
      { id: 'empty-scan', question: 'Apa artinya jika tidak ada temuan?', answer: 'Pemindaian belum menemukan pola yang memenuhi aturan dari data saat ini. Misalnya, jika peristiwa belum ditautkan ke bab, panel belum bisa membandingkan pesertanya dengan isi bab itu. Setelah memperbarui naskah, Codex, Linimasa, atau batas jeda, pilih “Pindai Kontinuitas” lagi.' },
    ],
    tip: 'Pemindaian berjalan di perangkatmu tanpa AI atau token. Kamu bisa memeriksa satu kartu saja, lalu kembali menulis.',
  },
  {
    id: 'arc', group: 'analysis', view: 'continuity', openLabel: 'Buka Peta Kontinuitas',
    title: 'Lensa Karakter',
    where: 'Analisis & Naskah → Kontinuitas',
    what: 'Analitik per-karakter (nol token): porsi layar tiap bab, absensi terlama, bab ber-POV, dan ko-kemunculan.',
    steps: [
      'Jalankan Pindai Kontinuitas, lalu klik nama karakter di bagian Peta kemunculan karakter untuk membuka lensanya.',
      'Pakai untuk mendeteksi tokoh yang terlalu lama hilang atau POV yang tak seimbang.',
    ],
    detail: [
      'Perhitungan "bab ber-POV" mengambil field POV per-bab — isi POV bab agar metrik ini akurat.',
      'Ko-kemunculan menunjukkan pasangan tokoh yang sering muncul bersama, berguna untuk menakar dinamika hubungan.',
    ],
  },
  {
    id: 'prose', group: 'analysis', view: 'prose',
    title: 'Gaya Prosa',
    browseSummary: 'Periksa pengulangan kata dan bandingkan gaya antar bab.',
    where: 'Analisis & Naskah → Gaya Prosa',
    what: 'Buka saat merevisi draf untuk membaca ulang pengulangan kata dan membandingkan gaya antar bab.',
    steps: [
      'Pilih bahasa naskah dan tekan Analisis Prosa. Pilih Seluruh naskah atau satu bab. Lima temuan terdekat muncul lebih dulu. Gunakan Tampilkan lebih banyak untuk membaca lima berikutnya. Pilih satu pasangan kata berdekatan, lalu tekan Lihat di naskah.',
      'Misalnya, “Nara perlahan membuka pintu. Ia perlahan melangkah masuk.” Baca dengan dan tanpa kata “perlahan” yang kedua. Pilih versi yang paling sesuai dengan gerakan Nara.',
      'Setelah menyunting bab, tekan Analisis Ulang. Panel menyimpan hasil pemeriksaan terakhir.',
    ],
    detail: [
      'Daftar seluruh naskah menghitung frekuensi. Kata “lonceng” bisa sering muncul karena penting bagi cerita, meski dua kemunculannya berjauhan.',
      'Tabel per bab membantu membandingkan ritme. Jika satu bab banyak memakai kalimat panjang, baca satu paragraf untuk merasakan temponya. Kalimat panjang bisa cocok untuk adegan renungan.',
    ],
  },
  {
    id: 'heatmap', group: 'analysis', view: 'heatmap',
    title: 'Heatmap Tensi',
    where: 'Analisis & Naskah → Heatmap',
    what: 'Gunakan setelah menulis beberapa bab untuk membandingkan naik-turunnya ketegangan dengan ritme yang kamu inginkan.',
    steps: [
      'Baca batang dari kiri ke kanan. Setiap batang mewakili satu bab. Tinggi dan warna menunjukkan tingkat ketegangannya. Pilih batang untuk membuka bab di editor.',
      'Batang bergaris memakai perkiraan dari teks. Misalnya, adegan bersembunyi bisa terasa menegangkan meski hampir tanpa dialog. Di Tensi per bab, pilih 1–5 sesuai suasana yang kamu maksud. Otomatis mengembalikan perkiraan dari teks.',
      'Pola antar bab menyoroti sedikitnya tiga bab berurutan dengan tingkat tinggi (4–5) atau rendah (1–2). Pilih Baca Bab pada kartu untuk membuka bab pertama dalam rangkaian.',
    ],
    detail: [
      'Misalnya, Bab 3–5 mengikuti satu pengejaran. Jika tokoh terus terdesak, ketiganya bisa tetap tegang. Jika Bab 5 dimaksudkan sebagai jeda, baca adegan setelah tokoh lolos. Apakah ia sempat mengatur napas atau langsung menghadapi ancaman berikutnya?',
      'Memilih tingkat hanya mencatat penilaianmu pada bab. Kamu dapat menyunting adegannya secara terpisah di editor.',
    ],
  },
  {
    id: 'promises', group: 'analysis', view: 'promises',
    title: 'Janji Plot',
    browseSummary: 'Catat misteri dan lacak petunjuk yang masih menunggu pengungkapan.',
    aliases: ['mengingat petunjuk', 'ingat petunjuk cerita'],
    where: 'Analisis & Naskah → Janji Plot',
    what: 'Catat janji tokoh, ramalan, atau misteri yang masih menunggu jawaban. Kamu juga bisa melacak kata kunci atau nama dan alias Codex untuk menemukan bab yang menyebut petunjuknya.',
    steps: [
      {
        title: 'Catat janji saat muncul',
        text: 'Di Bab 2, Raka menemukan surat dari ibunya. Pilih “Catat janji plot”, tulis “Apa isi surat ibu Raka?”, lalu pilih “Simpan”. Kamu boleh mencari jawabannya nanti.',
      },
      {
        title: 'Tinjau saat menyusun bab berikutnya',
        text: 'Saat merencanakan Bab 5, buka “Yang masih terbuka”. Jika Raka sudah mengeluarkan surat itu tetapi belum membacanya, biarkan catatan terbuka.',
      },
      {
        title: 'Tandai selesai setelah terjawab',
        text: 'Di Bab 8, Raka membaca surat itu dan pembaca tahu mengapa ibunya pergi. Pilih “Tandai selesai”. Jika pengungkapan ditunda, pilih “Ditutup”, lalu “Buka kembali”.',
      },
    ],
    questions: [
      { id: 'quick-idea', question: 'Bagaimana kalau aku hanya ingin mengingat satu ide?', answer: 'Biarkan “Atur pelacakan dan detail” tertutup. Kalau sudah punya rencana, kamu bisa mengisinya belakangan. “Bab awal” mencatat tempat kamu memperkenalkan surat itu. “Kapan ingin diselesaikan?” bisa diisi dengan patokan bebas seperti “sebelum Raka pulang”. Jika kamu memutuskan menghapus alur surat dari cerita, pilih “Tinggalkan”. Catatannya tetap bisa ditemukan di “Ditutup”.' },
      { id: 'find-letter', question: 'Bagaimana cara menemukan surat itu lagi di naskah?', answer: 'Ubah catatan, lalu buka “Atur pelacakan dan detail”. Pilih “Kata kunci” dan masukkan frasa khas yang memang kamu tulis, misalnya “amplop biru”. Jika surat sudah punya entri Codex, kamu bisa memilih “Entri Codex” agar nama dan aliasnya ikut dicari. Simpan, lalu pilih nama bab pada hasil untuk membaca adegannya.' },
      { id: 'no-match', question: 'Mengapa hasilnya nol, padahal surat itu ada?', answer: 'Jika kamu melacak “amplop biru” tetapi di Bab 5 hanya menulis “benda itu”, frasa yang dicari tidak muncul di bab tersebut. Sebaliknya, tiga kecocokan “amplop biru” hanya memberi tahu bahwa frasa itu disebut tiga kali. Baca adegannya untuk memutuskan apakah isi surat sudah terungkap.' },
      { id: 'quiet-promise', question: 'Apa arti “Lama tanpa penyebutan”?', answer: 'Daftar ini berisi catatan terbuka yang kamu lacak. Catatan masuk jika belum ada kata yang cocok, atau jika sejumlah bab telah lewat sejak kecocokan terakhir. Kamu bisa memilih jumlah babnya. Jika Raka sengaja menyimpan surat sampai akhir cerita, biarkan catatannya terbuka dan lanjutkan menulis.' },
      { id: 'shared-secret', question: 'Bagaimana kalau beberapa petunjuk mengarah ke rahasia yang sama?', answer: 'Misalnya surat ibu dan tiket kereta sama-sama memberi petunjuk tentang alasan ibu pergi. Buat catatan untuk tiap petunjuk, atur kata kunci atau entri yang ingin dilacak, lalu pilih rahasia Codex yang sama di “Rahasia yang disiapkan”. Di bagian “Pembayaran”, pilih “Tinjau urutan petunjuk” dan tentukan bab ketika pembaca mengetahui alasannya. Kamu bisa melihat petunjuk mana yang pertama kali terdeteksi sebelum pengungkapan. Urutannya mengikuti urutan baca, termasuk untuk kilas balik. Jika petunjuk dan jawaban ada di bab yang sama, buka bab itu untuk memeriksa mana yang dibaca lebih dulu.' },
    ],
    tip: 'Kalau ide muncul saat menulis, blok kutipan di editor lalu pilih “Catat Janji”. Kamu juga bisa mulai dari detail entri Codex. Pelacakan berjalan di perangkatmu tanpa memakai token AI.',
  },

  // ── AI & ASISTEN ───────────────────────────────────────────────────────────
  {
    id: 'studio', group: 'ai', view: 'brainstorm',
    title: 'Diskusi AI',
    aliases: ['Studio Asisten'],
    where: 'Asisten AI ? Diskusi AI',
    what: 'Ruang percakapan penuh untuk brainstorming, menyusun plot, atau kritik prosa — dengan riwayat sesi.',
    steps: [
      'Mulai cepat: pilih salah satu kartu topik awal (Kembangkan Karakter, Eksplorasi Lore, Tarik Ulur Plot, Review Gaya Bahasa) atau ketik pertanyaan/ide Anda sendiri.',
      'Lampirkan (+): impor entri Codex/Bible/bab tertentu (via @codex:, @rule:, cuplikan/ringkasan bab) agar diskusi terfokus.',
      'Aktifkan "Smart Auto" di header untuk menyelipkan otomatis konteks scene relevan dari bab aktif ke tiap jawaban.',
      'Anda bisa Stop di tengah jawaban, atau Regenerasi untuk variasi.',
    ],
    detail: [
      'Setiap sesi tersimpan dan bisa dilanjutkan dari daftar riwayat.',
      'Riwayat Diskusi AI terpisah dari percakapan Nova dan Lokakarya.',
    ],
  },
  {
    id: 'scribble', group: 'ai', view: 'write',
    title: 'Nova Assistant',
    aliases: ['Scribble', 'Asisten Ringkas'],
    where: 'Panel samping Editor / Codex',
    what: 'Asisten obrolan kecil yang menempel di samping editor/codex untuk pertanyaan cepat tanpa pindah ke Studio.',
    steps: [
      'Buka Nova dari sisi Editor atau Codex untuk tanya jawab singkat (mis. "beri 3 alternatif nama kota").',
      'Untuk diskusi yang makin panjang, pindah ke Studio Asisten.',
    ],
    detail: [
      'Riwayat Nova terpisah dari Diskusi AI. Di bawah balasan, buka Konteks permintaan untuk memeriksa bahan yang dipakai.',
      'Ditujukan untuk dorongan kecil di tengah menulis, bukan sesi panjang.',
    ],
  },
  {
    id: 'snippets', group: 'ai', view: 'actions',
    title: 'Snippet AI (Aksi Kustom)',
    where: 'Asisten AI ? Snippet',
    what: 'Simpan prompt yang sering dipakai sebagai tombol pintas — seperti "macro" untuk AI.',
    steps: [
      'Buat snippet baru (mis. "ubah ke gaya bahasa formal") di menu Snippet AI, lengkap dengan label & ikon.',
      'Panggil lewat menu "Tanya AI" (bagian "Kustom (Personal)") saat menyorot teks di editor.',
    ],
    detail: [
      'Sangat menghemat waktu untuk revisi berulang yang sama di banyak bab.',
      'Snippet hanya prompt tersimpan — ia memakai teks yang sedang Anda sorot sebagai targetnya.',
    ],
  },
  {
    id: 'ai-settings', group: 'ai', view: 'settings',
    title: 'Penyedia AI, Kunci (BYOK) & Kedalaman Konteks',
    where: 'Pengaturan → Konfigurasi AI',
    what: 'Pilih penyedia & model AI, masukkan kunci API sendiri, uji koneksi, dan atur seberapa banyak konteks dunia dikirim ke AI.',
    steps: [
      'Di Penyedia utama, pilih penyedia AI, isi API key bila diperlukan, dan pilih model utama. Klik Uji koneksi untuk memeriksa model utama, lalu klik Simpan Pengaturan AI.',
      'Pilih Model Tugas Ringan untuk rangkuman dan ekstraksi entitas. Gunakan Default AetherScribe untuk kembali ke pilihan bawaan. Ollama memakai model utama.',
      'Buka Penyedia lain dan penyimpanan API key untuk mengatur koneksi tambahan atau memilih cara menyimpan key di browser.',
      'Kedalaman Konteks: Minimal (Eco — hemat, hanya patuhi Bible & abaikan dunia), Seimbang (Optimal — otomatis pilih lore relevan, direkomendasikan), atau Mendalam (Power — detail maksimum, token besar).',
    ],
    detail: [
      'API key disimpan sesuai mode sesi atau browser. Proxy lokal meneruskan key ke penyedia yang dipilih ketika digunakan.',
      'Jalankan Ollama dan pasang model lokal. Centang Aktifkan Ollama, periksa Alamat Ollama, lalu pilih model. Uji koneksi akan memberi petunjuk jika alamat ditolak, layanan tak terjangkau, atau daftar model kosong.',
      'Jika penyedia utama gagal, aplikasi dapat mencoba penyedia cadangan yang sudah diizinkan. Mode lokal dan izin cadangan berlaku langsung.',
      'Model tiap penyedia diingat terpisah, jadi Anda bisa berganti penyedia tanpa mengetik ulang model.',
    ],
  },
  {
    id: 'ai-optimization', group: 'ai', view: 'settings',
    title: 'Optimasi AI Lanjutan (token & biaya)',
    where: 'Pengaturan → Konfigurasi AI → Optimasi AI Lanjutan',
    what: 'Atur pemakaian konteks, cache, dan perilaku AI di editor.',
    steps: [
      'Maks. Lore di Cache: batas karakter Codex pada prompt statis — 25.000 (~6k token, paling hemat), 50.000 (default), 75.000, atau 100.000 (lore terkaya). Makin kecil = cache lebih murah ditulis ulang bila sering edit lore di tengah sesi.',
      'Masa Hidup Cache (Claude): 1 jam (default — jaga cache hangat untuk sesi menulis panjang) atau 5 menit (untuk pemakaian jarang / burst pendek). Hanya Claude langsung; OpenRouter & Google tak terpengaruh.',
      'Kreativitas Tulis Ulang: geser 0–1 khusus aksi "Tanya AI" di editor. Rendah = presisi & taat instruksi; tinggi = variatif/kreatif tapi rawan menyimpang. Tugas analitis (cek konsistensi, ekstraksi) tak terpengaruh.',
      'Cek Konsistensi Otomatis (boros token): toggle mode idle-check yang menggarisbawahi paragraf (ungu) saat Anda berhenti mengetik. Default MATI.',
    ],
    detail: [
      'Klik Simpan Pengaturan AI setelah mengubah batas lore, masa hidup cache, atau kreativitas. Cek Konsistensi Otomatis berlaku langsung.',
      'Bagian "Cache Semantik & Vektor" menyediakan "Bersihkan Cache Penyematan" untuk reset indeks vektor (Cari Adegan, Global Search, auto-summarizer) bila state semantik rusak.',
    ],
    tip: 'Untuk biaya minimum: Kedalaman Konteks "Seimbang", Maks. Lore 25k, Cek Konsistensi Otomatis mati, dan model tugas-ringan diisi.',
  },

  // ── PROGRES, DATA & EKSPOR ─────────────────────────────────────────────────
  {
    id: 'projects', group: 'output', actionKey: 'project', openLabel: 'Buka Manajer Naskah',
    title: 'Manajer Naskah (Multi-Proyek)',
    where: 'Header: klik nama proyek (ikon ⚡)',
    what: 'Aplikasi bisa menampung banyak novel sekaligus. Buat, beralih, dan hapus naskah dari satu tempat.',
    steps: [
      'Klik nama proyek di kiri atas header untuk membuka "Naskah Anda".',
      'Klik "Ganti" pada sebuah naskah untuk berpindah ke sana; naskah aktif ditandai lencana "Aktif".',
      'Gunakan "Buat Naskah Baru" (isi judul) untuk memulai proyek baru — masing-masing punya bab, Codex, Bible, dll. yang terpisah.',
    ],
    detail: [
      'Daftar diurutkan berdasarkan "terakhir dibuka", jadi naskah yang sedang digarap selalu di atas.',
      'Menghapus naskah minta konfirmasi ("Hapus?" → "Konfirmasi") dan tidak bisa dilakukan bila hanya tersisa satu naskah.',
      'Nama proyek juga bisa diganti langsung (inline) lewat kotak judul di bagian atas sidebar.',
      'Penghapusan bersifat permanen & lokal — pastikan sudah ada cadangan sebelum menghapus.',
    ],
  },
  {
    id: 'context-meter', group: 'output',
    title: 'Context Meter (anggaran token)',
    where: 'Header: pil ikon Cpu dengan %',
    what: 'Memantau seberapa penuh "jendela konteks" model AI oleh bab + lore, agar Anda tahu kapan konteks mulai sesak.',
    steps: [
      'Lihat pil Cpu di header saat sedang di Editor; angkanya = persentase pemakaian konteks model aktif.',
      'Klik untuk membuka rincian: total token vs limit model, plus pecahan Teks Bab / Lore-Codex / Story Bible.',
      'Warna berubah sesuai beban: hijau (aman), amber (>60%), merah (>85% — konteks mulai sesak).',
    ],
    detail: [
      'Ini BERBEDA dari pil target menulis (persentase kata). Context Meter soal token AI; pil target soal progres naskah.',
      'Limit menyesuaikan model/penyedia aktif (mis. Claude ~200k, Gemini 1M+, Groq 8k). Ganti model di Pengaturan mengubah acuan ini.',
      'Hanya muncul saat ada bab aktif (mode Editor).',
    ],
    tip: 'Bila meter memerah, konteks yang dikirim ke AI membengkak (lore + bab panjang). Turunkan "Kedalaman Konteks" atau pangkas cap lore cache di Pengaturan.',
  },
  {
    id: 'planning', group: 'output', view: 'outline',
    title: 'Papan Rencana & Manajemen Bab',
    where: 'Menu: Papan Rencana',
    what: 'Papan gaya Kanban untuk memantau status bab (Outline → Draft → Selesai) dan menyusun urutannya.',
    steps: [
      'Drag & drop kartu antar kolom status saat tahap pengerjaan berubah.',
      'Urutkan ulang bab dengan menarik ikon "grip" di daftar bab.',
      'Tulis Ringkasan bab agar AI tahu garis besar isinya walau belum selesai ditulis.',
    ],
    detail: [
      'Ringkasan bab juga bisa diisi otomatis oleh auto-summarizer (lihat Fitur Kecil).',
      'Ringkasan membantu AI memahami bab yang belum ditulis penuh — berguna untuk menjaga alur saat brainstorming.',
    ],
  },
  {
    id: 'stats', group: 'output', view: 'write',
    title: 'Target Menulis, Statistik & Streak',
    where: 'Header: pil target % (bukan pil Cpu) + panel kanan Editor',
    what: 'Lacak jumlah kata, target naskah, target harian, dan rentetan hari produktif (streak).',
    steps: [
      'Klik pil target "%" di header → setel Target Naskah & Target Harian, pantau progress bar & streak 🔥.',
      '"Kata hari ini" dihitung dari pertambahan kata Anda; capai target beberapa hari berturut-turut untuk menambah streak.',
    ],
    detail: [
      'Jangan tertukar dengan pil Cpu (Context Meter) di sebelahnya — yang ini soal progres kata, bukan token AI.',
      'Footer editor menampilkan hitungan kata/karakter & perkiraan waktu baca bab yang sedang dibuka secara live.',
    ],
  },
  {
    id: 'dashboard', group: 'output', view: 'dashboard',
    title: 'Dashboard Penggunaan AI',
    where: 'Menulis ? Statistik',
    what: 'Pantau pemakaian token, perkiraan biaya, tingkat cache-hit, dan model yang paling sering dipakai.',
    steps: [
      'Lihat kartu "Token dari Cache" & cache hit rate untuk memastikan caching bekerja (menekan biaya).',
      'Bandingkan dengan setelan di Pengaturan → Optimasi AI Lanjutan untuk menyetel berdasarkan data nyata, bukan tebakan.',
    ],
    detail: [
      'Setiap panggilan AI dicatat lokal; dashboard hanya merangkumnya — tidak ada data yang dikirim keluar.',
      'Cache hit tinggi = biaya rendah. Bila rendah, cek apakah Anda sering mengedit lore di tengah sesi menulis (itu membatalkan cache).',
    ],
  },
  {
    id: 'export', group: 'output', actionKey: 'export', openLabel: 'Buka Ekspor',
    title: 'Ekspor Multi-Format (MD / PDF / DOCX / EPUB)',
    where: 'Ikon unduh di Header',
    what: 'Rajut bab-bab menjadi satu berkas siap kirim, dengan pilihan bab yang disertakan.',
    steps: [
      'Klik ikon unduh di header → pilih format (Markdown, PDF, Word, atau EPUB).',
      'Centang bab yang ingin disertakan (atau "Pilih Semua"); ringkasan menampilkan jumlah kata yang akan diekspor.',
    ],
    detail: [
      'PDF/DOCX/EPUB mempertahankan format tebal & miring; EPUB menghasilkan e-book standar siap dibaca di aplikasi e-reader.',
      'Karena default-nya semua bab, pakai centang untuk mengekspor sebagian (mis. hanya sampel 3 bab pertama).',
    ],
  },
  {
    id: 'backup', group: 'output', view: 'settings',
    title: 'Cadangan dan pemulihan ruang kerja',
    where: 'Pengaturan → Data & Cadangan',
    aliases: ['backup', 'restore', 'pulihkan naskah', 'pemulihan', 'kembalikan naskah'],
    what: 'Lihat titik pulih terakhir di peramban, unduh cadangan mandiri, atau pulihkan data dari arsip.',
    steps: [
      'Tentukan cakupannya. Untuk satu bab, buka Riwayat Versi di Editor. Untuk menambahkan satu novel tanpa mengganti ruang kerja, pilih impor proyek. Untuk mengganti seluruh ruang kerja, gunakan pemulihan dari arsip.',
      'Klik Unduh cadangan ruang kerja untuk menyimpan arsip lengkap, termasuk gambar, di luar peramban.',
      'Klik Pulihkan seluruh ruang kerja dan pilih file cadangan. Periksa nama file, tanggal, dan jumlah novel sebelum mengonfirmasi penggantian ruang kerja.',
      'Pilih Impor satu novel sebagai proyek baru untuk menambahkan arsip ekspor per novel.',
      'Buka Pemeliharaan data untuk memeriksa perlindungan penyimpanan, relasi, atau cache semantik.',
    ],
    detail: [
      'Lihat titik pulih lokal membuka riwayat di peramban ini. Titik pulih otomatis memakai aset gambar yang masih tersimpan di ruang kerja.',
      'Folder lokal dan Google Drive menyimpan arsip mandiri. Gunakan Pilih Folder Cadangan pada peramban yang mendukung, atau masukkan Google Client ID dan pilih Login Google.',
      'Pemulihan membaca file JSON dan JSON terkompresi gzip.',
    ],
  },
  {
    id: 'novel-notes', group: 'write', view: 'notes', openLabel: 'Buka Catatan Novel',
    title: 'Catatan Novel',
    where: 'Menulis ? Catatan',
    what: 'Simpan ide, riset, dan catatan proyek di luar naskah. Catatan boleh ditautkan ke satu atau beberapa bab.',
    steps: [
      'Buka Catatan, buat catatan baru, lalu isi judul dan isinya. Pilih tag atau bab jika diperlukan.',
      'Di Editor, buka Catatan Bab untuk melihat catatan terkait bab aktif. Gunakan Cari catatan novel untuk membuka catatan lain atau menautkannya ke bab ini.',
      'Untuk komentar pada kutipan, pilih teks di Editor dan gunakan Catatan Teks.',
    ],
  },
  {
    id: 'moodboard', group: 'world', view: 'codex', openLabel: 'Buka Kamus Data',
    title: 'Moodboard Codex',
    where: 'Kamus Data ? buka entri ? Gambar',
    what: 'Simpan gambar rujukan untuk satu entri Codex dan beri keterangan pada setiap gambar.',
    steps: ['Buka entri lalu pilih tab Gambar.', 'Pilih Tambah gambar, masukkan keterangan bila diperlukan, lalu simpan. Klik gambar di galeri untuk membukanya.'],
  },
  {
    id: 'graph', group: 'world', view: 'graph', openLabel: 'Buka Graf Lore',
    title: 'Graf Jejaring Lore',
    where: 'Visual & Peta ? Graf Lore',
    what: 'Jelajahi jejaring entri dan hubungannya secara visual.',
    steps: ['Buka Graf Lore dan cari entri dengan nama atau aliasnya.', 'Pilih simpul untuk meninjau detail entri dan hubungan terdekatnya.'],
  },
];

// Fitur mikro / tersembunyi — hal kecil yang mudah lupa, dijelaskan ringkas tapi jelas.
export const SMALL_FEATURES: SmallFeature[] = [
  { id: 'theme', parentId: 'projects', title: 'Tema Gelap / Terang', where: 'Header (ikon bulan/matahari)', desc: 'Beralih antara mode terang dan gelap sesuai kenyamanan mata. Pilihan tersimpan antar sesi.' },
  { id: 'sidebar', parentId: 'projects', title: 'Toggle Sidebar', where: 'Header (ikon chevron kiri atas)', desc: 'Sembunyikan/tampilkan panel navigasi kiri untuk melebarkan area kerja. Di layar kecil, sidebar menutup sendiri setelah memilih menu.' },
  { id: 'rename-project', parentId: 'projects', title: 'Ganti nama proyek inline', where: 'Kotak judul di atas sidebar', desc: 'Klik langsung nama proyek di sidebar untuk menyuntingnya; perubahan tersimpan seketika ke database.' },
  { id: 'embedding-cache', parentId: 'backup', title: 'Bersihkan Cache Penyematan', where: 'Pengaturan → Data & Cadangan → Pemeliharaan data', desc: 'Reset indeks vektor (Cari Adegan, Global Search, auto-summarizer) bila ada state semantik yang rusak; worker membangunnya ulang di latar.' },
  { id: 'error-log', parentId: 'projects', title: 'Log Error', where: 'Sidebar → Log Error', desc: 'Catatan galat aplikasi yang terekam otomatis. Berguna untuk menelusuri masalah bila ada fitur yang berperilaku aneh.' },
  { id: 'focus-mode', parentId: 'editor', title: 'Mode Fokus', where: 'Editor → menu "Tampilan", atau Ctrl+Alt+F', desc: 'Sembunyikan seluruh antarmuka & panel (termasuk header) untuk menulis tenang tanpa distraksi. Tekan lagi untuk keluar.' },
  { id: 'typewriter', parentId: 'editor', title: 'Mode Mesin Tik (Typewriter)', where: 'Editor → menu "Tampilan"', desc: 'Baris yang sedang aktif selalu dijaga di tengah layar saat mengetik, seperti mesin tik klasik.' },
  { id: 'text-zoom', parentId: 'editor', title: 'Ukuran Teks (Zoom)', where: 'Editor → menu "Tampilan"', desc: 'Perbesar/perkecil teks editor dari 50% sampai 250% tanpa mengubah data — hanya tampilan.' },
  { id: 'selection-dock', parentId: 'editor', title: 'Dock menu seleksi', where: 'Menu mengambang (ikon pin)', desc: 'Sematkan menu "Tanya AI" di bawah layar agar tidak menutupi teks yang sedang Anda baca. Posisi diingat.' },
  { id: 'action-provider', parentId: 'editor', title: 'Pemilih provider per-aksi', where: 'Menu "Tanya AI"', desc: 'Bila >1 kunci provider aktif, kirim satu aksi ke provider tertentu (huruf awalnya) tanpa mengubah setelan global.' },
  { id: 'snapshot-diff', parentId: 'snapshots', title: 'Bandingkan snapshot (diff)', where: 'Panel Riwayat Versi', desc: 'Lihat perbedaan baris-per-baris antara sebuah snapshot dan naskah sekarang sebelum memutuskan memulihkan.' },
  { id: 'safety-snapshot', parentId: 'snapshots', title: 'Snapshot otomatis pengaman', where: 'Otomatis sebelum pemulihan', desc: 'Sistem mengabadikan naskah sekarang (label "Otomatis") tepat sebelum aksi destruktif, jadi selalu bisa dikembalikan.' },
  { id: 'chapter-pov', parentId: 'planning', title: 'POV per-bab', where: 'Properti bab', desc: 'Tandai sudut pandang tiap bab; dipakai Lensa Karakter untuk menghitung bab ber-POV dengan akurat.' },
  { id: 'auto-summary', parentId: 'ai-settings', title: 'Auto-summarizer', where: 'Berjalan di latar', desc: 'Meringkas bab dengan AI secara otomatis; ringkasan membantu AI memahami isi bab walau belum selesai ditulis.' },
  { id: 'custom-category', parentId: 'codex', title: 'Kategori Codex kustom', where: 'Kamus Data → pengelola kategori', desc: 'Buat kategori sendiri (label, ikon, warna) di luar 6 kategori bawaan. Menghapusnya mengalihkan entri ke "other".' },
  { id: 'codex-alias', parentId: 'codex', title: 'Alias Codex', where: 'Form entri Codex', desc: 'Daftarkan variasi nama (julukan, gelar) agar semua bentuk terdeteksi di naskah & terbaca AI.' },
  { id: 'chat-starters', parentId: 'studio', title: 'Topik Awal Chat', where: 'Diskusi AI (layar kosong)', desc: 'Kartu pemantik (Kembangkan Karakter, Eksplorasi Lore, Tarik Ulur Plot, Review Gaya Bahasa) mengisi prompt siap-kirim agar tak mulai dari nol.' },
  { id: 'name-spelling', parentId: 'inline-consistency', title: 'Periksa Ejaan Nama (Buku Gaya)', where: 'Editor → menu "Tampilan"', desc: 'Garis bawah merah putus-putus pada kata yang mirip tapi tak persis nama/alias Codex (kandidat salah-eja) dengan saran perbaikan. Deterministik, nol token, default menyala.' },
  { id: 'auto-context', parentId: 'studio', title: 'Smart Auto-Context', where: 'Header Diskusi AI', desc: 'Selipkan otomatis teks bab yang sedang dikerjakan ke tiap jawaban AI. Cocok saat buntu ide (writer\'s block).' },
  { id: 'regenerate', parentId: 'studio', title: 'Stop & Regenerasi', where: 'Jawaban di Diskusi AI', desc: 'Hentikan jawaban di tengah bila sudah tak relevan, atau minta variasi baru dari prompt yang sama.' },
  { id: 'context-depth', parentId: 'ai-settings', title: 'Kedalaman Konteks', where: 'Pengaturan → AI', desc: 'Seimbangkan kualitas vs hemat token. Mode "minimal" memakai RAG dinamis; selain itu memakai prompt caching penuh.' },
  { id: 'cache-settings', parentId: 'ai-optimization', title: 'TTL & cap cache, suhu rewrite', where: 'Pengaturan → Optimasi AI Lanjutan', desc: 'Setel masa hidup cache Claude (5 mnt/1 jam), batas lore yang di-cache, model tugas-ringan, & kreativitas rewrite.' },
  { id: 'provider-check', parentId: 'ai-settings', title: 'Cek koneksi provider', where: 'Pengaturan → kredensial AI', desc: 'Uji apakah kunci & model sebuah penyedia benar-benar bekerja sebelum Anda mulai menulis.' },
  { id: 'global-search', parentId: 'search-scene', title: 'Pencarian Global', where: 'Ctrl+K (atau Ctrl+F)', desc: 'Lompat cepat ke bab atau entri Codex mana pun dari mana saja di aplikasi.' },
  { id: 'drive-backup', parentId: 'backup', title: 'Sinkronisasi Google Drive', where: 'Pengaturan → Backup', desc: 'Cadangan otomatis ke Drive (BYOK) untuk salinan luar perangkat, di atas backup lokal internal.' },
  { id: 'submaps', parentId: 'atlas', title: 'Peta Bertingkat (Sub-Maps)', where: 'Atlas Dunia → Form Penanda / Kanvas', desc: 'Tautkan wilayah/pin ke peta lokal (kota, dungeon, denah gedung). Menghadirkan portal klik ganda dan pil navigasi mengambang untuk kembali ke peta induk.' },
  { id: 'map-tree', parentId: 'atlas', title: 'Pohon Hierarki Peta', where: 'Atlas Dunia → Toolbar (ikon Pohon)', desc: 'Dialog direktori visual yang menampilkan silsilah bersarang seluruh peta proyek (Dunia → Benua → Kota → Denah) dengan pencarian dan lompat langsung.' },
  { id: 'map-scale', parentId: 'atlas', title: 'Kalibrasi Skala & Waktu Tempuh', where: 'Atlas Dunia → Toolbar (ikon Skala)', desc: 'Tentukan rasio piksel ke kilometer/mil untuk menghitung jarak rute dan estimasi durasi perjalanan karakter (jalan kaki, kuda, kapal) otomatis tanpa AI.' },
  { id: 'orphan-markers', parentId: 'atlas', title: 'Sorot Wilayah Yatim', where: 'Atlas Dunia → Toolbar (ikon Yatim)', desc: 'Mendeteksi dan menyorot penanda peta yang belum memiliki entri Codex, meredupkan penanda lain agar Anda fokus melengkapi kontinuitas lore.' },
  { id: 'map-timeline', parentId: 'atlas', title: 'Linimasa Bab Peta', where: 'Atlas Dunia → Toolbar (ikon Linimasa)', desc: 'Slider kronologis bab untuk melihat wilayah mana saja yang sudah dijelajahi atau aktif hingga bab tertentu dalam cerita novel.' },
  { id: 'codex-to-map', parentId: 'atlas', title: 'Lompat ke Peta dari Codex', where: 'Kamus Data → Header detail entri (ikon MapPin)', desc: 'Satu klik pada ikon pin di entri Codex lokasi untuk membuka modul Atlas dan langsung menyorot kamera ke penanda wilayahnya.' },
  { id: 'region-catalog', parentId: 'atlas', title: 'Katalog Wilayah Terpadu', where: 'Atlas Dunia → Sidebar kanan / Toolbar "Wilayah"', desc: 'Daftar seluruh wilayah di peta aktif maupun seluruh peta novel dengan pencarian cepat, filter jenis, deteksi yatim, dan teleportasi 1-klik ke lokasi.' },
  { id: 'trip-calculator', parentId: 'worldcalendar', title: 'Kalkulator Perjalanan In-World', where: 'Kalender Dunia → Toolbar "Kalkulator" / Detail Tanggal', desc: 'Hitung selisih hari in-world, estimasi waktu tempuh 6 moda transportasi fantasi, dan proyeksikan tanggal tiba otomatis tanpa AI.' },
  { id: 'annual-festival', parentId: 'worldcalendar', openParent: true, title: 'Hari Libur & Festival Tahunan', aliases: ['festival', 'atur festival', 'perayaan tahunan'], where: 'Kalender Dunia → Editor Kalender', desc: 'Di Editor Kalender, buka Hari Libur & Festival lalu tambahkan festival. Pilih bulan dan tanggal, beri nama, lalu simpan kalender. Festival berulang setiap tahun pada tanggal itu.' },
  { id: 'character-age', parentId: 'worldcalendar', title: 'Pelacak Usia Karakter Dinamis', where: 'Kamus Data → Form Karakter (Tanggal Lahir)', desc: 'Tautkan tanggal lahir karakter di Codex; usia in-world dihitung otomatis di setiap peristiwa kalender, lengkap dengan tanda ulang tahun & belum lahir.' },
  { id: 'chronology-audit', parentId: 'worldcalendar', title: 'Audit Kronologi Mundur (Nol Token)', where: 'Kalender Dunia → Toolbar "Audit" / Peta Kontinuitas', desc: 'Deteksi otomatis tanggal bab yang mundur atau rentang terbalik dengan toleransi kilas balik cerdas, 100% deterministik tanpa kuota AI.' },
  { id: 'calendar-heatmap', parentId: 'worldcalendar', title: 'Tampilan Heatmap Tahunan', where: 'Kalender Dunia → Pengalih tampilan', desc: 'Pantau ritme dan kepadatan peristiwa setahun penuh dalam bird\'s-eye view dengan indikator festival dan zoom 1-klik ke bulan terpilih.' },
  { id: 'calendar-zen', parentId: 'worldcalendar', title: 'Mode Zen Kalender (Full-Width)', where: 'Kalender Dunia → Toolbar header kanan', desc: 'Tutup panel samping inspector untuk memperluas grid kalender hingga 100% lebar layar, dan klik tanggal kapan saja untuk membukanya kembali.' },
];

export const TIPS = [
  { id: 'select-text',     title: 'Blok Seperlunya Saja', desc: 'Magic Edit hanya mengolah area yang disorot. Sorot paragraf yang butuh diperbaiki saja untuk menghemat token.' },
  { id: 'limit-output',   title: 'Batasi Ukuran Output', desc: 'Beri instruksi eksplisit ("maksimal 3 poin", "dalam 50 kata") agar AI tidak menjawab terlalu panjang.' },
  { id: 'batch-lore', title: 'Kelompokkan Edit Lore', desc: 'Mengedit Codex/Bible membatalkan cache. Selesaikan editing lore dulu, baru menulis, agar cache tetap "hangat" dan murah.' },
  { id: 'use-mentions',  title: 'Manfaatkan @Mention',   desc: 'AI membaca profil Codex secara mendalam saat dipanggil dengan @ — cara terfokus menjaga konteks tanpa membebani memori.' },
  { id: 'local-tools',  title: 'Pakai Alat Nol-Token',  desc: 'Peta Kontinuitas, Lensa Karakter, Wawasan Prosa, dan Cari Adegan berjalan lokal — gunakan sepuasnya sebelum memanggil AI.' },
];

export const SHORTCUTS = [
  { id: 'mention', key: '@',           action: 'Panggil Menu Mention (di editor)' },
  { id: 'search-k', key: 'Ctrl + K',    action: 'Pencarian Global (lompat bab/codex)' },
  { id: 'search-f', key: 'Ctrl + F',    action: 'Pencarian Global (alternatif)' },
  { id: 'replace', key: 'Ctrl + H',    action: 'Cari & Ganti dalam Bab (footer editor)' },
  { id: 'focus', key: 'Ctrl+Alt+F',  action: 'Mode Fokus (sembunyikan antarmuka)' },
  { id: 'save-note', key: 'Ctrl+Enter',  action: 'Simpan catatan revisi (saat mengetik catatan)' },
  { id: 'escape', key: 'Esc',         action: 'Tutup bilah Cari & Ganti / dialog' },
  { id: 'finish-shape', key: 'Enter / Dobel-klik', action: 'Selesaikan poligon area atau rute di Atlas' },
  { id: 'enter-submap', key: 'Dobel-klik Penanda', action: 'Buka sub-peta (pada penanda bertaut di Atlas)' },
];

// Kategori navigasi (pil).
export const PRIVACY = {
  id: 'privacy',
  title: 'Privasi & Keamanan',
  where: 'Pintasan & Keamanan',
  desc: 'Naskah dan kunci API disimpan lokal di browser. Saat fitur AI dijalankan, konteks yang diperlukan dikirim ke penyedia yang dipilih. Cadangan otomatis dan salinan Google Drive mengikuti pengaturan Anda.',
  points: [
    'Data tersimpan di perangkat (local-first).',
    'Gunakan kunci API milik Anda (BYOK).',
    'Cadangan otomatis tersedia. Sinkronisasi Google Drive dapat diaktifkan di Pengaturan.',
  ],
};

export const GUIDE_TASKS = [
  { id: 'start-writing', parentId: 'editor', title: 'Mulai menulis novel', aliases: ['mulai menulis', 'menulis bab pertama'], desc: 'Pilih novel dari nama proyek di header atau buat novel baru di Manajer Naskah. Buka Menulis → Editor dan pilih bab dari sidebar. Jika belum ada bab, tambahkan dari sidebar, lalu mulai menulis. Editor menyimpan perubahan secara otomatis.' },
  { id: 'create-character', parentId: 'codex', title: 'Membuat karakter', aliases: ['buat karakter', 'tambah tokoh', 'buat tokoh baru'], desc: 'Buka Kamus Data dan buat entri baru. Pilih kategori Karakter, isi nama dan fakta yang diperlukan, lalu simpan. Entri dapat dirujuk dari naskah lewat @.' },
  { id: 'choose-analysis', parentId: 'continuity', title: 'Kapan memakai Kontinuitas atau Janji Plot?', aliases: ['perbedaan peta kontinuitas dan janji plot'], desc: 'Pakai Peta Kontinuitas untuk meninjau pola seperti tokoh yang lama tidak disebut atau tanggal yang tidak urut. Pakai Janji Plot untuk mencatat sesuatu yang ingin diungkap kelak, misalnya isi surat yang baru diketahui pembaca pada bab akhir.' },
  { id: 'save-tokens', parentId: 'ai-optimization', title: 'Menghemat token AI', aliases: ['hemat token', 'token', 'hemat biaya AI'], desc: 'Sorot teks seperlunya, batasi panjang jawaban, dan pilih konteks yang relevan. Gunakan pemeriksaan lokal seperti Peta Kontinuitas atau Wawasan Prosa sebelum menjalankan pemeriksaan AI.' },
];
