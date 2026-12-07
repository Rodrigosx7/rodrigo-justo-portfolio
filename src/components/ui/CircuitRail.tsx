'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { cn } from '@/lib/utils';
import { usePathname } from '@/i18n/navigation';

const SECTIONS: { id: string; pt: string; en: string; center?: boolean }[] = [
  { id: 'inicio', pt: 'Início', en: 'Home' },
  { id: 'ferramentas', pt: 'Ferramentas', en: 'Tools', center: true },
  { id: 'estudos', pt: 'Estudos', en: 'Studies' },
  { id: 'projetos', pt: 'Projetos', en: 'Projects' },
  { id: 'contato', pt: 'Contato', en: 'Contact', center: true },
];

/**
 * Trilha de circuito na lateral: a corrente "enche" o fio conforme a rolagem,
 * cada seção é um nó que acende quando você chega nela. Clique para pular.
 */
export default function CircuitRail() {
  // só existe na página inicial (nas páginas de projeto não há seções)
  return usePathname() === '/' ? <Rail /> : null;
}

function Rail() {
  const locale = useLocale() as 'pt' | 'en';
  const [progress, setProgress] = useState(0); // 0..1 ao longo do fio
  const targets = useRef<number[]>([]);
  const raf = useRef(0);
  const N = SECTIONS.length;

  useEffect(() => {
    // Ponto de rolagem "ideal" de cada seção: título logo abaixo do menu.
    const measure = () => {
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      targets.current = SECTIONS.map((s) => {
        const el = document.getElementById(s.id);
        if (!el || s.id === 'inicio') return 0; // início = topo da página
        // alinha o título da seção logo abaixo do menu
        const head = (el.firstElementChild as HTMLElement | null) ?? el;
        const top = el.getBoundingClientRect().top + window.scrollY;
        const y = s.center
          ? top + el.offsetHeight / 2 - vh / 2 // seção curta: fica no meio da tela
          : head.getBoundingClientRect().top + window.scrollY - 125;
        return Math.min(max, Math.max(0, y));
      });
    };
    const onScroll = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        const t = targets.current;
        const y = window.scrollY;
        let f = 0;
        if (y >= t[N - 1]) f = N - 1;
        else
          for (let i = 0; i < N - 1; i++) {
            if (y < t[i + 1]) {
              const span = t[i + 1] - t[i] || 1;
              f = i + Math.max(0, (y - t[i]) / span);
              break;
            }
          }
        setProgress(f / (N - 1));
      });
    };
    const refresh = () => {
      measure();
      onScroll();
    };
    refresh();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', refresh);
    const t1 = setTimeout(refresh, 800); // depois de imagens/fontes
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', refresh);
      clearTimeout(t1);
    };
  }, [N]);

  const active = Math.round(progress * (N - 1));
  const go = (i: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: targets.current[i] ?? 0, behavior: 'smooth' });
    history.replaceState(null, '', `#${SECTIONS[i].id}`);
  };
  return (
    <nav aria-label={locale === 'en' ? 'Page sections' : 'Seções da página'} className="fixed left-6 top-1/2 z-40 hidden h-[56vh] -translate-y-1/2 xl:block">
      {/* fio apagado */}
      <span className="absolute left-[7px] top-0 h-full w-[2px] rounded-full bg-tint/[0.07]" />
      {/* corrente */}
      <span
        className="absolute left-[7px] top-0 w-[2px] rounded-full bg-gradient-to-b from-accent-2 to-accent shadow-[0_0_10px_rgb(255_138_61/0.9)]"
        style={{ height: `${progress * 100}%` }}
      >
        {/* faísca na ponta */}
        <span className="rail-spark absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_4px_rgb(255_180_112/0.9)]" />
      </span>

      <ul>
        {SECTIONS.map((s, i) => {
          const on = progress >= i / (N - 1) - 0.01;
          return (
            <li key={s.id} className="absolute left-0 -translate-y-1/2" style={{ top: `${(i / (N - 1)) * 100}%` }}>
              <a href={`#${s.id}`} onClick={go(i)} className="group flex items-center gap-3" aria-current={active === i ? 'true' : undefined}>
                <span
                  className={cn(
                    'relative grid h-4 w-4 place-items-center rounded-[5px] border-2 transition-all duration-500',
                    on ? 'border-accent bg-ink shadow-[0_0_12px_rgb(255_138_61/0.8)]' : 'border-tint/15 bg-ink',
                    active === i && 'scale-125',
                  )}
                >
                  <span className={cn('h-1.5 w-1.5 rounded-[2px] transition-colors duration-500', on ? 'bg-accent-2' : 'bg-transparent')} />
                  {active === i && <span className="absolute inset-[-5px] animate-ping rounded-md border border-accent/50" />}
                </span>
                <span
                  className={cn(
                    'whitespace-nowrap rounded-md border border-line bg-ink/80 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider backdrop-blur transition-all duration-300',
                    active === i ? 'translate-x-0 text-accent opacity-100' : '-translate-x-2 text-mute opacity-0 group-hover:translate-x-0 group-hover:opacity-100',
                  )}
                >
                  {s[locale]}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
