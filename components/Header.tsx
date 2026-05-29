import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { LanguageToggle } from './LanguageToggle';
import { SupportTrigger } from './SupportTrigger';
import { SITE } from '@/config';

export function Header({ locale }: { locale: string }) {
  const t = useTranslations('nav');

  return (
    <header className="sticky top-0 z-40 border-b border-ink-line/60 bg-ink/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href={`/${locale}`}
          className="font-display text-lg tracking-tightish text-paper transition hover:text-brass"
        >
          {SITE.name}
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-paper-muted md:flex">
          <a
            href="#install"
            className="border-b border-transparent pb-0.5 transition hover:border-brass hover:text-paper"
          >
            {t('install')}
          </a>
          <a
            href="#features"
            className="border-b border-transparent pb-0.5 transition hover:border-brass hover:text-paper"
          >
            {t('features')}
          </a>
          <a
            href="#community"
            className="border-b border-transparent pb-0.5 transition hover:border-brass hover:text-paper"
          >
            {t('community')}
          </a>
        </nav>
        <div className="flex items-center gap-1.5">
          <SupportTrigger label={t('support')} />
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
