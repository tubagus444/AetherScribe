import { getStudioDef, getStudioForViewMode, normalizeViewMode } from '@/src/lib/studioNavigation';
import { FEATURES, GUIDE_TASKS, PRIVACY, SHORTCUTS, SMALL_FEATURES, TIPS, type Feature } from './guideContent';

export function getGuideActionLabel(feature: Feature): string {
  if (feature.openLabel) return feature.openLabel;
  if (!feature.view) return 'Buka';
  const mode = normalizeViewMode(feature.view);
  const tab = getStudioDef(getStudioForViewMode(mode)).tabs.find(item => item.mode === mode);
  return tab ? `Buka ${tab.label}` : 'Buka';
}

export interface GuideEntry {
  id: string;
  title: string;
  where: string;
  desc: string;
  aliases?: string[];
  body?: string[];
  feature?: Feature;
  parent?: Feature;
  openParent?: boolean;
}

const featuresById = new Map(FEATURES.map(feature => [feature.id, feature]));

function sectionEntry(section: (typeof GUIDE_TASKS)[number] | (typeof SMALL_FEATURES)[number]): GuideEntry {
  const parent = featuresById.get(section.parentId);
  if (!parent) throw new Error(`Panduan ${section.id} merujuk artikel yang hilang: ${section.parentId}`);
  return 'where' in section ? { ...section, parent } : { ...section, parent, openParent: true, where: parent.where };
}

export const GUIDE_ENTRIES: GuideEntry[] = [
  ...FEATURES.flatMap(feature => [
    {
      id: feature.id, title: feature.title, where: feature.where, desc: feature.what, aliases: feature.aliases,
      body: [
        ...feature.steps.map(step => typeof step === 'string' ? step : `${step.title}. ${step.text}`),
        ...feature.detail ?? [],
        ...feature.tip ? [feature.tip] : [],
      ],
      feature,
    },
    ...feature.questions?.map(faq => ({
      id: `${feature.id}-${faq.id}`, title: faq.question, where: feature.title, desc: faq.answer, parent: feature,
    })) ?? [],
  ]),
  ...SMALL_FEATURES.map(sectionEntry),
  ...GUIDE_TASKS.map(sectionEntry),
  ...TIPS.map(tip => ({ ...tip, where: 'Tips Efisiensi & Token' })),
  ...SHORTCUTS.map(shortcut => ({
    id: `shortcut-${shortcut.id}`, title: shortcut.key, where: 'Pintasan & gestur', desc: shortcut.action,
  })),
  PRIVACY,
];

const entriesById = new Map(GUIDE_ENTRIES.map(entry => [entry.id, entry]));

export function getGuideEntry(id: string): GuideEntry | undefined {
  return entriesById.get(id);
}

export function normalizeGuideQuery(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}@]+/gu, ' ').trim();
}

function containsPhrase(text: string, query: string): boolean {
  return ` ${text} `.includes(` ${query} `);
}

const index = GUIDE_ENTRIES.map(entry => ({
  entry,
  names: [entry.title, ...entry.aliases ?? []].map(normalizeGuideQuery),
  fields: [entry.desc, entry.where, ...entry.body ?? []].map(text => ({ text, normalized: normalizeGuideQuery(text) })),
}));

export function searchGuide(query: string) {
  const normalized = normalizeGuideQuery(query);
  if (!normalized) return [];
  const words = normalized.split(' ');

  return index.flatMap(({ entry, names, fields }) => {
    const phrase = fields.find(field => containsPhrase(field.normalized, normalized));
    const partial = fields.find(field => words.every(word => containsPhrase(field.normalized, word)));
    const score = names.includes(normalized) ? 4
      : names.some(name => containsPhrase(name, normalized)) ? 3
      : names.some(name => words.every(word => containsPhrase(name, word))) ? 2
      : phrase || partial ? 1 : 0;
    return score ? [{ entry, score, snippet: score > 1 ? entry.desc : (phrase ?? partial)?.text ?? entry.desc }] : [];
  }).sort((a, b) => b.score - a.score);
}

export type GuideSearchResult = ReturnType<typeof searchGuide>[number];
