import { setRequestLocale, getTranslations } from 'next-intl/server';
import { LegalSection } from '@/components/LegalSection';
import { SITE, LOCALES } from '@/config';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('terms');

  return (
    <article className="mx-auto max-w-2xl px-6 py-20">
      <span className="block h-px w-10 bg-brass/60" aria-hidden />
      <h1 className="mt-6 font-display text-4xl tracking-tightish text-paper md:text-5xl">
        {t('title')}
      </h1>
      <p className="mt-3 text-xs uppercase tracking-wideish text-paper-muted">
        {t('lastUpdated')}
      </p>
      <p className="mt-8 border-l border-brass/50 pl-6 text-paper-muted leading-[1.75]">
        {t('intro')}
      </p>

      <LegalSection title={t('serviceTitle')}>
        <p>{t('serviceDesc')}</p>
      </LegalSection>

      <LegalSection title={t('userTitle')}>
        <p>{t('userIntro')}</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>{t('userYouTube')}</li>
          <li>{t('userDiscord')}</li>
          <li>{t('userAbuse')}</li>
          <li>{t('userCopyright')}</li>
        </ul>
      </LegalSection>

      <LegalSection title={t('disclaimerTitle')}>
        <ul className="list-disc space-y-2 pl-6">
          <li>{t('disclaimerService')}</li>
          <li>{t('disclaimerUptime')}</li>
          <li>{t('disclaimerDamage')}</li>
          <li>{t('disclaimerStop')}</li>
        </ul>
      </LegalSection>

      <LegalSection title={t('modificationsTitle')}>
        <p>{t('modificationsDesc')}</p>
      </LegalSection>

      <LegalSection title={t('lawTitle')}>
        <p>{t('lawDesc')}</p>
      </LegalSection>

      <LegalSection title={t('contactTitle')}>
        <p>
          {t('contactDesc')}{' '}
          <a
            href={`mailto:${SITE.email}`}
            className="text-brass underline-offset-4 hover:underline"
          >
            {SITE.email}
          </a>
        </p>
      </LegalSection>
    </article>
  );
}
