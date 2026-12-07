import { getTranslations } from 'next-intl/server';
import { profile, socials } from '@/content/site';
import Reveal from '@/components/ui/Reveal';
import Card from '@/components/ui/Card';
import SectionTitle from '@/components/ui/SectionTitle';
import CopyEmail from '@/components/ui/CopyEmail';
import ContactForm from './ContactForm';

export default async function Contact() {
  const t = await getTranslations('contact');

  return (
    <section id="contato" className="mx-auto max-w-5xl px-5 py-24 md:py-32">
      <SectionTitle label={t('label')} title={t('line1')} accent={t('line2')} />

      <div className="grid gap-5 md:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col gap-4">
          <Reveal>
            <p className="mb-2 leading-relaxed text-mute">{t('intro')}</p>
          </Reveal>
          <Reveal delay={80}>
            <Card className="p-5">
              <p className="text-xs text-mute">E-mail</p>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
                <a href={`mailto:${profile.email}`} className="break-all font-medium hover:text-accent">
                  {profile.email}
                </a>
                <CopyEmail email={profile.email} copy={t('copy')} copied={t('copied')} />
              </div>
            </Card>
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            {socials.map((s, i) => (
              <Reveal key={s.name} delay={160 + i * 80} className="h-full">
                <a href={s.href} target="_blank" rel="noreferrer" className="group block h-full rounded-[1.25rem]">
                  <Card className="h-full p-5">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">{s.name}</p>
                      <span aria-hidden="true" className="text-mute transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent">
                        ↗
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-mute">{s.handle}</p>
                  </Card>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={120}>
          <Card tilt={0} className="p-6 md:p-8">
            <ContactForm />
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
