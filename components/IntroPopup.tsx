'use client';

import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { useTranslations } from 'next-intl';
import { SITE } from '@/config';
import { CloseIcon } from './icons/Close';
import { burst } from '@/lib/burst';

const STORAGE_KEY = 'aida_intro_seen';

export function IntroPopup() {
  const t = useTranslations('intro');
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const cardRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const lastDismissAt = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.localStorage.getItem(STORAGE_KEY)) {
      const id = window.setTimeout(() => setOpen(true), 600);
      return () => window.clearTimeout(id);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onOpen = () => {
      if (Date.now() - lastDismissAt.current < 1500) return;
      setOpen(true);
    };
    window.addEventListener('aida:openIntro', onOpen);
    return () => window.removeEventListener('aida:openIntro', onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;

    previousFocus.current = (document.activeElement as HTMLElement) ?? null;
    closeBtnRef.current?.focus();
    document.body.style.overflow = 'hidden';

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        dismiss();
      } else if (e.key === 'Tab' && cardRef.current) {
        const focusables = cardRef.current.querySelectorAll<HTMLElement>(
          'a, button, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previousFocus.current?.focus();
    };
  }, [open]);

  function dismiss() {
    lastDismissAt.current = Date.now();
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, '1');
    }
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-title"
      className="fixed inset-0 z-50 flex items-center justify-center px-4 animate-fadeIn"
    >
      <button
        type="button"
        aria-label={t('close')}
        onClick={dismiss}
        className="absolute inset-0 bg-ink/75 backdrop-blur-sm cursor-default"
      />
      <div
        ref={cardRef}
        className="relative w-full max-w-2xl rounded-2xl border border-ink-line bg-ink-raised p-9 shadow-popup animate-scaleIn"
      >
        <button
          ref={closeBtnRef}
          type="button"
          aria-label={t('close')}
          onClick={(e: MouseEvent<HTMLButtonElement>) => {
            burst(e);
            dismiss();
          }}
          className="absolute right-4 top-4 rounded-md p-1.5 text-paper-muted transition hover:bg-ink-line hover:text-paper"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        <h2
          id="intro-title"
          className="font-display text-2xl tracking-tightish text-paper"
        >
          {t('title')}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-paper-muted">
          {t('body')}
        </p>

        <div className="my-6 h-px w-full bg-ink-line" />

        <p className="font-display text-sm uppercase tracking-wideish text-brass">
          {t('supportTitle')}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-paper-muted">
          {t('supportDesc')}
        </p>

        <div className="mt-5 flex items-center gap-3">
          <label htmlFor="aida-amount" className="shrink-0 text-xs uppercase tracking-wideish text-paper-muted">
            {t('amountLabel')}
          </label>
          <input
            id="aida-amount"
            type="number"
            inputMode="numeric"
            min="0"
            max="50000"
            value={amount}
            onChange={(e) => {
              const v = e.target.value.replace(/[^0-9]/g, '');
              setAmount(v);
            }}
            placeholder={t('amountPlaceholder')}
            className="w-full rounded-md border border-ink-line bg-ink px-3 py-2 text-sm text-paper transition placeholder:text-paper-muted/50 focus:border-brass focus:outline-none"
          />
        </div>

        <div className="mt-4 grid grid-cols-[auto_1fr] gap-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://promptpay.io/${SITE.promptpayId}${amount ? `/${amount}` : ''}.png`}
            alt={t('qrAlt')}
            className="aspect-square w-48 rounded-lg object-contain sm:w-60"
            loading="lazy"
          />
          <div className="flex flex-col justify-center gap-3">
            <a
              href={SITE.kofi}
              target="_blank"
              rel="noopener noreferrer"
              onClick={burst}
              className="inline-flex items-center justify-center rounded-md border border-brass/60 px-5 py-2.5 text-sm font-medium text-brass transition hover:bg-brass hover:text-ink"
            >
              {t('kofiCta')}
            </a>
            <p className="text-xs text-paper-muted">{t('kofiCaption')}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={(e: MouseEvent<HTMLButtonElement>) => {
            burst(e);
            dismiss();
          }}
          className="mt-7 w-full rounded-md bg-brass px-4 py-2.5 text-sm font-medium text-ink transition hover:bg-brass-soft"
        >
          {t('dismiss')}
        </button>
      </div>
    </div>
  );
}
