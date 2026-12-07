export type Locale = 'pt' | 'en';
export type L<T = string> = Record<Locale, T>;

/** Pega a versão do idioma atual de um valor bilíngue. */
export function tr<T>(value: L<T>, locale: string): T {
  return value[locale === 'en' ? 'en' : 'pt'];
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Interpolação independente de FPS. */
export const damp = (a: number, b: number, lambda: number, dt: number) =>
  lerp(a, b, 1 - Math.exp(-lambda * dt));

/** Gerador pseudo-aleatório determinístico (mesmo resultado no servidor e no cliente). */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashString(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

/** Divide em caracteres preservando emojis/acentos compostos. */
export const chars = (s: string) => Array.from(s);
