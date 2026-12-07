import { getLocale } from 'next-intl/server';
import ReplayButton from '@/components/ui/ReplayButton';

const TEXT = {
  pt: { replay: 'Ligar de novo', frame: 'Órbita elétrica — computador com raios em órbita' },
  en: { replay: 'Power on again', frame: 'Electric orbit — computer with orbiting lightning bolts' },
};

/**
 * Modelo 3D (public/orbita-eletrica.html) com luz de fundo e botão de repetir.
 * A animação de chegada/ligar roda dentro do próprio HTML quando ele aparece na tela.
 */
export default async function PcModel({ className }: { className?: string }) {
  const locale = await getLocale();
  const t = locale === 'en' ? TEXT.en : TEXT.pt;

  return (
    <div className={className}>
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[-8%] -z-10"
          style={{
            background:
              'radial-gradient(45% 45% at 50% 52%, rgb(255 160 60 / 0.25), transparent 70%), radial-gradient(35% 40% at 22% 30%, rgb(59 130 246 / 0.2), transparent 70%)',
            animation: 'glow 5s ease-in-out infinite',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[6%] left-1/2 -z-10 h-12 w-[60%] -translate-x-1/2 rounded-[100%] bg-accent/20 blur-2xl"
        />
        <iframe
          id="pc-3d"
          src={`/orbita-eletrica.html?embed=1&v=5&lang=${locale}`}
          title={t.frame}
          loading="lazy"
          className="mx-auto block aspect-[8/5] w-full border-0"
          // 'light' = mesmo esquema do HTML interno; se for diferente o navegador pinta o fundo de branco
          style={{ colorScheme: 'light', background: 'transparent' }}
        />
      </div>
      <div className="mt-2 flex items-center justify-center gap-3">
        <ReplayButton label={t.replay} />
      </div>
    </div>
  );
}
