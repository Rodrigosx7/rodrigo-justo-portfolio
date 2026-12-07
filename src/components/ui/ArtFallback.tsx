import { cn } from '@/lib/utils';

/** Arte em CSS usada quando não há WebGL/imagem (mobile, reduced motion, transições). */
export default function ArtFallback({
  colors,
  label,
  className,
}: {
  colors: readonly [string, string];
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn('absolute inset-0 overflow-hidden bg-ink-2', className)}
      style={{
        backgroundImage: [
          `radial-gradient(110% 90% at 18% 22%, ${colors[0]}66 0%, transparent 55%)`,
          `radial-gradient(90% 90% at 85% 85%, ${colors[1]}77 0%, transparent 60%)`,
          'linear-gradient(135deg, #13213a 0%, #0a1120 100%)',
        ].join(', '),
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #eef2f8 1px, transparent 1px), linear-gradient(to bottom, #eef2f8 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      {label && (
        <span className="absolute bottom-3 right-4 font-mono text-[11px] uppercase tracking-[0.2em] text-bone/50">
          {label}
        </span>
      )}
    </div>
  );
}
