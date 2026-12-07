import { GUIDE_TASKS, PRIVACY, type Feature } from './guideContent';
import type { GuideEntry } from './guideSearch';

export function GuideArticle({ entry }: { entry: GuideEntry }) {
  if (!entry.feature) {
    return (
      <>
        <p>{entry.desc}</p>
        {entry.id === PRIVACY.id && (
          <ul className="list-disc space-y-2 pl-5">
            {PRIVACY.points.map(point => <li key={point}>{point}</li>)}
          </ul>
        )}
      </>
    );
  }

  const feature: Feature = entry.feature;
  return (
    <>
      <p>{feature.what}</p>
      <section className="space-y-2">
        <h2 className="font-semibold">Cara pakai</h2>
        <ol className="list-decimal space-y-2 pl-5">
          {feature.steps.map(step => <li key={step}>{step}</li>)}
        </ol>
      </section>
      {!!feature.detail?.length && (
        <section className="space-y-2">
          <h2 className="font-semibold">Detail dan catatan</h2>
          <ul className="list-disc space-y-2 pl-5">
            {feature.detail.map(detail => <li key={detail}>{detail}</li>)}
          </ul>
        </section>
      )}
      {feature.questions?.map(({ id, question, answer }) => (
        <details key={id} id={`guide-${feature.id}-${id}`} className="rounded-lg border border-[var(--border-primary)] px-3">
          <summary className="min-h-11 cursor-pointer py-2 font-semibold">{question}</summary>
          <p className="pb-3">{answer}</p>
        </details>
      ))}
      {feature.tip && (
        <section className="space-y-1 rounded-lg bg-[var(--bg-tertiary)] p-4">
          <h2 className="font-semibold">Tips</h2>
          <p>{feature.tip}</p>
        </section>
      )}
      {GUIDE_TASKS.filter(task => task.parentId === feature.id).map(task => (
        <section key={task.id} id={`guide-${task.id}`} className="space-y-1">
          <h2 className="font-semibold">{task.title}</h2>
          <p>{task.desc}</p>
        </section>
      ))}
    </>
  );
}
