import type { ReactNode } from 'react';
import type { Social } from '@/content/site';
import { cn } from '@/lib/utils';

const ICONS: Record<string, { color: string; svg: ReactNode }> = {
  GitHub: {
    color: '#e6edf3',
    svg: (
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.68 0-1.26.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.82 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    ),
  },
  LinkedIn: {
    color: '#0a66c2',
    svg: (
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    ),
  },
  Instagram: {
    color: '#e1306c',
    svg: (
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.12 1.38A5.86 5.86 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.12a5.86 5.86 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 0 0 2.12-1.38 5.86 5.86 0 0 0 1.38-2.12c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 0 0-1.38-2.13A5.86 5.86 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" />
    ),
  },
  WhatsApp: {
    color: '#25d366',
    svg: (
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48a9 9 0 0 1-1.66-2.06c-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.05 21.8h-.01a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.71.97.99-3.62-.24-.37a9.8 9.8 0 0 1-1.5-5.22c0-5.42 4.42-9.83 9.84-9.83a9.8 9.8 0 0 1 9.83 9.84c0 5.42-4.42 9.82-9.84 9.82Zm8.37-18.2A11.76 11.76 0 0 0 12.05.13C5.5.13.17 5.46.17 12.01c0 2.1.55 4.14 1.59 5.94L.07 24l6.2-1.63a11.84 11.84 0 0 0 5.77 1.47h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.24-6.16-3.5-8.4Z" />
    ),
  },
};

/** Fundo de cada marca (Instagram usa o degradê oficial). */
const BG: Record<string, string> = {
  GitHub: 'linear-gradient(135deg, #3b4350, #161b22)',
  LinkedIn: 'linear-gradient(135deg, #2b8ae6, #0a66c2)',
  Instagram: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285aeb 90%)',
  WhatsApp: 'linear-gradient(135deg, #4be27f, #1faa52)',
};

/**
 * Botões das redes já coloridos: flutuam em onda, um reflexo de luz passa de tempos em tempos
 * e, no hover, crescem, inclinam e acendem um brilho na cor da marca.
 */
export default function SocialIcons({ socials, className }: { socials: Social[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-3.5', className)}>
      {socials.map((s, i) => {
        const icon = ICONS[s.name];
        return (
          <li key={s.name} className="social-float" style={{ animationDelay: `${i * 0.25}s` }}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${s.name} — ${s.handle}`}
              className="group relative grid h-12 w-12 place-items-center rounded-2xl text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] transition-transform duration-500 ease-expo hover:-translate-y-1 hover:-rotate-6 hover:scale-115"
              style={{ '--brand': icon?.color ?? '#ff8a3d', background: BG[s.name] ?? 'var(--brand)' } as React.CSSProperties}
            >
              {/* brilho na cor da marca (fraco sempre, forte no hover) */}
              <span className="absolute inset-0 -z-10 rounded-2xl bg-[var(--brand)] opacity-30 blur-lg transition-opacity duration-500 group-hover:opacity-80" />
              {/* reflexo de luz que atravessa */}
              <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                <span className="social-shine absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent" style={{ animationDelay: `${i * 0.35}s` }} />
              </span>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="relative h-[22px] w-[22px] fill-current drop-shadow-[0_1px_2px_rgb(0_0_0/0.3)] transition-transform duration-500 ease-expo group-hover:scale-110"
              >
                {icon?.svg}
              </svg>
              {/* dica com o nome */}
              <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-bone px-2 py-1 text-[11px] font-medium text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {s.name}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
