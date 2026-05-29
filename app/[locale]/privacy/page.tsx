import { setRequestLocale, getTranslations } from 'next-intl/server';
import { LegalSection } from '@/components/LegalSection';
import { SITE, LOCALES } from '@/config';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('privacy');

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

      <LegalSection title={t('collectTitle')}>
        <p>{t('collectIntro')}</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>{t('collectDiscordId')}</li>
          <li>{t('collectYouTube')}</li>
        </ul>
      </LegalSection>

      <LegalSection title={t('noCollectTitle')}>
        <p>{t('noCollectList')}</p>
      </LegalSection>

      <LegalSection title={t('localTitle')}>
        <p>{t('localIntro')}</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>{t('localSync')}</li>
          <li>{t('localLocal')}</li>
        </ul>
      </LegalSection>

      <LegalSection title={t('tokenTitle')}>
        <p>{t('tokenDesc')}</p>
      </LegalSection>

      <LegalSection title={t('notifyTitle')}>
        <p>{t('notifyDesc')}</p>
      </LegalSection>

      <LegalSection title={t('serverTitle')}>
        <p>{t('serverDesc')}</p>
      </LegalSection>

      <LegalSection title={t('thirdPartyTitle')}>
        <p>{t('thirdPartyIntro')}</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>{t('thirdPartyDiscord')}</li>
          <li>{t('thirdPartyYouTube')}</li>
          <li>{t('thirdPartyCloudflare')}</li>
        </ul>
      </LegalSection>

      <LegalSection title={t('trackingTitle')}>
        <p>{t('trackingDesc')}</p>
      </LegalSection>

      <LegalSection title={t('rightsTitle')}>
        <p>{t('rightsDesc')}</p>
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
