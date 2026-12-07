'use client';

import { useState } from 'react';

export default function CopyEmail({ email, copy, copied }: { email: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {}
      }}
      className="rounded-lg border border-line px-3 py-1.5 text-xs text-mute transition-colors hover:bg-tint/5 hover:text-bone"
      aria-live="polite"
    >
      {done ? copied : copy}
    </button>
  );
}
