# Tahap 5 — Implementasi redesign Panduan AetherScribe

Panduan kini dibuka pada beranda ringkas dengan pencarian, lima kategori, indeks **Semua topik**, dan empat referensi. Memilih judul membuka satu artikel atau jawaban di area baca yang sama. Pencarian, FAQ, pintasan, dan tujuan tindakan memakai katalog Tahap 1. Tes inventaris mengunci seluruh **114 ID baseline**, sehingga penambahan entri baru tetap dimungkinkan. [Rancangan](2026-12-07-panduan-tahap-3.md) · [Rencana teknis](2026-12-07-panduan-tahap-4.md)

Kembali ke kategori, indeks, referensi, atau hasil memulihkan fokus serta posisi daftar. Kelima bantuan kontekstual membuka artikelnya langsung dan memakai tombol kembali dengan nama fitur asal. Janji Plot, Kontinuitas, dan Cek AI tetap terpasang saat panduan terkait dibuka. Prosa dan Heatmap mengikuti siklus panel yang sudah ada. Saat proyek berganti, aplikasi membuka Editor. Panduan yang dibuka kembali dari footer dimulai dari beranda. [Kontrak fitur](../../features.md#panduan-pengguna-dan-pencarian-bantuan) · [State asal proyek](../../../src/components/layout/MainView.tsx#L72)

## Status terhadap rencana

| Paket | Status |
| --- | --- |
| Baseline dan katalog | Snapshot Tahap 1 dipakai sebagai pembanding. Seluruh ID, tujuan pencarian prioritas, serta relasi artikel/FAQ/tugas tetap tercakup. Privasi memakai satu sumber konten dan tetap memiliki alias/judul pencarian yang sama. |
| Navigasi baca dan renderer | Beranda, kategori, indeks, referensi, hasil, jawaban, serta keadaan kosong tersedia. State baca lokal, pencarian mengikuti gulir, dan satu area gulir milik shell. |
| Bantuan kontekstual dan dialog | Lima jalur bantuan, fokus kembali, tiga dialog asli, dan pergantian proyek tercakup oleh tes terarah. Eksekusi pemulihan tetap di Pengaturan dengan alur aslinya. |
| Responsif, aksesibilitas, dan produksi | Pemeriksaan implementasi dijalankan melalui Vitest, Chromium, lint, build, smoke produksi, dan probe offline. Cakupan dibatasi pada jalur yang berubah dan regresi fitur terdekat. |
| Penilaian penulis dan keputusan rilis | Menunggu audit akhir dan tugas penulis yang disepakati. |

## Penyesuaian selama implementasi

- **Siklus hidup Panduan.** Uji buka ulang cepat sempat menemukan artikel kontekstual lama saat membuka dari footer. Setelah Guide dipisah dari animasi keluar, uji berikutnya masih menangkap dua heading karena panel Prosa yang sedang keluar. Kini saat masuk Guide, jalur animasi panel kerja ditutup sekaligus dengan perpindahan. Ini menjaga satu panel aktif dan beranda yang baru pada pembukaan ulang. Panel Janji Plot, Kontinuitas dan Cek AI tetap memakai jalur pertahanan state yang sudah ada. [Shell](../../../src/components/layout/MainView.tsx)
- **Aturan fokus dan regresi.** Tab studio aktif diberi `aria-current` agar dapat menerima fokus fallback ketika panel Prosa/Heatmap belum siap. Tes modal diperbarui untuk kembali ke hasil sebelum memulai kueri baru. Tes `Ctrl+K` sekarang memeriksa peran `searchbox` dari dialog global. Diagnosis pertama pada typecheck memperbaiki tipe baris koleksi agar `where` dikenali sebagai `string` opsional. [Tab studio](../../../src/components/layout/StudioTabBar.tsx) · [Tes Panduan](../../../e2e/guideSearch.spec.ts)
- **Probe produksi.** Percobaan pertama berhasil membaca jawaban offline, lalu tertahan saat kembali ke Editor karena **Menulis** hanya membuka kelompok navigasi. Probe diperbaiki untuk memilih **Editor** di dalam kelompok. [Skrip startup](../../../scripts/measure-startup.mjs)

## File yang berubah pada Tahap 5

| Jenis | File |
| --- | --- |
| Dibuat | [`GuideArticle.tsx`](../../../src/components/panels/guide/GuideArticle.tsx), [`guideSession.ts`](../../../src/components/panels/guide/guideSession.ts), [`guideSession.test.ts`](../../../src/components/panels/guide/guideSession.test.ts), laporan ini. |
| Dimodifikasi · Guide | [`GuidePanel.tsx`](../../../src/components/panels/GuidePanel.tsx), [`guideContent.tsx`](../../../src/components/panels/guide/guideContent.tsx), [`guideSearch.ts`](../../../src/components/panels/guide/guideSearch.ts), [`guideSearch.test.ts`](../../../src/components/panels/guide/guideSearch.test.ts). `guideSearch.ts` dan tesnya sudah ada di working tree Tahap 1. |
| Dimodifikasi · Aplikasi | [`MainView.tsx`](../../../src/components/layout/MainView.tsx), [`StudioTabBar.tsx`](../../../src/components/layout/StudioTabBar.tsx), [`PlotPromisePanel.tsx`](../../../src/features/consistency/components/PlotPromisePanel.tsx), [`ContinuityDashboard.tsx`](../../../src/features/consistency/components/ContinuityDashboard.tsx), [`ConsistencyPanel.tsx`](../../../src/features/consistency/components/ConsistencyPanel.tsx), [`ProseReportPanel.tsx`](../../../src/features/consistency/components/ProseReportPanel.tsx), [`PacingHeatmapPanel.tsx`](../../../src/features/consistency/components/PacingHeatmapPanel.tsx). |
| Dimodifikasi · Verifikasi | [`guideSearch.spec.ts`](../../../e2e/guideSearch.spec.ts), [`plotPromises.spec.ts`](../../../e2e/plotPromises.spec.ts), [`continuityCards.spec.ts`](../../../e2e/continuityCards.spec.ts), [`consistencyEvidence.spec.ts`](../../../e2e/consistencyEvidence.spec.ts), [`measure-startup.mjs`](../../../scripts/measure-startup.mjs). `guideSearch.spec.ts` sudah ada di working tree Tahap 1. |
| Dimodifikasi · Dokumentasi | [`docs/features.md`](../../features.md), [`docs/changelog.md`](../../changelog.md), [`docs/testing.md`](../../testing.md), [`docs/reports/README.md`](../README.md), [`ROADMAP.md`](../../../ROADMAP.md). |
| Dihapus | Tidak ada file. |

## Hasil pengujian

| Pemeriksaan | Hasil |
| --- | --- |
| `npm run lint`, `npm run lint:strict`, `npm run lint:maintenance` | Lulus setelah perbaikan tipe `where`. |
| Vitest terarah | **42 tes lulus** di 4 file. Mencakup katalog, urutan hasil, posisi baca dan kontrak navigasi studio/Editor. |
| Playwright Chromium terarah | **21 skenario lulus** di Windows. Mencakup perpindahan kategori dan referensi, kueri khusus, posisi kembali dari hasil panjang, fokus keyboard, tiga dialog, lima bantuan, draf dan hasil tinjauan, perpindahan proyek, serta tujuan CTA cadangan. Cek AI menggunakan respons tiruan. |
| Build dan `npm run test:production` | Lulus. Smoke test menggunakan salinan produksi sementara dan dependency yang sudah dikunci di lockfile. Peringatan Browserslist, ukuran chunk aplikasi, dan paket deprecated dari build sebelumnya tetap muncul. |
| `npm run test:startup` | Lulus. Sesi awal Editor tidak meminta chunk Guide. Setelah service worker aktif dan jaringan diputus, Guide terbuka, `restore` menampilkan artikel yang sesuai, dan tombol kembali memulihkan fokus hasil. |

| Ukuran dan waktu lokal | Baseline Tahap 1 | Kandidat Tahap 5 |
| --- | ---: | ---: |
| Chunk Guide, raw | 96.232 byte | 83.576 byte |
| Chunk Guide, gzip | 32.984 byte | 29.959 byte |
| JS saat startup Editor | 1.560.346 byte | 1.561.109 byte |
| Median Editor siap, lima profil baru | 477 ms | 470 ms |
| Buka Guide / kueri `restore` offline | 480 / 85 ms | 401 / 21 ms |

Angka Guide offline berasal dari satu probe per build dan mencakup waktu interaksi Playwright. Chunk Guide berkurang 12.656 byte raw. Total JS awal naik 763 byte, dan kedua build mempertahankan pemuatan lazy Guide. Angka waktu memberikan pembanding sesi ini. [Metode pengukuran](../../../scripts/measure-startup.mjs)

## Status penerimaan dan pekerjaan tersisa

- **Tercakup dalam pengujian implementasi.** Keberadaan semua ID baseline, isi artikel dan FAQ, kembali ke daftar/hasil, rute bantuan, kelangsungan draf dan hasil analisis yang sudah dijamin, pergantian proyek, serta pembukaan Panduan offline. Tes konteks navigasi juga mempertahankan kontrak ketika flush Editor gagal.
- **Aksesibilitas dan layout diperiksa terarah.** Chromium memeriksa keyboard, fokus, tema terang/gelap, viewport 390, 768, dan 1280 px, reflow pada 320 px, serta ukuran teks 200% melalui CSS. Pemeriksaan pembaca layar, kontras menyeluruh, dan zoom browser pada perangkat berbeda masih terbuka untuk audit akhir.
- **Keputusan rilis terbuka.** Uji tugas dengan penulis, regresi lintas fitur yang lebih luas, dan CI lintas platform belum dijalankan pada kandidat ini. Baseline dibekukan pada daftar ID serta hasil probe build. Tahap 1 berisi perubahan yang sudah ada di working tree, sehingga rollback ke HEAD saja juga akan melepas perbaikan Tahap 1. [Strategi rollback](2026-12-07-panduan-tahap-4.md#strategi-rollback)

Implementasi dan uji terarah selesai. Audit akhir, validasi penulis, dan pengujian regresi yang lebih luas menunggu persetujuan berikutnya.
