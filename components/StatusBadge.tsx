'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { SITE } from '@/config';

type Status = 'checking' | 'online' | 'offline';

export function StatusBadge() {
  const t = useTranslations('status');
  const [status, setStatus] = useState<Status>('checking');
  const [guilds, setGuilds] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function check() {
      try {
        const res = await fetch(`${SITE.apiBase}/api/health`, {
          signal: AbortSignal.timeout(5000),
          cache: 'no-store',
        });
        if (cancelled) return;
        if (!res.ok) {
          setStatus('offline');
          return;
        }
        const data = await res.json();
        setStatus('online');
        if (typeof data.guilds === 'number') setGuilds(data.guilds);
      } catch {
        if (!cancelled) setStatus('offline');
      }
    }

    check();
    const id = setInterval(check, 60_000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  const dotColor =
    status === 'online'
      ? 'bg-[#7BA05B]'
      : status === 'offline'
        ? 'bg-[#B85450]'
        : 'bg-paper-muted';

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-ink-line bg-ink-raised/60 px-3 py-1 text-xs uppercase tracking-wideish text-paper-muted shadow-hairline">
      <span
        className={`h-1.5 w-1.5 rounded-full ${dotColor} ${status === 'checking' ? 'animate-breathe' : ''}`}
        aria-hidden
      />
      <span className="text-paper">{t(status)}</span>
      {status === 'online' && guilds !== null && (
        <span>· {t('guilds', { count: guilds })}</span>
      )}
    </div>
  );
}
