'use client';

import { useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Card com brilho que segue o cursor e leve inclinação 3D.
 * Os efeitos ficam no CSS (.card em globals.css); aqui só atualizamos as variáveis.
 */
export default function Card({
  children,
  className,
  tilt = 6,
}: {
  children: ReactNode;
  className?: string;
  /** Inclinação máxima em graus (0 desliga). */
  tilt?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    if (tilt && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-tilting');
      el.style.setProperty('--rx', `${(0.5 - y) * tilt}deg`);
      el.style.setProperty('--ry', `${(x - 0.5) * tilt}deg`);
    }
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove('is-tilting');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={cn('card', className)}>
      {children}
    </div>
  );
}
