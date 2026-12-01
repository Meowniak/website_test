import { useEffect, useState } from 'react';
import { HERO_GREETINGS, SITE_PROFILE } from '../data/siteContent';

const GREETING_INTERVAL_MS = 2800;

export function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;

    const timer = window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % HERO_GREETINGS.length);
    }, GREETING_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [index]);

  const current = HERO_GREETINGS[index];

  const handleNextGreeting = () => {
    setIndex((prev) => (prev + 1) % HERO_GREETINGS.length);
  };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="mx-auto max-w-[880px] px-6 pt-8 pb-9 sm:px-10 sm:pt-12 sm:pb-11"
    >
      <h1 className="font-normal tracking-[-0.02em] text-[var(--text-primary)]">
        <button
          type="button"
          onClick={handleNextGreeting}
          aria-label={current.text}
          className="greeting-script block min-h-[1.3em] cursor-pointer text-left text-[clamp(2.2rem,3.6vw,3rem)] italic leading-[1.24] text-[var(--accent)] transition-[opacity,transform] duration-150 hover:opacity-80 active:scale-[0.985]"
        >
          <span key={current.text} lang={current.lang} className="greeting-enter">
            {current.text},
          </span>
        </button>
        <span className="mt-1 block text-[clamp(2.05rem,3.3vw,2.75rem)] font-medium leading-[1.16] text-[var(--text-primary)]">
          I am {SITE_PROFILE.name}.
        </span>
      </h1>

      <p className="mt-5 max-w-[58ch] text-[clamp(1.125rem,1.45vw,1.26rem)] font-normal leading-[1.7] text-[var(--text-secondary)]">
        {SITE_PROFILE.openingParagraph}
      </p>
    </section>
  );
}
