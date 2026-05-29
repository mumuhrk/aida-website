import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { SITE } from '@/config';

export function Footer({ locale }: { locale: string }) {
  const t = useTranslations('footer');

  return (
    <footer className="mt-32 border-t border-ink-line/50">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex justify-center">
          <span className="block h-px w-20 bg-brass/40" aria-hidden />
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div>
            <p className="font-display text-lg tracking-tightish text-paper">
              {SITE.name}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-paper-muted">
              {t('tagline')}
            </p>
          </div>
          <div className="md:text-right">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper-muted md:justify-end">
              <li>
                <Link
                  href={`/${locale}/privacy`}
                  className="transition hover:text-paper"
                >
                  {t('privacy')}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/terms`}
                  className="transition hover:text-paper"
                >
                  {t('terms')}
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition hover:text-paper"
                >
                  {t('contact')}
                </a>
              </li>
            </ul>
            <p className="mt-6 text-xs text-paper-muted/80">
              © {new Date().getFullYear()} · {t('rights')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
