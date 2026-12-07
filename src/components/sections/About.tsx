import { getLocale, getTranslations } from 'next-intl/server';
import { profile } from '@/content/site';
import { tr } from '@/lib/utils';
import Reveal from '@/components/ui/Reveal';
import Card from '@/components/ui/Card';
import SectionTitle from '@/components/ui/SectionTitle';

const HIGHLIGHTS = [
  { icon: '⚡', title: { pt: 'Eletrotécnica', en: 'Electrotechnics' }, text: { pt: 'Base técnica em sistemas elétricos', en: 'Technical base in electrical systems' } },
  { icon: '</>', title: { pt: 'Desenvolvimento', en: 'Development' }, text: { pt: 'Estudando ADS no IFTM', en: 'Studying Systems Dev. at IFTM' } },
  { icon: '⚙', title: { pt: 'Automação', en: 'Automation' }, text: { pt: 'Tarefas repetitivas viram sistemas', en: 'Repetitive tasks become systems' } },
];

export default async function About() {
  const t = await getTranslations('about');
  const locale = await getLocale();

  return (
    <section id="sobre" className="mx-auto max-w-5xl px-5 py-24 md:py-32">
      <SectionTitle label={t('label')} title={t('title')} accent={t('titleAccent')} />

      <div className="grid gap-10 md:grid-cols-[1.3fr_1fr] md:gap-14">
        <div className="space-y-5 text-base leading-relaxed text-mute md:text-lg">
          {tr(profile.bio, locale).map((p, i) => (
            <Reveal key={i} delay={i * 80} as="p">
              {p}
            </Reveal>
          ))}
        </div>

        <div className="grid gap-4">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal key={h.icon} delay={i * 100}>
              <Card className="flex items-center gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-tint/[0.04] font-mono text-sm text-accent">
                  {h.icon}
                </span>
                <div>
                  <h3 className="font-display font-medium">{tr(h.title, locale)}</h3>
                  <p className="text-sm text-mute">{tr(h.text, locale)}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
