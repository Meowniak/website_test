import { SITE_PROFILE } from '../data/siteContent';

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="mx-auto max-w-[920px] px-6 pt-10 pb-10 sm:px-10 sm:pt-14 sm:pb-12"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-3">
          <p className="pt-1.5 text-[14px] text-[var(--text-muted)]">
            {SITE_PROFILE.location}
          </p>
        </div>

        <div className="md:col-span-9">
          <p className="max-w-[60ch] text-[clamp(1.22rem,2vw,1.5rem)] font-normal leading-[1.6] tracking-[-0.008em] text-[var(--text-primary)]">
            {SITE_PROFILE.openingParagraph}
          </p>
        </div>
      </div>
    </section>
  );
}
