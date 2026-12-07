import { getTranslations } from 'next-intl/server';
import { profile } from '@/content/site';

export default async function Footer() {
  const t = await getTranslations('footer');
  return (
    <footer id="rodape" className="mx-auto mt-10 max-w-5xl px-5 pb-10">
      <div className="flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-sm text-mute sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. {t('rights')}.
        </p>
        <a href="#inicio" className="transition-colors hover:text-bone">
          {t('top')} ↑
        </a>
      </div>
    </footer>
  );
}
