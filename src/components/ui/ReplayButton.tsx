'use client';

import { useState } from 'react';

/** Botão redondo de reload: pede ao modelo 3D (iframe #pc-3d) para repetir a animação. */
export default function ReplayButton({ label }: { label: string }) {
  const [turns, setTurns] = useState(0);
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => {
        setTurns((t) => t + 1);
        const frame = document.getElementById('pc-3d') as HTMLIFrameElement | null;
        frame?.contentWindow?.postMessage('replay-intro', window.location.origin);
      }}
      className="group relative grid h-9 w-9 place-items-center rounded-full border border-line bg-tint/[0.04] text-bone backdrop-blur transition-all duration-300 hover:scale-105 hover:border-accent/60 hover:bg-accent hover:text-[#0a1120] hover:shadow-[0_0_30px_-4px_rgb(255_138_61/0.8)] active:scale-95"
    >
      <span aria-hidden="true" className="absolute inset-0 rounded-full border border-accent/40 opacity-0 transition-opacity group-hover:opacity-100" />
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-700 ease-expo"
        style={{ transform: `rotate(${turns * 360}deg)` }}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 12a8 8 0 1 1-2.34-5.66" />
        <path d="M20 4v4.5h-4.5" />
      </svg>
    </button>
  );
}
