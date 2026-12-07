'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';



/**
 * Quadro com LEDs: um bonequinho de capacete chega, liga o plugue na tomada,
 * os LEDs acendem em sequência rápida e a foto aparece. Clique para repetir.
 */
export default function PowerFrame({ src, alt, replayLabel }: { src: string; alt: string; replayLabel: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0); // 0 = ainda não visível

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun((r) => (r === 0 ? 1 : r));
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative pb-24">
      <button
        type="button"
        key={run}
        onClick={() => setRun((r) => r + 1)}
        aria-label={replayLabel}
        title={replayLabel}
        className={`pf relative block w-full cursor-pointer text-left ${run > 0 ? 'pf-on' : ''}`}
      >
        {/* quadro */}
        <div className="relative z-10 rounded-[1.4rem] border border-tint/10 bg-ink-2 p-5 shadow-2xl">
          {/* fita de LED: acende correndo pela borda, depois um brilho fica circulando */}
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="none">
            <rect className="pf-strip-base" x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="22" pathLength={100} />
            <rect className="pf-strip" x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="22" pathLength={100} />
            <rect className="pf-comet" x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="22" pathLength={100} />
          </svg>
          {/* foto */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-black">
            <Image src={src} alt={alt} fill priority sizes="(min-width: 768px) 420px, 90vw" className="pf-photo object-cover" />
          </div>
        </div>

        {/* eletricista + tomada */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 100"
          className="pointer-events-none absolute -bottom-[96px] left-[-10px] w-[250px] overflow-visible"
        >
          <defs>
            <linearGradient id="pf-plate" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f4f6fa" />
              <stop offset="1" stopColor="#c9d1df" />
            </linearGradient>
            <linearGradient id="pf-metal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f2f4f8" />
              <stop offset="1" stopColor="#8d97ab" />
            </linearGradient>
            <radialGradient id="pf-glow">
              <stop offset="0" stopColor="#ffd9a8" stopOpacity=".9" />
              <stop offset="1" stopColor="#ff8a3d" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* sombra no chão */}
          <ellipse cx="150" cy="97" rx="62" ry="3" fill="#000" opacity=".35" />

          {/* fio do quadro até o plugue */}
          <path className="pf-cable" d="M34 0 C 34 52, 80 72, 141 66" fill="none" stroke="#1c2436" strokeWidth="4.5" strokeLinecap="round" pathLength={1} />
          <path className="pf-cable" d="M34 0 C 34 52, 80 72, 141 66" fill="none" stroke="#3b4762" strokeWidth="1.4" strokeLinecap="round" pathLength={1} transform="translate(0 -1)" />

          {/* tomada */}
          <g>
            <rect x="168" y="44" width="36" height="44" rx="8" fill="#000" opacity=".25" transform="translate(2 3)" />
            <rect x="168" y="44" width="36" height="44" rx="8" fill="url(#pf-plate)" />
            <circle cx="186" cy="66" r="12" fill="#dfe4ee" stroke="#b7c0d1" strokeWidth="1" />
            <circle cx="182" cy="66" r="2" fill="#3d4558" />
            <circle cx="190" cy="66" r="2" fill="#3d4558" />
            <circle className="pf-socket-led" cx="186" cy="50" r="1.8" />
          </g>

          {/* faísca */}
          <g className="pf-spark" style={{ transformOrigin: '174px 66px' }}>
            <circle cx="174" cy="66" r="16" fill="url(#pf-glow)" />
            <path d="M172 50 l5 9 -7 2 9 13" fill="none" stroke="#fff3c4" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
            <path d="M165 58 l-6 -4 M166 74 l-6 4 M180 56 l5 -5" stroke="#ffd166" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          {/* eletricista */}
          <g className="pf-guy">
            <g className="pf-bob">
              {/* pernas */}
              <g className="pf-leg-b" style={{ transformOrigin: '120px 74px' }}>
                <rect x="116" y="72" width="8" height="21" rx="4" fill="#24314f" />
                <path d="M115 90 h11 a3 3 0 0 1 3 3 v2 h-14 z" fill="#14161d" />
              </g>
              <g className="pf-leg-a" style={{ transformOrigin: '120px 74px' }}>
                <rect x="116" y="72" width="8" height="21" rx="4" fill="#2e3d61" />
                <path d="M115 90 h11 a3 3 0 0 1 3 3 v2 h-14 z" fill="#1b1e27" />
              </g>
              {/* tronco: colete laranja com faixa refletiva */}
              <rect x="110" y="49" width="20" height="27" rx="8" fill="#2e3d61" />
              <path d="M111 52 a7 7 0 0 1 7 -4 h4 a7 7 0 0 1 7 4 v20 h-18 z" fill="#ff8a3d" />
              <rect x="111" y="62" width="18" height="3" fill="#ffe7cf" />
              <rect x="111" y="69" width="18" height="2" fill="#ffe7cf" opacity=".7" />
              {/* plugue na mão */}
              <g className="pf-plug">
                <rect x="141" y="60" width="16" height="12" rx="3" fill="#eef1f6" />
                <rect x="141" y="60" width="5" height="12" rx="2" fill="#cfd6e3" />
                <rect x="157" y="62.5" width="7" height="2.4" rx="1.2" fill="url(#pf-metal)" />
                <rect x="157" y="67" width="7" height="2.4" rx="1.2" fill="url(#pf-metal)" />
              </g>
              {/* braço */}
              <path d="M124 55 L139 65" stroke="#ff8a3d" strokeWidth="6.5" strokeLinecap="round" />
              <circle cx="141" cy="66" r="3.6" fill="#f0c29b" />
              {/* cabeça + capacete */}
              <rect x="117" y="44" width="6" height="6" rx="2" fill="#e3b088" />
              <circle cx="121" cy="38" r="8" fill="#f0c29b" />
              <circle cx="125.5" cy="37" r="1.1" fill="#1b1e27" />
              <path d="M112 36 a9 9 0 0 1 18 0 z" fill="#ffc83d" />
              <rect x="110" y="34.5" width="23" height="3" rx="1.5" fill="#f2b21c" />
              <rect x="119.5" y="27.5" width="3" height="7" rx="1.5" fill="#f2b21c" />
            </g>
          </g>
        </svg>
      </button>
    </div>
  );
}
