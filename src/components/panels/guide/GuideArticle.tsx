import type { ReactNode } from 'react';
import { GUIDE_TASKS, PRIVACY } from './guideContent';
import type { GuideEntry } from './guideSearch';

export function GuideArticle({ entry, action }: { entry: GuideEntry; action?: ReactNode }) {
  if (!entry.feature) {
    return (
      <>
        <p>{entry.desc}</p>
        {entry.id === PRIVACY.id && (
          <ul className="list-disc space-y-2 pl-5">
            {PRIVACY.points.map(point => <li key={point}>{point}</li>)}
          </ul>
        )}
        {action}
      </>
    );
  }

  const feature = entry.feature;
  const isPlotPromiseGuide = feature.id === 'promises';
  const questions = feature.questions?.map(({ id, question, answer }) => (
    <details key={id} id={`guide-${feature.id}-${id}`} className={isPlotPromiseGuide ? 'px-3' : 'rounded-lg border border-[var(--border-primary)] px-3'}>
      <summary className="min-h-11 cursor-pointer py-2 font-semibold">{question}</summary>
      <p className="pb-3">{answer}</p>
    </details>
  ));
  const tip = feature.tip && (
    <section className="space-y-1 rounded-lg bg-[var(--bg-tertiary)] p-4">
      <h2 className="font-semibold">Tips</h2>
      <p>{feature.tip}</p>
    </section>
  );

  return (
    <>
      <p>{feature.what}</p>
      <section className="space-y-2">
        <h2 className={isPlotPromiseGuide ? 'text-lg font-semibold' : 'font-semibold'}>Cara pakai</h2>
        <ol className={isPlotPromiseGuide ? 'list-decimal space-y-4 pl-5 marker:font-semibold marker:text-indigo-700 dark:marker:text-indigo-300' : 'list-decimal space-y-2 pl-5'}>
          {feature.steps.map(step => typeof step === 'string' ? (
            <li key={step}>{step}</li>
          ) : (
            <li key={step.title} className="space-y-1 pl-1">
              <h3 className="font-semibold">{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
      {isPlotPromiseGuide && action}
      {!!feature.detail?.length && (
        <section className="space-y-2">
          <h2 className="font-semibold">Detail dan catatan</h2>
          <ul className="list-disc space-y-2 pl-5">
            {feature.detail.map(detail => <li key={detail}>{detail}</li>)}
          </ul>
        </section>
      )}
      {isPlotPromiseGuide && tip}
      {isPlotPromiseGuide && questions?.length ? (
        <section className="space-y-2" aria-labelledby="guide-plot-promise-faq">
          <h2 id="guide-plot-promise-faq" className="text-lg font-semibold">Pertanyaan umum</h2>
          <div className="divide-y divide-[var(--border-primary)] rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)]">
            {questions}
          </div>
        </section>
      ) : questions}
      {!isPlotPromiseGuide && tip}
      {GUIDE_TASKS.filter(task => task.parentId === feature.id).map(task => (
        <section key={task.id} id={`guide-${task.id}`} className="space-y-1">
          <h2 className="font-semibold">{task.title}</h2>
          <p>{task.desc}</p>
        </section>
      ))}
      {!isPlotPromiseGuide && action}
    </>
  );
}
