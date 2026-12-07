import { getLocale, getTranslations } from 'next-intl/server';
import { studies } from '@/content/site';
import { cn, tr } from '@/lib/utils';
import Reveal from '@/components/ui/Reveal';
import Card from '@/components/ui/Card';
import SectionTitle from '@/components/ui/SectionTitle';
import IfLogo from '@/components/ui/IfLogo';
import PcModel from './PcModel';

export default async function Studies() {
  const t = await getTranslations('studies');
  const locale = await getLocale();

  return (
    <section id="estudos" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <SectionTitle label={t('label')} title={t('title')} accent={t('titleAccent')} />

      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
        {/* linha do tempo */}
        <ol className="relative grid gap-6 pl-8">
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-[11px] top-6 w-px bg-gradient-to-b from-accent via-accent/40 to-emerald-400/60"
          />
          {studies.map((s, i) => {
            const [inst, campus] = s.institution.split(' — ');
            const progress = s.status === 'progress';
            return (
              <Reveal key={s.institution} as="li" delay={i * 140} className="relative">
                {/* marcador na linha */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -left-8 top-9 grid h-6 w-6 place-items-center rounded-full border-2 bg-ink',
                    progress ? 'border-accent' : 'border-emerald-400',
                  )}
                >
                  <span className={cn('h-2 w-2 rounded-full', progress ? 'animate-pulse bg-accent' : 'bg-emerald-400')} />
                </span>

                <Card className="group p-6 md:p-7">
                  <div className="flex items-start gap-4">
                    {/* logo do IF */}
                    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white shadow-[0_8px_24px_-10px_rgb(47_158_65/0.6)] transition-transform duration-500 ease-expo group-hover:-rotate-6 group-hover:scale-110">
                      <IfLogo className="h-8 w-auto" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-display text-sm font-semibold">
                          {inst}
                          {campus && <span className="font-normal text-mute"> · {campus}</span>}
                        </p>
                        <span
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium',
                            progress ? 'border-accent/30 bg-accent/10 text-accent' : 'border-emerald-400/30 bg-emerald-400/10 text-emerald-400',
                          )}
                        >
                          {progress ? t('inProgress') : `✓ ${t('done')}`}
                        </span>
                      </div>
                      {s.period && <p className="mt-0.5 font-mono text-xs text-mute">{tr(s.period, locale)}</p>}
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight">{tr(s.title, locale)}</h3>
                  <p className="mt-2 leading-relaxed text-mute">{tr(s.description, locale)}</p>

                  {progress && (
                    <div className="mt-5">
                      <div className="h-1.5 overflow-hidden rounded-full bg-tint/[0.06]">
                        <div className="h-full w-5/6 rounded-full bg-gradient-to-r from-accent to-accent-2 study-bar" />
                      </div>
                    </div>
                  )}

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-lg border border-line bg-tint/[0.03] px-2.5 py-1 text-xs text-mute transition-colors group-hover:border-accent/30 group-hover:text-bone"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            );
          })}
        </ol>

        <Reveal delay={150}>
          <PcModel />
        </Reveal>
      </div>
    </section>
  );
}
