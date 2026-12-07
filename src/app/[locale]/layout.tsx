import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { Sora, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { siteUrl } from '@/lib/site-url';
import Nav from '@/components/ui/Nav';
import CircuitRail from '@/components/ui/CircuitRail';
import Footer from '@/components/sections/Footer';
import '../globals.css';

// Títulos: Sora (geométrica, moderna). Texto: Plus Jakarta Sans.
const display = Sora({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--font-space', display: 'swap' });
const sans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const logo = Sora({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-sora', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono-j', display: 'swap' });

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t('title'), template: `%s — ${t('title')}` },
    description: t('description'),
    alternates: {
      canonical: `/${locale}`,
      languages: { 'pt-BR': '/pt', en: '/en', 'x-default': '/pt' },
    },
    openGraph: {
      type: 'website',
      title: t('title'),
      description: t('description'),
      locale: locale === 'en' ? 'en_US' : 'pt_BR',
      url: `/${locale}`,
    },
    twitter: { card: 'summary_large_image', title: t('title'), description: t('description') },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0a1120' },
    { media: '(prefers-color-scheme: light)', color: '#f6f7fb' },
  ],
  colorScheme: 'dark',
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html
      lang={locale === 'en' ? 'en' : 'pt-BR'}
      className={`${display.variable} ${sans.variable} ${mono.variable} ${logo.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* aplica o tema salvo antes de pintar a página (evita piscar) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');if(t==='light')document.documentElement.classList.add('light')}catch(e){}`,
          }}
        />
      </head>
      <body>
        <NextIntlClientProvider>
          <div className="page-bg" aria-hidden="true" />
          <Nav />
          <CircuitRail />
          <main id="conteudo">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
