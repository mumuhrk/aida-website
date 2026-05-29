import { setRequestLocale, getTranslations } from 'next-intl/server';
import { StatusBadge } from '@/components/StatusBadge';
import { BurstLink } from '@/components/Burst';
import { SITE, LOCALES } from '@/config';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  const features = ['voice', 'queue', 'auto', 'free', 'commands'] as const;
  const steps = [1, 2, 3] as const;

  const heroDelay = (i: number) => ({ animationDelay: `${i * 90}ms` });

  return (
    <>
      {/* Hero */}
      <section className="relative bg-mesh">
        <div className="mx-auto max-w-5xl px-6 pt-24 pb-28 md:pt-36 md:pb-36">
          <div
            className="mx-auto h-px w-12 bg-brass/60 animate-fadeUp"
            style={heroDelay(0)}
            aria-hidden
          />
          <div
            className="mt-6 flex justify-center animate-fadeUp"
            style={heroDelay(1)}
          >
            <StatusBadge />
          </div>
          <h1
            className="mt-8 text-balance text-center font-display text-5xl leading-[1.05] tracking-tightish text-paper md:text-7xl animate-fadeUp"
            style={heroDelay(2)}
          >
            {t('hero.title')}
          </h1>
          <p
            className="mx-auto mt-7 max-w-2xl text-center text-base leading-relaxed text-paper-muted md:text-lg animate-fadeUp"
            style={heroDelay(3)}
          >
            {t('hero.subtitle')}
          </p>
          <div
            className="mt-12 flex flex-col justify-center gap-3 sm:flex-row animate-fadeUp"
            style={heroDelay(4)}
          >
            <BurstLink
              href={SITE.chromeStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-brass px-6 py-3 text-sm font-medium tracking-wide text-ink transition hover:-translate-y-px hover:bg-brass-soft"
            >
              {t('hero.ctaInstall')}
            </BurstLink>
            <BurstLink
              href={SITE.botInvite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-ink-line px-6 py-3 text-sm font-medium text-paper transition hover:-translate-y-px hover:border-brass"
            >
              {t('hero.ctaInvite')}
            </BurstLink>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section id="install" className="mx-auto max-w-5xl px-6 py-24">
        <div className="mb-16 flex items-baseline gap-4">
          <span className="block h-px w-10 bg-brass/50" aria-hidden />
          <h2 className="font-display text-3xl tracking-tightish text-paper md:text-4xl">
            {t('steps.title')}
          </h2>
        </div>
        <div className="grid gap-12 md:grid-cols-3 md:gap-10">
          {steps.map((n, i) => (
            <div key={n} className={i === 1 ? 'md:mt-12' : ''}>
              <div className="font-display text-6xl text-brass/40">
                {String(n).padStart(2, '0')}
              </div>
              <h3 className="mt-3 font-display text-xl tracking-tightish text-paper">
                {t(`steps.step${n}Title`)}
              </h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-paper-muted">
                {t(`steps.step${n}Desc`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="mx-auto max-w-5xl px-6 py-24 border-t border-ink-line/50"
      >
        <div className="mb-16 flex items-baseline gap-4">
          <span className="block h-px w-10 bg-brass/50" aria-hidden />
          <h2 className="font-display text-3xl tracking-tightish text-paper md:text-4xl">
            {t('features.title')}
          </h2>
        </div>

        <div className="grid gap-px overflow-hidden rounded-xl border border-ink-line/70 bg-ink-line/70 lg:grid-cols-6">
          {features.map((f) => {
            const span =
              f === 'commands' ? 'lg:col-span-3' : 'lg:col-span-3';
            const isCommands = f === 'commands';
            return (
              <div
                key={f}
                className={`bg-ink-raised p-7 transition hover:bg-ink-raised/80 ${span}`}
              >
                <h3 className="font-display text-lg tracking-tightish text-paper">
                  {t(`features.${f}Title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-paper-muted">
                  {t(`features.${f}Desc`)}
                </p>
                {isCommands && (
                  <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs text-brass/90">
                    <span className="rounded border border-brass/30 px-2 py-0.5">
                      /p
                    </span>
                    <span className="rounded border border-brass/30 px-2 py-0.5">
                      /skip
                    </span>
                    <span className="rounded border border-brass/30 px-2 py-0.5">
                      /queue
                    </span>
                    <span className="rounded border border-brass/30 px-2 py-0.5">
                      /stop
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Community */}
      <section
        id="community"
        className="mx-auto max-w-3xl border-t border-ink-line/50 px-6 py-24 text-center"
      >
        <span className="mx-auto mb-8 block h-px w-12 bg-brass/60" aria-hidden />
        <h2 className="font-display text-3xl tracking-tightish text-paper md:text-4xl">
          {t('community.title')}
        </h2>
        <p className="mt-4 text-paper-muted">{t('community.desc')}</p>
        <div className="mt-10 flex justify-center">
          <BurstLink
            href={SITE.discordInvite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-brass px-6 py-3 text-sm font-medium tracking-wide text-ink transition hover:-translate-y-px hover:bg-brass-soft"
          >
            {t('community.join')}
          </BurstLink>
        </div>
      </section>
    </>
  );
}
