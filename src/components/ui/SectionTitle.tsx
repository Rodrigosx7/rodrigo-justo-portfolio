import Reveal from './Reveal';

export default function SectionTitle({ label, title, accent }: { label: string; title: string; accent?: string }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{label}</p>
      <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
        {title} {accent && <span className="text-gradient">{accent}</span>}
      </h2>
    </Reveal>
  );
}
