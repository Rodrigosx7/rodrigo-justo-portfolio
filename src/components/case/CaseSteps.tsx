'use client';

import { useCallback, useEffect, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

type Step = { title: string; text: string };



/**
 * Etapas do case uma de cada vez: barra de progresso clicável,
 * botões Anterior/Avançar e setas do teclado. Na última etapa, vai para o próximo projeto.
 */
export default function CaseSteps({
  steps,
  labels,
  nextHref,
  nextTitle,
}: {
  steps: Step[];
  labels: { prev: string; next: string; nextProject: string; step: string };
  nextHref: string;
  nextTitle: string;
}) {
  const [i, setI] = useState(0);
  const last = steps.length - 1;
  const go = useCallback((n: number) => setI(Math.max(0, Math.min(last, n))), [last]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(i + 1);
      if (e.key === 'ArrowLeft') go(i - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [i, go]);

  return (
    <div>
      {/* progresso */}
      <ol className="grid grid-cols-3 gap-2">
        {steps.map((s, n) => (
          <li key={s.title}>
            <button type="button" onClick={() => go(n)} className="group w-full text-left" aria-current={n === i ? 'step' : undefined}>
              <span className="block h-1 overflow-hidden rounded-full bg-tint/10">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-accent to-accent-2 transition-all duration-500 ease-expo"
                  style={{ width: n <= i ? '100%' : '0%' }}
                />
              </span>
              <span className={cn('mt-2 block truncate font-mono text-[11px] uppercase tracking-wider transition-colors', n === i ? 'text-accent' : 'text-mute group-hover:text-bone')}>
                0{n + 1} · {s.title}
              </span>
            </button>
          </li>
        ))}
      </ol>

      {/* cartão da etapa atual */}
      <div className="mt-5 grid">
        {steps.map((s, n) => (
          <div
            key={s.title}
            aria-hidden={n !== i}
            className={cn(
              'card flex flex-col p-6 [grid-area:1/1] transition-all duration-500 ease-expo md:p-7',
              n === i ? 'translate-x-0 opacity-100' : n < i ? 'pointer-events-none -translate-x-8 opacity-0' : 'pointer-events-none translate-x-8 opacity-0',
            )}
          >
            <div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-mute">
                  {labels.step} {n + 1}/{steps.length}
                </p>
                <h2 className="font-display text-xl font-bold">{s.title}</h2>
              </div>
            </div>
            <p className="mt-4 leading-relaxed text-mute md:text-[17px]">{s.text}</p>
          </div>
        ))}
      </div>

      {/* navegação */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => go(i - 1)}
          disabled={i === 0}
          className="rounded-xl border border-line px-4 py-2.5 text-sm transition-colors hover:bg-tint/5 disabled:pointer-events-none disabled:opacity-30"
        >
          ← {labels.prev}
        </button>
        {i < last ? (
          <button
            type="button"
            onClick={() => go(i + 1)}
            className="group inline-flex items-center gap-2 rounded-xl bg-bone px-5 py-2.5 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
          >
            {labels.next}
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </button>
        ) : (
          <Link
            href={nextHref}
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-5 py-2.5 text-sm font-semibold text-[#0a1120] transition-transform hover:-translate-y-0.5"
          >
            {labels.nextProject}: {nextTitle}
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        )}
      </div>
    </div>
  );
}
