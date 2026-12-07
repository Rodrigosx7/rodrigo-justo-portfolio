import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Project } from '@/content/site';
import { tr } from '@/lib/utils';
import ArtFallback from '@/components/ui/ArtFallback';
import Reveal from '@/components/ui/Reveal';
import CaseSteps from './CaseSteps';

/**
 * Tela do projeto em uma tela só (desktop): prévia do site à esquerda,
 * etapas desafio → solução → aprendizado à direita.
 */
export default async function CaseStudy({ project, next }: { project: Project; next: Project }) {
  const t = await getTranslations('case');
  const locale = await getLocale();
  const en = locale === 'en';

  const steps = [
    { title: t('challenge'), text: tr(project.challenge, locale) },
    { title: t('solution'), text: tr(project.solution, locale) },
    { title: t('learnings'), text: tr(project.learnings, locale) },
  ];
  const host = project.links.live?.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <article className="case-screen mx-auto grid w-full max-w-7xl gap-8 px-5 pb-8 pt-28 lg:h-[100svh] lg:grid-cols-[1.35fr_1fr] lg:gap-10 lg:pb-6">
      {/* prévia do site numa janela de navegador */}
      <Reveal className="flex min-h-0 flex-col justify-center">
        <div className="overflow-hidden rounded-2xl border border-line bg-ink-2 shadow-2xl">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            {host && (
              <span className="ml-3 flex-1 truncate rounded-md bg-tint/[0.05] px-3 py-1 text-center font-mono text-xs text-mute">🔒 {host}</span>
            )}
          </div>
          <div className="group relative aspect-[16/10]">
            {project.image ? (
              <Image
                src={project.image}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover object-top transition-transform duration-[1.2s] ease-expo group-hover:scale-[1.03]"
              />
            ) : (
              <ArtFallback colors={project.colors} />
            )}
          </div>
        </div>
        {/* stack */}
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="rounded-lg border border-line bg-tint/[0.03] px-3 py-1 text-xs text-mute">
              {s}
            </li>
          ))}
        </ul>
      </Reveal>

      {/* informações + etapas */}
      <Reveal delay={120} className="flex min-h-0 flex-col justify-center">
        <Link href="/#projetos" className="w-fit text-sm text-mute transition-colors hover:text-bone">
          ← {t('back')}
        </Link>
        <p className="mt-5 font-mono text-xs uppercase tracking-wider text-accent">
          {tr(project.category, locale)} · {project.year}
        </p>
        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.03em] md:text-5xl">{tr(project.title, locale)}</h1>
        <p className="mt-3 leading-relaxed text-mute">{tr(project.summary, locale)}</p>

        <div className="mt-4 flex flex-wrap gap-3">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent/20"
            >
              {t('live')} ↗
            </a>
          )}
          {project.links.repo && (
            <a href={project.links.repo} target="_blank" rel="noreferrer" className="rounded-xl border border-line px-4 py-2 text-sm transition-colors hover:bg-tint/5">
              {t('repo')} ↗
            </a>
          )}
        </div>

        <div className="mt-6">
          <CaseSteps
            steps={steps}
            nextHref={`/projetos/${next.slug}`}
            nextTitle={tr(next.title, locale)}
            labels={{
              prev: en ? 'Back' : 'Anterior',
              next: en ? 'Next step' : 'Avançar',
              nextProject: t('next'),
              step: en ? 'Step' : 'Etapa',
            }}
          />
        </div>
      </Reveal>
    </article>
  );
}
