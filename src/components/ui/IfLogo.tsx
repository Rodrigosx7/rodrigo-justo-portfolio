/**
 * Marca dos Institutos Federais desenhada em SVG:
 * coluna da esquerda = "i" (bolinha vermelha + 3 quadrados), colunas da direita = "F".
 */
export default function IfLogo({ className }: { className?: string }) {
  const s = 10; // lado do quadrado
  const g = 2.4; // espaço entre quadrados
  const at = (c: number, r: number) => ({ x: c * (s + g), y: r * (s + g) });
  const squares: [number, number][] = [
    [1, 0], [2, 0],
    [0, 1], [1, 1],
    [0, 2], [1, 2], [2, 2],
    [0, 3], [1, 3],
  ];
  const w = 3 * s + 2 * g;
  const h = 4 * s + 3 * g;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} aria-hidden="true">
      <circle cx={s / 2} cy={s / 2} r={s / 2} fill="#c8191e" />
      {squares.map(([c, r]) => {
        const p = at(c, r);
        return <rect key={`${c}-${r}`} x={p.x} y={p.y} width={s} height={s} rx={1.2} fill="#2f9e41" />;
      })}
    </svg>
  );
}
