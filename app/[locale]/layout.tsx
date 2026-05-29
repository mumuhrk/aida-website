import '../globals.css';
import { NextIntlClientProvider } from 'next-intl';
import { setRequestLocale, getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Fraunces, IBM_Plex_Sans, IBM_Plex_Sans_Thai } from 'next/font/google';
import { LOCALES } from '@/config';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { IntroPopup } from '@/components/IntroPopup';
import type { Metadata } from 'next';

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  axes: ['opsz', 'SOFT'],
});

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
  variable: '--font-sans-latin',
});

const plexThai = IBM_Plex_Sans_Thai({
  subsets: ['thai'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
  variable: '--font-sans-thai',
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!(LOCALES as readonly string[]).includes(locale)) return {};
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!(LOCALES as readonly string[]).includes(locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();

  const fontVars = `${fraunces.variable} ${plexSans.variable} ${plexThai.variable}`;
  const sansStack = locale === 'th' ? 'var(--font-sans-thai)' : 'var(--font-sans-latin)';

  return (
    <html lang={locale} className={fontVars}>
      <body style={{ ['--font-sans' as string]: sansStack }}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header locale={locale} />
          <main>{children}</main>
          <Footer locale={locale} />
          <IntroPopup />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
