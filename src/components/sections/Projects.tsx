import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { projects } from '@/content/site';
import { tr } from '@/lib/utils';
import Reveal from '@/components/ui/Reveal';
import Card from '@/components/ui/Card';
import ArtFallback from '@/components/ui/ArtFallback';
import SectionTitle from '@/components/ui/SectionTitle';

export default async function Projects() {
  const t = await getTranslations('projects');
  const locale = await getLocale();

  return (
    <section id="projetos" className="mx-auto max-w-5xl px-5 py-24 md:py-32">
      <SectionTitle label={t('label')} title={t('title')} accent={t('titleAccent')} />

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 150} className="proj h-full">
            <Link href={`/projetos/${p.slug}`} className="group block h-full rounded-[1.25rem]">
              <Card className="flex h-full flex-col p-2">
                <div className="proj-img relative aspect-[16/10] overflow-hidden rounded-[0.9rem]">
                  <div className="absolute inset-0 transition-transform duration-700 ease-expo group-hover:scale-105">
                    {p.image ? (
                      <Image src={p.image} alt="" fill sizes="(min-width: 768px) 480px, 92vw" className="object-cover" />
                    ) : (
                      <ArtFallback colors={p.colors} />
                    )}
                  </div>
                  <span aria-hidden="true" className="proj-shine pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-15deg] bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-ink/60 px-2.5 py-1 font-mono text-[11px] text-bone/80 backdrop-blur">
                    {p.year}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-mute">{tr(p.category, locale)}</p>
                      <h3 className="mt-1 font-display text-xl font-semibold">{tr(p.title, locale)}</h3>
                    </div>
                    <span
                      aria-hidden="true"
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 ease-expo group-hover:rotate-45 group-hover:border-transparent group-hover:bg-bone group-hover:text-ink"
                    >
                      ↗
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-mute">{tr(p.summary, locale)}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {p.stack.map((s, j) => (
                      <li key={s} style={{ ['--j' as string]: j }} className="proj-chip rounded-md bg-tint/[0.05] px-2 py-0.5 text-[11px] text-mute">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
