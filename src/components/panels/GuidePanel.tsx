import { useEffect, useLayoutEffect, useMemo, useReducer, useRef, type RefObject } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, Search, X } from 'lucide-react';
import { useNavigation } from '@/src/contexts/NavigationContext';
import { useUI } from '@/src/contexts/UIContext';
import { FEATURES, GROUPS, PRIVACY, SHORTCUTS, SMALL_FEATURES, TIPS, type Feature } from './guide/guideContent';
import { GuideArticle } from './guide/GuideArticle';
import { getGuideActionLabel, getGuideEntry, normalizeGuideQuery, searchGuide } from './guide/guideSearch';
import { guideSession, startGuide, type GuideLocation, type GuideReference } from './guide/guideSession';

const HOME_TITLE = 'Panduan Pengguna';
const groupTitles = new Map(GROUPS.map(group => [
  group.id,
  group.id === 'world' ? 'Dunia & Codex' : group.title,
]));
const referenceTitles: Record<GuideReference, string> = {
  small: 'Fitur kecil',
  tips: 'Tips efisiensi & token',
  shortcuts: 'Pintasan & gestur',
};
const references: GuideReference[] = ['small', 'tips', 'shortcuts'];

function guideTitle(location: GuideLocation): string {
  switch (location.kind) {
    case 'home': return HOME_TITLE;
    case 'index': return 'Semua topik';
    case 'category': return groupTitles.get(location.group) ?? HOME_TITLE;
    case 'reference': return referenceTitles[location.reference];
    case 'article': return location.id === PRIVACY.id ? 'Privasi & data' : getGuideEntry(location.id)?.title ?? HOME_TITLE;
  }
}

function guideTriggerId(id: string) {
  return `guide-target-${id}`;
}

function GuideRow({ id, title, where, snippet, onClick }: {
  id: string;
  title: string;
  where?: string;
  snippet?: string;
  onClick: (triggerId: string) => void;
}) {
  const triggerId = guideTriggerId(id);
  return (
    <li className="min-w-0">
      <button
        id={triggerId}
        type="button"
        onClick={() => onClick(triggerId)}
        className="flex min-h-11 w-full min-w-0 items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left hover:bg-[var(--bg-tertiary)] focus-visible:relative focus-visible:z-10"
      >
        <span className="min-w-0 break-words">
          <span className="block font-semibold text-foreground">{title}</span>
          {where && <span className="block break-words text-sm text-[var(--text-secondary)]">{where}</span>}
          {snippet && <span className="mt-1 line-clamp-2 text-sm text-[var(--text-secondary)]">{snippet}</span>}
        </span>
        <ChevronRight size={16} className="shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
      </button>
    </li>
  );
}

const listClass = 'divide-y divide-[var(--border-primary)] rounded-xl border border-[var(--border-primary)] bg-[var(--bg-secondary)]';
const choicesClass = 'grid gap-2 @min-[36rem]:grid-cols-2 [&>li]:rounded-xl [&>li]:border [&>li]:border-[var(--border-primary)] [&>li]:bg-[var(--bg-secondary)]';
const backClass = 'inline-flex min-h-11 max-w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm font-semibold text-indigo-700 dark:text-indigo-300';

interface GuidePanelProps {
  scrollContainer: RefObject<HTMLDivElement | null>;
  origin?: { topic: string; label: string; returnToFeature: () => Promise<boolean> };
}

export function GuidePanel({ scrollContainer, origin }: GuidePanelProps) {
  const [session, dispatch] = useReducer(guideSession, origin?.topic, topic => startGuide(topic && getGuideEntry(topic) ? topic : undefined));
  const { location, position, query } = session.current;
  const previous = session.trail.at(-1);
  const searching = query.trim().length > 0;
  const validQuery = searching && normalizeGuideQuery(query).length > 0;
  const results = useMemo(() => searchGuide(query), [query]);
  const entry = location.kind === 'article' ? getGuideEntry(location.id) : undefined;
  const section = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const modalTrigger = useRef<HTMLButtonElement | null>(null);
  const { setViewMode } = useNavigation();
  const { isReplaceOpen, isExportOpen, isProjectManagerOpen, setIsReplaceOpen, setIsExportOpen, setIsProjectManagerOpen } = useUI();

  useLayoutEffect(() => {
    const container = scrollContainer.current;
    const trigger = position && section.current?.querySelector<HTMLButtonElement>(`#${CSS.escape(position.triggerId)}`);
    if (container) container.scrollTop = trigger && position ? position.scrollTop : 0;

    if (trigger) {
      trigger.focus({ preventScroll: true });
      trigger.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    } else {
      heading.current?.focus({ preventScroll: true });
    }
  }, [location, position, scrollContainer]);

  useEffect(() => {
    if (isReplaceOpen || isExportOpen || isProjectManagerOpen || !modalTrigger.current) return;
    const trigger = modalTrigger.current;
    modalTrigger.current = null;
    // Native dialogs can restore focus themselves. Cover dialogs that leave it on the body.
    if (document.activeElement === document.body || document.activeElement === trigger) {
      (trigger.isConnected ? trigger : heading.current)?.focus({ preventScroll: true });
    }
  }, [isReplaceOpen, isExportOpen, isProjectManagerOpen]);

  const open = (next: GuideLocation, triggerId: string) => dispatch({
    type: 'open',
    location: next,
    position: { triggerId, scrollTop: scrollContainer.current?.scrollTop ?? 0 },
  });
  const openEntry = (id: string, triggerId: string) => open({ kind: 'article', id }, triggerId);

  const clearQuery = (target: 'input' | 'heading') => {
    dispatch({ type: 'query', query: '' });
    if (scrollContainer.current) scrollContainer.current.scrollTop = 0;
    (target === 'input' ? input.current : heading.current)?.focus({ preventScroll: true });
  };

  const goBack = () => {
    if (!previous && origin) {
      void origin.returnToFeature();
      return;
    }
    dispatch({ type: 'back' });
  };

  const articleAction = entry?.feature ?? (entry?.openParent ? entry.parent : undefined);
  const contextualArticle = !previous && entry && entry.id === origin?.topic;
  const backLabel = previous
    ? previous.query.trim() ? 'hasil pencarian'
      : previous.location.kind === 'home' ? 'Panduan'
      : previous.location.kind === 'article' ? `panduan ${origin?.label ?? guideTitle(previous.location)}`
      : guideTitle(previous.location)
    : origin?.label ?? 'Panduan';

  const runAction = (feature: Feature, trigger: HTMLButtonElement) => {
    if (feature.actionKey) {
      modalTrigger.current = trigger;
      if (feature.actionKey === 'replace') setIsReplaceOpen(true);
      if (feature.actionKey === 'export') setIsExportOpen(true);
      if (feature.actionKey === 'project') setIsProjectManagerOpen(true);
    } else if (feature.view) {
      void setViewMode(feature.view).then(changed => {
        if (!changed && trigger.isConnected && document.activeElement === document.body) trigger.focus({ preventScroll: true });
      });
    }
  };

  const renderReferences = (className: string) => (
    <section className="space-y-2" aria-labelledby="guide-references">
      <h2 id="guide-references" className="font-semibold">Referensi</h2>
      <ul className={className}>
        {references.map(reference => (
          <GuideRow key={reference} id={reference} title={referenceTitles[reference]}
            onClick={triggerId => open({ kind: 'reference', reference }, triggerId)} />
        ))}
        <GuideRow id={PRIVACY.id} title="Privasi & data" onClick={triggerId => openEntry(PRIVACY.id, triggerId)} />
      </ul>
    </section>
  );

  const renderGroup = (group: (typeof GROUPS)[number], showTitle: boolean) => (
    <section key={group.id} className="space-y-2" aria-label={groupTitles.get(group.id)}>
      {showTitle && <h2 className="font-semibold">{groupTitles.get(group.id)}</h2>}
      {!showTitle && <p className="text-sm text-[var(--text-secondary)]">{group.subtitle}</p>}
      <ul className={listClass}>
        {FEATURES.filter(feature => feature.group === group.id).map(feature => (
          <GuideRow key={feature.id} id={feature.id} title={feature.title} where={feature.where}
            onClick={triggerId => openEntry(feature.id, triggerId)} />
        ))}
      </ul>
    </section>
  );

  const renderBrowse = () => {
    switch (location.kind) {
      case 'home':
        return (
          <>
            <section className="space-y-2" aria-labelledby="guide-categories">
              <h2 id="guide-categories" className="font-semibold">Telusuri topik</h2>
              <ul className={choicesClass}>
                {GROUPS.map(group => (
                  <GuideRow key={group.id} id={`group-${group.id}`} title={groupTitles.get(group.id) ?? group.title}
                    onClick={triggerId => open({ kind: 'category', group: group.id }, triggerId)} />
                ))}
                <GuideRow id="index" title="Semua topik" onClick={triggerId => open({ kind: 'index' }, triggerId)} />
              </ul>
            </section>
            {renderReferences(choicesClass)}
          </>
        );
      case 'index':
        return <>{GROUPS.map(group => renderGroup(group, true))}{renderReferences(listClass)}</>;
      case 'category':
        return GROUPS.filter(group => group.id === location.group).map(group => renderGroup(group, false));
      case 'reference': {
        if (location.reference === 'shortcuts') {
          return (
            <dl className={listClass}>
              {SHORTCUTS.map(shortcut => (
                <div key={shortcut.id} className="flex flex-wrap items-start gap-x-4 gap-y-1 px-3 py-3">
                  <dt className="max-w-full break-words"><kbd className="rounded bg-[var(--bg-tertiary)] px-1.5 py-0.5 text-sm">{shortcut.key}</kbd></dt>
                  <dd className="min-w-0 max-w-full break-words text-[var(--text-secondary)]">{shortcut.action}</dd>
                </div>
              ))}
            </dl>
          );
        }
        const items: readonly { id: string; title: string; where?: string }[] = location.reference === 'small' ? SMALL_FEATURES : TIPS;
        return (
          <ul className={listClass}>
            {items.map(item => (
              <GuideRow key={item.id} id={item.id} title={item.title} where={item.where}
                onClick={triggerId => openEntry(item.id, triggerId)} />
            ))}
          </ul>
        );
      }
      case 'article':
        return null;
    }
  };

  return (
    <div ref={section} className="@container mx-auto max-w-4xl space-y-6 px-4 py-6">
      <header className="space-y-2">
        {!searching && (previous || origin || location.kind !== 'home') && (
          <button type="button" className={backClass} onClick={goBack}>
            <ArrowLeft size={16} className="shrink-0" aria-hidden="true" />
            Kembali ke {backLabel}
          </button>
        )}
        <h1 ref={heading} tabIndex={-1} className="break-words text-xl font-semibold tracking-tight text-foreground @min-[36rem]:text-2xl">
          {searching ? HOME_TITLE : guideTitle(location)}
        </h1>
        {entry && entry.id !== PRIVACY.id && <p className="break-words text-sm text-[var(--text-secondary)]">{entry.where}</p>}
      </header>

      {!entry && (
        <div className="space-y-2" role="search" aria-label="Pencarian Panduan">
          <label htmlFor="guide-query" className="block text-sm font-semibold">Cari di Panduan</label>
          <div className="relative">
            <Search size={17} className="pointer-events-none absolute left-3 top-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
            <input
              ref={input} id="guide-query" type="search" value={query}
              onChange={event => {
                const value = event.target.value;
                if (!value.trim() && searching) clearQuery('input');
                else dispatch({ type: 'query', query: value });
              }}
              placeholder="Cari fitur, tugas, atau pintasan"
              className="min-h-11 w-full rounded-xl border border-slate-500 bg-[var(--bg-secondary)] pl-10 pr-12 text-base text-foreground placeholder:text-[var(--text-secondary)] dark:border-slate-400 [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query && (
              <button type="button" aria-label="Bersihkan pencarian" onClick={() => clearQuery('input')}
                className="absolute inset-y-0 right-0 flex min-w-11 items-center justify-center rounded-r-xl text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]">
                <X size={18} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {entry ? (
        <article className="max-w-[70ch] space-y-5 break-words text-base leading-relaxed text-foreground">
          <GuideArticle entry={entry} />
          {!contextualArticle && articleAction && (articleAction.view || articleAction.actionKey) && (
            <button type="button" onClick={event => runAction(articleAction, event.currentTarget)}
              className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-xl bg-indigo-700 px-4 py-2 text-left text-sm font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-700">
              {getGuideActionLabel(articleAction)}
              <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
            </button>
          )}
          {contextualArticle && (
            <button id={guideTriggerId('browse')} type="button" className={backClass}
              onClick={() => open({ kind: 'home' }, guideTriggerId('browse'))}>
              Telusuri Panduan
            </button>
          )}
        </article>
      ) : searching ? (
        <section aria-labelledby="guide-results" className="space-y-2">
          <h2 id="guide-results" className="text-lg font-semibold">Hasil pencarian</h2>
          <p role="status" className="break-words text-sm text-[var(--text-secondary)]">
            {!validQuery ? 'Coba masukkan nama fitur, tugas, atau pintasan.'
              : results.length ? `${results.length} hasil` : `Tidak ada hasil untuk “${query.trim()}”.`}
          </p>
          {results.length ? (
            <ul className={listClass}>
              {results.map(result => (
                <GuideRow key={result.entry.id} id={result.entry.id} title={result.entry.title} where={result.entry.where}
                  snippet={result.snippet} onClick={triggerId => openEntry(result.entry.id, triggerId)} />
              ))}
            </ul>
          ) : (
            <>
              {validQuery && <p>Coba nama fitur atau istilah yang lebih singkat.</p>}
              <button type="button" className={backClass} onClick={() => clearQuery('heading')}>
                <ArrowLeft size={16} aria-hidden="true" />
                Kembali ke {location.kind === 'home' ? 'Panduan' : guideTitle(location)}
              </button>
            </>
          )}
        </section>
      ) : (
        <>
          {origin && !getGuideEntry(origin.topic) && <p role="status">Topik panduan tidak tersedia. Cari topik lain atau pilih kategori.</p>}
          {renderBrowse()}
        </>
      )}
    </div>
  );
}
