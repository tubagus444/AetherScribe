import { describe, expect, it } from 'vitest';
import { FEATURES, GUIDE_TASKS, PRIVACY, SHORTCUTS, SMALL_FEATURES, TIPS } from './guideContent';
import { GUIDE_ENTRIES, getGuideEntry, normalizeGuideQuery, searchGuide } from './guideSearch';

const baselineIds = `
  editor mentions revision-notes inline-consistency replace search-scene snapshots
  codex codex-fields codex-secret codex-bridge name-forge glossary workshop
  orphans completeness relationships factions lore-graph atlas worldcalendar
  bible consistency consistency-unverified-source consistency-compare-chapters consistency-empty-check timeline continuity
  continuity-undetected-entry continuity-separate-chapters continuity-flashback continuity-ignore-finding continuity-empty-scan arc prose
  heatmap promises promises-quick-idea promises-find-letter promises-no-match promises-quiet-promise promises-shared-secret
  studio scribble snippets ai-settings ai-optimization projects context-meter
  planning stats dashboard export backup novel-notes moodboard
  graph theme sidebar rename-project embedding-cache error-log focus-mode
  typewriter text-zoom selection-dock action-provider snapshot-diff safety-snapshot chapter-pov
  auto-summary custom-category codex-alias chat-starters name-spelling auto-context regenerate
  context-depth cache-settings provider-check global-search drive-backup submaps map-tree
  map-scale orphan-markers map-timeline codex-to-map region-catalog trip-calculator annual-festival
  character-age chronology-audit calendar-heatmap calendar-zen start-writing create-character choose-analysis
  save-tokens select-text limit-output batch-lore use-mentions local-tools shortcut-mention
  shortcut-search-k shortcut-search-f shortcut-replace shortcut-focus shortcut-save-note shortcut-escape shortcut-finish-shape
  shortcut-enter-submap privacy
`.trim().split(/\s+/);

describe('pencarian Panduan', () => {
  it('mempertahankan inventaris lama dan setiap tujuan memiliki ID unik', () => {
    expect(FEATURES.length).toBeGreaterThanOrEqual(41);
    expect(SMALL_FEATURES.length).toBeGreaterThanOrEqual(38);
    expect(TIPS.length).toBeGreaterThanOrEqual(5);
    expect(SHORTCUTS.length).toBeGreaterThanOrEqual(9);
    const ids = GUIDE_ENTRIES.map(entry => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toEqual(expect.arrayContaining(baselineIds));
    for (const section of [...SMALL_FEATURES, ...GUIDE_TASKS]) {
      expect(getGuideEntry(section.id)?.parent?.id).toBe(section.parentId);
    }
    for (const feature of FEATURES) {
      expect(ids).toContain(feature.id);
      for (const faq of feature.questions ?? []) expect(ids).toContain(`${feature.id}-${faq.id}`);
    }
    for (const tip of TIPS) expect(ids).toContain(tip.id);
    for (const shortcut of SHORTCUTS) expect(ids).toContain(`shortcut-${shortcut.id}`);
    expect(ids).toContain(PRIVACY.id);
  });

  it.each([
    ['backup', 'backup'], ['cadangan', 'backup'], ['restore', 'backup'], ['pemulihan', 'backup'],
    ['Nova', 'scribble'], ['Scribble', 'scribble'], ['Ctrl+K', 'shortcut-search-k'], ['Ctrl + K', 'shortcut-search-k'],
    ['festival', 'annual-festival'], ['hemat token', 'save-tokens'],
    ['Catatan Novel', 'novel-notes'], ['moodboard', 'moodboard'], ['Graf Jejaring Lore', 'graph'],
    ['Mengapa hasilnya nol', 'promises-no-match'], ['Privasi & Keamanan', 'privacy'],
    ['mulai menulis novel', 'start-writing'], ['buat tokoh baru', 'create-character'],
    ['ubah kalimat', 'editor'], ['tokoh lama tidak muncul', 'continuity'],
    ['mengingat petunjuk', 'promises'], ['hemat biaya AI', 'save-tokens'],
    ['catat janji saat muncul', 'promises'], ['apa isi surat ibu raka', 'promises'],
    ['kembalikan naskah', 'backup'], ['kembalikan versi bab', 'snapshots'],
    ['perayaan tahunan', 'annual-festival'],
    ['@', 'shortcut-mention'],
  ])('memprioritaskan %s menuju %s', (query, id) => {
    expect(searchGuide(query)[0]?.entry.id).toBe(id);
  });

  it('mengabaikan kecocokan substring di tengah merek lain', () => {
    expect(searchGuide('Nova').map(result => result.entry.id)).not.toContain('search-scene');
    expect(searchGuide('   ')).toEqual([]);
    expect(searchGuide('qxjvz')).toEqual([]);
    expect(normalizeGuideQuery('!!!')).toBe('');
    expect(getGuideEntry('topik-tidak-ada')).toBeUndefined();
  });
});
