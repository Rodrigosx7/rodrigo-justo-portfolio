'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { profile } from '@/content/site';
import { cn } from '@/lib/utils';
import ThemeToggle from './ThemeToggle';

const LINKS = [
  { id: 'estudos', key: 'studies' },
  { id: 'projetos', key: 'projects' },
  { id: 'contato', key: 'contact' },
] as const;

/** Bandeirinhas em SVG (emoji de bandeira não aparece no Windows). */
function Flag({ code }: { code: string }) {
  return (
    <svg viewBox="0 0 20 14" className="h-3 w-[18px] overflow-hidden rounded-[3px] shadow-sm" aria-hidden="true">
      {code === 'pt' ? (
        <>
          <rect width="20" height="14" fill="#009c3b" />
          <path d="M10 1.6 L18 7 L10 12.4 L2 7 Z" fill="#ffdf00" />
          <circle cx="10" cy="7" r="3" fill="#002776" />
        </>
      ) : (
        <>
          <rect width="20" height="14" fill="#fff" />
          {[0, 2, 4, 6, 8, 10, 12].map((y) => (
            <rect key={y} y={y} width="20" height="1.08" fill="#b22234" transform={`translate(0 ${y * 0.077})`} />
          ))}
          <rect width="9" height="7.5" fill="#3c3b6e" />
        </>
      )}
    </svg>
  );
}

/** Links do desktop: pílula que desliza até o link sob o mouse e marca a seção atual. */
function DesktopLinks({ label }: { label: (k: (typeof LINKS)[number]['key']) => string }) {
  const items = useRef<(HTMLAnchorElement | null)[]>([]);
  const [active, setActive] = useState(-1);
  const [hover, setHover] = useState(-1);
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false });

  // Seção visível no momento
  useEffect(() => {
    const els = LINKS.map((l) => document.getElementById(l.id));
    const onScroll = () => {
      const mid = window.innerHeight * 0.4;
      let idx = -1;
      els.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= mid) idx = i;
      });
      setActive(idx);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const target = hover >= 0 ? hover : active;
  useEffect(() => {
    const el = items.current[target];
    if (!el) {
      setPill((p) => ({ ...p, visible: false }));
      return;
    }
    setPill({ left: el.offsetLeft, width: el.offsetWidth, visible: true });
  }, [target]);

  return (
    <nav aria-label="Principal" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
      <ul className="relative flex items-center gap-1 rounded-xl border border-line bg-tint/[0.02] p-1" onMouseLeave={() => setHover(-1)}>
        <span
          aria-hidden="true"
          className="absolute top-1 bottom-1 rounded-lg border border-accent/30 bg-accent/10 shadow-[0_0_20px_-4px_rgb(255_138_61/0.5)] transition-all duration-500 ease-expo"
          style={{ left: pill.left, width: pill.width, opacity: pill.visible ? 1 : 0 }}
        />
        {LINKS.map((l, i) => (
          <li key={l.id}>
            <Link
              ref={(el) => {
                items.current[i] = el;
              }}
              href={`/#${l.id}`}
              onMouseEnter={() => setHover(i)}
              aria-current={active === i ? 'true' : undefined}
              className={cn(
                'relative flex items-center gap-2 rounded-lg px-4 py-2.5 text-[17px] font-medium transition-colors duration-300 lg:px-5',
                target === i ? 'text-bone' : 'text-mute hover:text-bone',
              )}
            >
              <span className="font-mono text-[11px] text-accent/80">0{i + 1}</span>
              {label(l.key)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Nav() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const switchLocale = (next: 'pt' | 'en') => {
    if (next !== locale) router.replace(pathname, { locale: next, scroll: false });
  };

  return (
    <>
      <a
        href="#conteudo"
        className="fixed left-4 top-4 z-[120] -translate-y-24 rounded-full bg-bone px-4 py-2 text-sm text-ink focus:translate-y-0"
      >
        {t('skip')}
      </a>

      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
        <div
          className={cn(
            'relative mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-500 md:px-5 md:py-3.5',
            scrolled || open ? 'border-line bg-ink/70 backdrop-blur-xl' : 'border-transparent',
          )}
        >
          <Link
            href="/"
            onClick={(e) => {
              // já na página inicial: sobe suave até o topo
              if (pathname === '/') {
                e.preventDefault();
                setOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
                history.replaceState(null, '', window.location.pathname);
              }
            }}
            className="group flex items-center gap-3" aria-label={`${profile.name} — ${t('home')}`}>
            <span className="whitespace-nowrap font-logo text-lg font-bold tracking-tight sm:text-xl md:text-2xl">
              {profile.firstName}{' '}
              <span className="bg-gradient-to-r from-accent to-accent-2 bg-[length:200%_100%] bg-clip-text text-transparent transition-[background-position] duration-700 group-hover:bg-[position:100%_0]">
                {profile.lastName}
              </span>
              <span className="text-accent">.</span>
            </span>
          </Link>

          <DesktopLinks label={(k) => t(k)} />

          {/* barra de progresso da rolagem */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-4 right-4 h-px origin-left bg-gradient-to-r from-accent to-accent-2"
            style={{ transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
          />

          <div className="flex items-center gap-2">
            <ThemeToggle />
            {/* interruptor de idioma: bolinha com bandeira desliza com mola */}
            <button
              type="button"
              onClick={() => switchLocale(locale === 'pt' ? 'en' : 'pt')}
              aria-label={`${t('language')}: ${locale === 'pt' ? 'English' : 'Português'}`}
              title={locale === 'pt' ? 'Switch to English' : 'Mudar para Português'}
              className="group relative flex h-10 w-[92px] items-center rounded-full border border-line bg-tint/[0.03] px-1 font-mono text-[11px] font-bold uppercase transition-colors hover:border-accent/50"
            >
              <span className={cn('absolute left-3 transition-opacity duration-300', locale === 'pt' ? 'opacity-0' : 'text-mute')}>pt</span>
              <span className={cn('absolute right-3 transition-opacity duration-300', locale === 'en' ? 'opacity-0' : 'text-mute')}>en</span>
              <span
                aria-hidden="true"
                className="relative grid h-8 w-12 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-[#0a1120] shadow-[0_0_18px_-2px_rgb(255_138_61/0.7)] transition-transform duration-500 group-hover:scale-105 group-active:scale-90"
                style={{
                  transform: `translateX(${locale === 'en' ? '34px' : '0'})`,
                  transitionTimingFunction: 'cubic-bezier(.5,1.8,.5,.8)',
                }}
              >
                <span key={locale} className="flex items-center gap-1" style={{ animation: 'lang-pop .45s cubic-bezier(.5,1.8,.5,.8)' }}>
                  <Flag code={locale} />
                  {locale}
                </span>
              </span>
            </button>
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-lg border border-line lg:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? t('close') : t('menu')}
            >
              <span className="relative block h-3 w-4">
                <span className={cn('absolute left-0 top-0 h-px w-4 bg-bone transition-transform duration-300', open && 'translate-y-1.5 rotate-45')} />
                <span className={cn('absolute bottom-0 left-0 h-px w-4 bg-bone transition-transform duration-300', open && '-translate-y-1.5 -rotate-45')} />
              </span>
            </button>
          </div>
        </div>

        <nav
          id="menu-mobile"
          aria-label="Menu"
          className={cn(
            'mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl border border-line bg-ink/90 backdrop-blur-xl transition-all duration-500 ease-expo lg:hidden',
            open ? 'max-h-80 opacity-100' : 'pointer-events-none max-h-0 opacity-0',
          )}
        >
          <ul className="p-2">
            {LINKS.map((l) => (
              <li key={l.id}>
                <Link
                  href={`/#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-lg hover:bg-tint/5"
                >
                  {t(l.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
