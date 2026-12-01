import { PERSONAL_INTERESTS, SITE_PROFILE, type PersonalInterest } from '../data/siteContent';

function InterestGlyph({ id }: { id: PersonalInterest['id'] }) {
  switch (id) {
    case 'mythology':
      return (
        <svg
          viewBox="0 0 36 28"
          width="36"
          height="28"
          fill="none"
          aria-hidden="true"
          className="text-[var(--accent)]"
        >
          <path
            d="M11 23 H25"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M12.5 23 C8.5 19.5 8.5 10.5 12 6.5 C13.5 5 14.8 6 14 8"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M23.5 23 C27.5 19.5 27.5 10.5 24 6.5 C22.5 5 21.2 6 22 8"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M11.5 9.5 H24.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M15.2 9.5 V23 M18 9.5 V23 M20.8 9.5 V23"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.55"
          />
        </svg>
      );
    case 'linguistics':
      return (
        <svg
          viewBox="0 0 36 28"
          width="36"
          height="28"
          fill="none"
          aria-hidden="true"
          className="text-[var(--accent)]"
        >
          <path
            d="M23.5 4.5 L29 10 L17.5 19.8 L11.5 21.8 L13.5 15.8 Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 21.8 L19.2 14.1"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M6.5 24.5 C12.5 22 18.5 26 28.5 23.8"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>
      );
    case 'philosophy':
      return (
        <svg
          viewBox="0 0 36 28"
          width="36"
          height="28"
          fill="none"
          aria-hidden="true"
          className="text-[var(--accent)]"
        >
          <path
            d="M11.5 5 H24.5 M11.5 23 H24.5"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M13 5 C13 10.5 16.8 12.8 18 14 C19.2 12.8 23 10.5 23 5"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M13 23 C13 17.5 16.8 15.2 18 14 C19.2 15.2 23 17.5 23 23"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M15.2 21.5 L18 19 L20.8 21.5"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.55"
          />
        </svg>
      );
    case 'astronomy':
      return (
        <svg
          viewBox="0 0 36 28"
          width="36"
          height="28"
          fill="none"
          aria-hidden="true"
          className="text-[var(--accent)]"
        >
          <circle
            cx="16.5"
            cy="15.5"
            r="5.6"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <path
            d="M6.2 19.6 C4.8 17.4 9.2 14.2 16 12.3 C22.8 10.4 28.4 10.8 29.4 13 C30.4 15.2 25.8 18.4 19 20.3 C12.6 22 7.5 21.7 6.2 19.6 Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M28 5 V8.6 M26.2 6.8 H29.8"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      );
    case 'literature':
      return (
        <svg
          viewBox="0 0 36 28"
          width="36"
          height="28"
          fill="none"
          aria-hidden="true"
          className="text-[var(--accent)]"
        >
          <path
            d="M5.5 8 C10.5 6.6 14.8 7.3 18 10 C21.2 7.3 25.5 6.6 30.5 8 V21.5 C25.5 20.1 21.2 20.8 18 23.5 C14.8 20.8 10.5 20.1 5.5 21.5 Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path
            d="M18 10 V23.5"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M9.5 12.5 C12 12.1 13.8 12.6 15.2 13.5 M20.8 13.5 C22.2 12.6 24 12.1 26.5 12.5"
            stroke="currentColor"
            strokeWidth="1.05"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>
      );
    case 'hiking':
      return (
        <svg
          viewBox="0 0 36 28"
          width="36"
          height="28"
          fill="none"
          aria-hidden="true"
          className="text-[var(--accent)]"
        >
          <path
            d="M3.5 21.5 L12.5 9.5 L18.5 16.5 L24.5 7 L32.5 21.5"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 12.8 L12.5 14.3 L14.8 12.2 M22.2 10.4 L24.5 12 L27 10"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.7"
          />
          <path
            d="M6.5 24.8 C14 23 22 25.4 29.5 23.6"
            stroke="currentColor"
            strokeWidth="1.05"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>
      );
  }
}

export function BeyondTerminalSection() {
  return (
    <section
      id="beyond"
      aria-label="Outside work"
      className="mx-auto max-w-[880px] px-6 pt-10 pb-8 sm:px-10 sm:pt-12 sm:pb-10"
    >
      <p className="text-[clamp(1.42rem,2.15vw,1.78rem)] font-medium leading-[1.28] tracking-[-0.015em] text-[var(--text-primary)]">
        {SITE_PROFILE.beyondHeadline}
      </p>

      <div className="mt-4 space-y-3.5 text-[17px] leading-[1.7] text-[var(--text-secondary)] sm:text-[18px]">
        {SITE_PROFILE.beyondParagraphs.map((paragraph, idx) => (
          <p key={idx} className="max-w-[60ch]">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Zero-click visual shelf of curiosities with clear context and no false click affordance */}
      <div className="mt-8 border-t border-[var(--border-hairline)] pt-6">
        <p className="text-[14.5px] italic text-[var(--text-muted)] sm:text-[15px]">
          Things I keep coming back to
        </p>

        <ul
          aria-label="Things I keep coming back to"
          className="mt-5 grid grid-cols-3 gap-x-5 gap-y-6 sm:flex sm:flex-wrap sm:items-start sm:justify-between sm:gap-x-6"
        >
          {PERSONAL_INTERESTS.map((item) => (
            <li key={item.id} className="flex flex-col items-start gap-1.5">
              <span>
                <InterestGlyph id={item.id} />
              </span>
              <span className="text-[14px] text-[var(--text-secondary)] whitespace-nowrap sm:text-[14.5px]">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
