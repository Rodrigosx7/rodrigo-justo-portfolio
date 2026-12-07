'use client';

import { useLayoutEffect, useSyncExternalStore } from 'react';
import { useLocale } from 'next-intl';

/** Botão sol/lua: o sol "vira" lua (eclipse) e os raios giram e somem. Salva a escolha. */
export default function ThemeToggle() {
  const locale = useLocale();

  // Ao trocar de idioma o React recria o <html> e apaga a classe .light;
  // reaplica o tema salvo antes de pintar a tela.
  useLayoutEffect(() => {
    try {
      const saved = localStorage.getItem('theme');
      const want = saved ? saved === 'light' : matchMedia('(prefers-color-scheme: light)').matches;
      document.documentElement.classList.toggle('light', want);
    } catch {}
  }, [locale]);
  // lê a classe .light do <html> (servidor = escuro)
  const light = useSyncExternalStore(
    (cb) => {
      const mo = new MutationObserver(cb);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      return () => mo.disconnect();
    },
    () => document.documentElement.classList.contains('light'),
    () => false,
  );

  const toggle = () => {
    const root = document.documentElement;
    const next = !light;
    root.classList.add('theme-anim');
    root.classList.toggle('light', next);
    try {
      localStorage.setItem('theme', next ? 'light' : 'dark');
    } catch {}
    window.setTimeout(() => root.classList.remove('theme-anim'), 500);
  };

  const label = light
    ? locale === 'en'
      ? 'Switch to dark mode'
      : 'Mudar para modo escuro'
    : locale === 'en'
      ? 'Switch to light mode'
      : 'Mudar para modo claro';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="group grid h-10 w-10 place-items-center rounded-full border border-line bg-tint/[0.03] text-bone transition-all duration-300 hover:border-accent/50 hover:text-accent active:scale-90"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 overflow-visible" aria-hidden="true">
        <mask id="theme-moon">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" />
          <circle
            r="7"
            fill="#000"
            style={{
              transform: light ? 'translate(30px, -6px)' : 'translate(17px, 7px)',
              transition: 'transform .6s cubic-bezier(.5,1.6,.5,1)',
            }}
          />
        </mask>
        {/* disco: sol (claro) ou lua (escuro) */}
        <circle
          cx="12"
          cy="12"
          fill="currentColor"
          mask="url(#theme-moon)"
          style={{ r: light ? 5 : 8, transition: 'r .6s cubic-bezier(.5,1.6,.5,1)' } as React.CSSProperties}
        />
        {/* raios */}
        <g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          style={{
            transformOrigin: '12px 12px',
            transform: light ? 'rotate(0deg) scale(1)' : 'rotate(-90deg) scale(0)',
            opacity: light ? 1 : 0,
            transition: 'transform .6s cubic-bezier(.5,1.6,.5,1), opacity .3s',
          }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="12" y1="2.2" x2="12" y2="4.2" transform={`rotate(${a} 12 12)`} />
          ))}
        </g>
      </svg>
    </button>
  );
}
