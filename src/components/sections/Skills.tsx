import { getTranslations } from 'next-intl/server';
import { skills } from '@/content/site';
import Reveal from '@/components/ui/Reveal';

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons';

/** Logo de cada ferramenta (devicon). invert = logo preta que precisa clarear no fundo escuro. */
const LOGOS: Record<string, { src: string; invert?: boolean }> = {
  TypeScript: { src: `${DEVICON}/typescript/typescript-original.svg` },
  JavaScript: { src: `${DEVICON}/javascript/javascript-original.svg` },
  React: { src: `${DEVICON}/react/react-original.svg` },
  'Next.js': { src: `${DEVICON}/nextjs/nextjs-original.svg`, invert: true },
  'Three.js': { src: `${DEVICON}/threejs/threejs-original.svg`, invert: true },
  Tailwind: { src: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
  'Node.js': { src: `${DEVICON}/nodejs/nodejs-original.svg` },
  Git: { src: `${DEVICON}/git/git-original.svg` },
  Figma: { src: `${DEVICON}/figma/figma-original.svg` },
  HTML: { src: `${DEVICON}/html5/html5-original.svg` },
  CSS: { src: `${DEVICON}/css3/css3-original.svg` },
  'C#': { src: `${DEVICON}/csharp/csharp-original.svg` },
  Java: { src: `${DEVICON}/java/java-original.svg` },
  PostgreSQL: { src: `${DEVICON}/postgresql/postgresql-original.svg` },
  Python: { src: `${DEVICON}/python/python-original.svg` },
};

function Chip({ name, hidden }: { name: string; hidden?: boolean }) {
  const logo = LOGOS[name];
  return (
    <li
      aria-hidden={hidden || undefined}
      className="group flex shrink-0 items-center gap-3 rounded-2xl border border-line bg-gradient-to-b from-tint/[0.06] to-tint/[0.02] px-5 py-3.5 transition-all duration-500 ease-expo hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_12px_30px_-12px_rgb(255_138_61/0.5)]"
    >
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logo.src}
          alt=""
          width={26}
          height={26}
          loading="lazy"
          className={`h-[26px] w-[26px] transition-transform duration-500 ease-expo group-hover:scale-125 group-hover:-rotate-12 ${logo.invert ? 'invert' : ''}`}
        />
      ) : (
        <span className="grid h-[26px] w-[26px] place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2 font-display text-[11px] font-bold text-[#0a1120]">
          {name.slice(0, 2)}
        </span>
      )}
      <span className="font-display text-base font-semibold text-bone/90">{name}</span>
    </li>
  );
}

/** Duas faixas de ferramentas rolando em sentidos opostos (pausam no hover). */
export default async function Skills() {
  const t = await getTranslations('skills');
  const half = Math.ceil(skills.length / 2);
  const rows = [skills.slice(0, half), skills.slice(half)];

  return (
    <section id="ferramentas" aria-label={t('label')} className="py-14">
      <Reveal>
        <p className="mb-8 text-center font-display text-sm font-semibold uppercase tracking-[0.3em] text-mute">
          <span className="text-accent">{'//'}</span> {t('label')}
        </p>
        <div className="space-y-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          {rows.map((row, r) => {
            // repete até encher bem a largura e duplica para o loop ficar contínuo
            const filled = Array.from({ length: Math.max(2, Math.ceil(8 / row.length)) }, () => row).flat();
            return (
              <div key={r} className="group/row overflow-hidden py-2">
                <ul
                  className="flex w-max gap-4 group-hover/row:[animation-play-state:paused]"
                  style={{ animation: `marquee ${30 + r * 6}s linear infinite${r ? ' reverse' : ''}` }}
                >
                  {[...filled, ...filled].map((s, i) => (
                    <Chip key={i} name={s} hidden={i >= row.length} />
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
