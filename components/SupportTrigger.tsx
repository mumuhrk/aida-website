'use client';

import { useRef, type MouseEvent } from 'react';
import { HeartIcon } from './icons/Heart';
import { burst } from '@/lib/burst';

const HOVER_DELAY_MS = 250;

function fire() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('aida:openIntro'));
}

export function SupportTrigger({ label }: { label: string }) {
  const timer = useRef<number | null>(null);

  const cancel = () => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  };

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    burst(e);
    fire();
  };

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onMouseEnter={() => {
        cancel();
        timer.current = window.setTimeout(fire, HOVER_DELAY_MS);
      }}
      onMouseLeave={cancel}
      onFocus={fire}
      onClick={handleClick}
      className="group relative inline-flex items-center justify-center rounded-md p-1.5 text-paper-muted transition hover:text-brass focus:outline-none focus-visible:text-brass"
    >
      <HeartIcon className="h-4 w-4 transition group-hover:scale-110" />
      <span
        className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-brass opacity-80 animate-breathe"
        aria-hidden
      />
    </button>
  );
}
