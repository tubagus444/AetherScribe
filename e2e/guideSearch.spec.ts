import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

test.beforeEach(async ({ page }) => {
  await page.route('**/__guide_seed', route => route.fulfill({ contentType: 'text/html', body: '<html></html>' }));
  await page.goto('/__guide_seed');
  const backup = readFileSync('contoh-proyek/Lonceng-Ketiga.json', 'utf8').replace(/^\uFEFF/, '');
  await page.evaluate(async raw => {
    localStorage.setItem('ai_local_only', 'true');
    localStorage.setItem('aether_view_mode', 'guide');
    const loader = '/src/services/backupService.ts';
    const { backupService } = await import(loader);
    await backupService.importProjectData(JSON.parse(raw));
  }, backup);
  await page.goto('/');
});

test('enam tugas Panduan', async ({ page }) => {
  const input = page.getByPlaceholder(/Cari fitur/);
  const tasks = [
    ['buat karakter', /Membuat karakter/],
    ['Magic Edit', /Editor & Magic Edit/],
    ['Kontinuitas atau Janji Plot', /Kapan memakai Kontinuitas atau Janji Plot/],
    ['hemat token', /Menghemat token AI/],
    ['restore', /Cadangan dan pemulihan ruang kerja/],
    ['festival', /Hari Libur & Festival Tahunan/],
  ] as const;
  for (const [query, title] of tasks) {
    await input.fill(query);
    const result = page.getByRole('region', { name: 'Hasil pencarian' }).getByRole('button').first();
    await expect(result).toContainText(title);
    await expect(result).toBeVisible();
    await result.click();
    await expect(page.getByRole('heading', { name: title }).last()).toBeFocused();
    await page.getByRole('button', { name: 'Kembali ke hasil pencarian' }).click();
    await expect(input).toHaveValue(query);
    await expect(result).toBeFocused();
  }
});

for (const width of [390, 768]) {
  test(`membaca FAQ dan pintasan dengan keyboard pada lebar ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    if (width < 768) {
      await page.locator('div.fixed.inset-0.z-40.backdrop-blur-sm').click({ position: { x: 370, y: 400 } });
    }
    const input = page.getByRole('searchbox', { name: 'Cari di Panduan' });
    await input.fill('mengapa hasilnya nol');
    await input.press('Tab');
    await expect(page.getByRole('button', { name: 'Bersihkan pencarian' })).toBeFocused();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { name: /Mengapa hasilnya nol/ })).toBeFocused();
    await expect(page.getByText(/Jika kamu melacak/)).toBeVisible();
    await page.keyboard.press('Shift+Tab');
    await expect(page.getByRole('button', { name: 'Kembali ke hasil pencarian' })).toBeFocused();
    await page.keyboard.press('Enter');
    await input.fill('Ctrl + K');
    await page.getByRole('button', { name: /Ctrl \+ K Pintasan/ }).first().click();
    await expect(page.getByRole('heading', { name: 'Ctrl + K', exact: true })).toBeFocused();
  });
}

test('membuka tiga modal dari hasil dan mengembalikan fokus ke tombol', async ({ page }) => {
  const input = page.getByRole('searchbox', { name: 'Cari di Panduan' });
  for (const [query, action, heading] of [
    ['Cari & Ganti Seluruh Naskah', 'Buka Ganti Global', 'Ganti di Seluruh Naskah'],
    ['Ekspor Multi-Format', 'Buka Ekspor', 'Ekspor Naskah'],
    ['Manajer Naskah', 'Buka Manajer Naskah', 'Naskah Anda'],
  ]) {
    await input.fill(query);
    await page.getByRole('region', { name: 'Hasil pencarian' }).getByRole('button').first().click();
    const button = page.getByRole('button', { name: action, exact: true });
    await button.click();
    const modalHeading = page.getByRole('heading', { name: heading, exact: true });
    await expect(modalHeading).toBeVisible();
    if (action === 'Buka Ganti Global') {
      await modalHeading.locator('..').getByRole('button', { name: 'Tutup' }).click();
    } else {
      await page.keyboard.press('Escape');
    }
    await expect(button).toBeFocused();
    await page.getByRole('button', { name: 'Kembali ke hasil pencarian' }).click();
  }
});

test('Gaya Prosa dan Heatmap membuka topik yang sesuai', async ({ page }) => {
  const input = page.getByRole('searchbox', { name: 'Cari di Panduan' });
  for (const [name, action, help] of [
    ['Gaya Prosa', 'Buka Wawasan Prosa', 'Baca panduan lengkap Gaya Prosa'],
    ['Heatmap Tensi', 'Buka Heatmap Tensi', 'Baca panduan lengkap Heatmap'],
  ]) {
    await input.fill(name);
    await page.getByRole('region', { name: 'Hasil pencarian' }).getByRole('button').first().click();
    await page.getByRole('button', { name: action, exact: true }).click();
    await page.getByText('Cara menggunakan', { exact: true }).click();
    await page.getByRole('button', { name: help }).click();
    await expect(page.getByRole('heading', { name: new RegExp('^' + name), level: 1 })).toBeFocused();
    await page.getByRole('button', { name: 'Telusuri Panduan' }).click();
    await expect(page.getByRole('heading', { name: 'Panduan Pengguna', exact: true })).toBeFocused();
    await page.getByRole('button', { name: `Kembali ke panduan ${name}`, exact: true }).click();
    await expect(page.getByRole('button', { name: 'Telusuri Panduan' })).toBeFocused();
    const returnButton = page.getByRole('button', { name: `Kembali ke ${name}`, exact: true });
    await returnButton.click();
    const focusedTarget = page.locator('main :is([data-guide-return-heading], nav button[aria-current="page"]):focus');
    await expect(focusedTarget).toBeVisible();
    await page.getByRole('button', { name: 'Panduan Penggunaan' }).click();
  }
});

test('menelusuri kategori dan referensi lalu kembali ke baris asal', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Panduan Pengguna' })).toBeFocused();
  const category = page.getByRole('button', { name: 'Dunia & Codex', exact: true });
  await category.click();
  const calendar = page.getByRole('button', { name: /^Kalender Dunia/ });
  await calendar.click();
  await expect(page.getByRole('heading', { name: /^Kalender Dunia/, level: 1 })).toBeFocused();
  await page.getByRole('button', { name: 'Kembali ke Dunia & Codex' }).click();
  await expect(calendar).toBeFocused();
  const input = page.getByRole('searchbox', { name: 'Cari di Panduan' });
  await input.fill('festival');
  await page.getByRole('region', { name: 'Hasil pencarian' }).getByRole('button').first().click();
  await expect(page.getByRole('heading', { name: 'Hari Libur & Festival Tahunan' })).toBeFocused();
  await page.getByRole('button', { name: 'Kembali ke hasil pencarian' }).click();
  await expect(input).toHaveValue('festival');
  await page.getByRole('button', { name: 'Bersihkan pencarian' }).click();
  await expect(input).toBeFocused();
  await expect(calendar).toBeVisible();
  await page.getByRole('button', { name: 'Kembali ke Panduan', exact: true }).click();
  await expect(category).toBeFocused();
  const index = page.getByRole('button', { name: 'Lihat semua topik', exact: true });
  await index.click();
  const reference = page.getByRole('button', { name: 'Privasi & data' });
  await reference.click();
  await expect(page.getByText(/Gunakan kunci API milik Anda/)).toBeVisible();
  await page.getByRole('button', { name: 'Kembali ke Semua topik' }).click();
  await expect(reference).toBeFocused();
  await page.getByRole('button', { name: 'Kembali ke Panduan', exact: true }).click();
  await expect(index).toBeFocused();
});

test('panduan mulai menulis bisa dibuka dari beranda dan mengembalikan fokus', async ({ page }) => {
  const start = page.getByRole('button', { name: 'Mulai menulis novel', exact: true });
  await expect(start).toHaveAccessibleDescription(/bab pertama/);
  await start.press('Enter');
  await expect(page.getByRole('heading', { name: 'Mulai menulis novel' })).toBeFocused();
  await expect(page.getByRole('article')).toContainText('pilih bab dari sidebar');
  await expect(page.getByRole('button', { name: 'Buka Editor Naskah' })).toBeVisible();
  await page.getByRole('button', { name: 'Kembali ke Panduan', exact: true }).press('Enter');
  await expect(start).toBeFocused();
});

test('memilih Janji Plot dari kategori dan membaca langkahnya pada ponsel', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('div.fixed.inset-0.z-40.backdrop-blur-sm').click({ position: { x: 370, y: 400 } });
  await page.getByTitle('Mode Gelap').click();
  const category = page.getByRole('region', { name: 'Telusuri topik' })
    .getByRole('button', { name: 'Analisis & Naskah', exact: true });
  await category.click();
  await expect(page.getByRole('heading', { name: 'Analisis & Naskah', exact: true })).toBeFocused();
  const topicList = page.getByRole('region', { name: 'Analisis & Naskah', exact: true });
  await expect(topicList.getByRole('button', { name: /^Timeline Cerita/ })).toContainText('Dunia & Lore → Timeline');
  const promises = topicList.getByRole('button', { name: 'Janji Plot', exact: true });
  await expect(promises).toHaveAccessibleDescription(/lacak petunjuk/);
  await promises.press('Enter');

  const article = page.getByRole('article');
  await expect(page.getByRole('heading', { name: 'Janji Plot', level: 1 })).toBeFocused();
  await expect(article.getByRole('heading', { level: 3 })).toHaveText([
    'Catat janji saat muncul', 'Tinjau saat menyusun bab berikutnya', 'Tandai selesai setelah terjawab',
  ]);
  const action = article.getByRole('button', { name: 'Buka Janji Plot', exact: true });
  const faq = article.getByRole('region', { name: 'Pertanyaan umum' });
  expect((await action.boundingBox())!.y).toBeLessThan((await faq.boundingBox())!.y);
  await faq.getByText('Mengapa hasilnya nol, padahal surat itu ada?', { exact: true }).click();
  await expect(faq.getByText(/Jika kamu melacak “amplop biru”/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);

  await page.getByRole('button', { name: 'Kembali ke Analisis & Naskah' }).click();
  await expect(promises).toBeFocused();
});

test('membedakan kueri kosong, tanda, pintasan dan pencarian global', async ({ page }) => {
  const input = page.getByRole('searchbox', { name: 'Cari di Panduan' });
  await input.fill('!!!');
  await expect(page.getByRole('status').filter({ hasText: 'Coba masukkan nama fitur' })).toBeVisible();
  await input.fill('qxjvz');
  await expect(page.getByText('Tidak ada hasil untuk “qxjvz”.')).toBeVisible();
  await page.getByRole('button', { name: 'Kembali ke Panduan' }).click();
  await expect(page.getByRole('heading', { name: 'Panduan Pengguna' })).toBeFocused();
  await input.fill('   ');
  await expect(page.getByRole('heading', { name: 'Telusuri topik' })).toBeVisible();
  await input.fill('@');
  await input.press('Enter');
  await expect(input).toBeFocused();
  const mention = page.getByRole('region', { name: 'Hasil pencarian' }).getByRole('button').first();
  await expect(mention).toContainText('Panggil Menu Mention');
  await input.press('Control+k');
  await expect(page.getByRole('dialog', { name: 'Pencarian global' }).getByRole('searchbox', { name: 'Cari bab atau entri Codex' })).toBeVisible();
});

for (const { width, theme } of [{ width: 390, theme: 'dark' }, { width: 768, theme: 'light' }, { width: 1280, theme: 'dark' }]) {
  test(`memulihkan hasil panjang pada ${width} px dalam tema ${theme}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    if (width < 768) await page.locator('div.fixed.inset-0.z-40.backdrop-blur-sm').click({ position: { x: width - 14, y: 400 } });
    if (theme === 'dark') await page.getByTitle('Mode Gelap').click();
    await expect(page.locator('html')).toHaveClass(theme);
    await page.getByRole('searchbox', { name: 'Cari di Panduan' }).fill('token');
    const row = page.getByRole('region', { name: 'Hasil pencarian' }).getByRole('button').last();
    await row.scrollIntoViewIfNeeded();
    const getScrollTop = () => row.evaluate(element => element.closest('.overflow-y-auto')?.scrollTop ?? 0);
    const scrollTop = await getScrollTop();
    expect(scrollTop).toBeGreaterThan(500);
    await row.click();
    await page.getByRole('button', { name: 'Kembali ke hasil pencarian' }).click();
    await expect(row).toBeFocused();
    await expect(row).toBeInViewport();
    expect(Math.abs(await getScrollTop() - scrollTop)).toBeLessThanOrEqual(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

test('kategori dapat dipindai pada 320 px dan ukuran teks 200%', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.locator('div.fixed.inset-0.z-40.backdrop-blur-sm').click({ position: { x: 310, y: 400 } });
  const categories = page.getByRole('region', { name: 'Telusuri topik' });
  const menu = categories.getByRole('list');
  const checkLayout = async () => {
    const grid = await menu.evaluate(element => ({
      columns: getComputedStyle(element).gridTemplateColumns.split(' ').length,
      fits: element.scrollWidth <= element.clientWidth,
    }));
    expect(grid).toEqual({ columns: 1, fits: true });
    const category = categories.getByRole('button', { name: 'Progres, Data & Ekspor' });
    expect((await category.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    await expect(category).toHaveAccessibleDescription(/cadangan dan ekspor|cadangan, dan ekspor/);
    const index = categories.getByRole('button', { name: 'Lihat semua topik' });
    expect((await index.boundingBox())!.y).toBeGreaterThan((await category.boundingBox())!.y);
  };
  await checkLayout();
  await page.setViewportSize({ width: 640, height: 850 });
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await checkLayout();
  await categories.getByRole('button', { name: 'Progres, Data & Ekspor' }).click();
  await expect(page.getByRole('heading', { name: 'Progres, Data & Ekspor', exact: true })).toBeFocused();
});

test('panduan pemulihan membedakan cakupan dan hanya membuka Pengaturan', async ({ page }) => {
  await page.getByRole('searchbox', { name: 'Cari di Panduan' }).fill('restore');
  await page.getByRole('region', { name: 'Hasil pencarian' }).getByRole('button').first().click();
  await expect(page.getByRole('article')).toContainText('Untuk satu bab, buka Riwayat Versi');
  await expect(page.getByRole('article')).toContainText('pilih impor proyek');
  await expect(page.getByRole('article')).toContainText('Untuk mengganti seluruh ruang kerja');
  await page.getByRole('button', { name: 'Buka Pengaturan', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Konfigurasi AI' })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('button', { name: 'Data & Cadangan' }).click();
  await expect(page.getByText('Pulihkan seluruh ruang kerja', { exact: true })).toBeVisible();
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('ganti proyek dari bantuan kontekstual melepas asal Panduan', async ({ page }) => {
  await page.evaluate(async () => {
    const path = '/src/db.ts';
    const { db }: typeof import('../src/db') = await import(path);
    await db.projects.add({ name: 'Naskah Pengganti', description: '', createdAt: 1, lastOpened: 1 });
  });
  await page.getByRole('searchbox', { name: 'Cari di Panduan' }).fill('Janji Plot');
  await page.getByRole('region', { name: 'Hasil pencarian' }).getByRole('button', { name: /^Janji Plot Analisis & Naskah/ }).click();
  await page.getByRole('button', { name: 'Buka Janji Plot', exact: true }).click();
  await page.getByText('Cara menggunakan', { exact: true }).click();
  await page.getByRole('button', { name: 'Baca panduan lengkap Janji Plot' }).click();
  await expect(page.getByRole('button', { name: 'Kembali ke Janji Plot' })).toBeVisible();
  await page.getByTitle('Ganti Proyek/Naskah').click();
  await page.getByRole('button', { name: 'Ganti', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Kembali ke Janji Plot' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Tutup', exact: true }).click();
  await page.getByRole('button', { name: 'Panduan Penggunaan' }).click();
  await expect(page.getByRole('heading', { name: 'Panduan Pengguna' })).toBeFocused();
  await expect(page.getByRole('button', { name: 'Kembali ke Janji Plot' })).toHaveCount(0);
});
