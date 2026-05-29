'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { LOCALES, type Locale } from '@/config';
import { GlobeIcon } from './icons/Globe';

export function LanguageToggle() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const t = useTranslations('lang');

  const otherLocale: Locale = locale === 'th' ? 'en' : 'th';
  const segments = pathname.split('/').filter(Boolean);
  if ((LOCALES as readonly string[]).includes(segments[0] ?? '')) {
    segments[0] = otherLocale;
  } else {
    segments.unshift(otherLocale);
  }
  const targetPath = '/' + segments.join('/');

  return (
    <Link
      href={targetPath}
      aria-label={t('switchTo')}
      className="group inline-flex items-center gap-2 rounded-md border border-ink-line px-3 py-1.5 text-xs font-medium uppercase tracking-wideish text-paper-muted transition hover:border-brass hover:text-paper"
    >
      <GlobeIcon className="h-4 w-4 text-brass transition group-hover:text-brass-soft" />
      <span className={locale === 'th' ? 'text-paper' : ''}>TH</span>
      <span className="text-brass/70" aria-hidden>
        →
      </span>
      <span className={locale === 'en' ? 'text-paper' : ''}>EN</span>
    </Link>
  );
}
