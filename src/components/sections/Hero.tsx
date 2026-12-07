import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { profile, socials } from '@/content/site';
import { tr } from '@/lib/utils';
import Reveal from '@/components/ui/Reveal';
import SocialIcons from '@/components/ui/SocialIcons';
import PowerFrame from '@/components/ui/PowerFrame';

export default async function Hero() {
  const t = await getTranslations('hero');
  const locale = await getLocale();

  return (
    <section
      id="inicio"
      className="mx-auto grid min-h-[100svh] w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-28 md:grid-cols-[1.15fr_1fr] md:gap-16"
    >
      <div>
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-tint/[0.03] px-3 py-1.5 text-xs text-mute">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {t('available')}
          </span>
        </Reveal>

        <Reveal delay={80}>
          <p className="mt-6 text-lg text-mute">{t('greeting')}</p>
          <h1 className="mt-1 font-display text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
            {profile.firstName} <span className="text-gradient">{profile.lastName}</span>
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-mute md:text-lg">{tr(profile.intro, locale)}</p>
        </Reveal>

        <Reveal delay={240} className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/#projetos" className="btn-spark group">
            <span className="relative z-10 inline-flex items-center gap-2">
              {t('ctaProjects')}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </Link>
          <Link
            href="/#contato"
            className="group relative inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-bone"
          >
            {t('ctaContact')}
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-2 right-2 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-2 transition-transform duration-500 ease-expo group-hover:scale-x-100"
            />
            <span aria-hidden="true" className="text-accent transition-transform duration-300 group-hover:translate-x-1">
              ↗
            </span>
          </Link>
        </Reveal>

        <Reveal delay={320} className="mt-10">
          <SocialIcons socials={socials} />
        </Reveal>
      </div>

      <Reveal delay={200} className="mx-auto w-full max-w-[400px]">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-8 -z-10 rounded-[2.5rem] blur-3xl"
            style={{
              background: 'radial-gradient(60% 60% at 60% 40%, rgb(255 138 61 / 0.3), transparent 70%), radial-gradient(50% 50% at 25% 75%, rgb(59 130 246 / 0.3), transparent 70%)',
            }}
          />
          {profile.portrait && (
            <PowerFrame src={profile.portrait} alt={profile.name} replayLabel={locale === 'en' ? 'Power on again' : 'Ligar de novo'} />
          )}
        </div>
      </Reveal>
    </section>
  );
}
