import { SITE_PROFILE } from '../data/siteContent';
import { CanopyxWordmark } from './CanopyxWordmark';

function GmailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-[19px] w-[19px] shrink-0"
    >
      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-[19px] w-[19px] shrink-0"
    >
      <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.76.46 3.48 1.34 5L2 22l5.15-1.35A9.97 9.97 0 0 0 12.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2Zm0 18.2a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.06.8.82-2.98-.2-.31a8.18 8.18 0 1 1 6.92 3.82Zm4.5-6.13c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.29.19-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.46-1.36-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.14-1.17-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-[19px] w-[19px] shrink-0"
    >
      <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18.34H5.67V9.75h2.67v8.59ZM7 8.58a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1Zm11.34 9.76h-2.67v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.09-1.6 2.21v4.25h-2.67V9.75h2.56v1.17h.04c.36-.67 1.23-1.39 2.53-1.39 2.7 0 3.2 1.78 3.2 4.09v4.72Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-[19px] w-[19px] shrink-0"
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.24c0 4.52 2.87 8.36 6.84 9.71.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

export function ContactFooter() {
  const { contact } = SITE_PROFILE;

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="mx-auto max-w-[920px] px-6 py-10 sm:px-10 sm:py-12"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-3">
            <h2
              id="contact-heading"
              className="text-[15px] font-medium text-[var(--text-muted)]"
            >
              Contact
            </h2>
          </div>

          <div className="md:col-span-9">
            <p className="max-w-[60ch] text-[16px] leading-[1.68] text-[var(--text-secondary)]">
              {SITE_PROFILE.contactPrompt}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5">
              <a
                href={`mailto:${contact.email}`}
                aria-label={`Email ${contact.email}`}
                title={contact.email}
                className="inline-flex h-9 w-9 items-center justify-center text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent)] -ml-2"
              >
                <GmailIcon />
              </a>
              <a
                href={contact.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={contact.whatsapp.label}
                title={contact.whatsapp.label}
                className="inline-flex h-9 w-9 items-center justify-center text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent)]"
              >
                <WhatsAppIcon />
              </a>
              <a
                href={contact.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={contact.linkedin.label}
                title={contact.linkedin.label}
                className="inline-flex h-9 w-9 items-center justify-center text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent)]"
              >
                <LinkedInIcon />
              </a>
              <a
                href={contact.github.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={contact.github.label}
                title={contact.github.label}
                className="inline-flex h-9 w-9 items-center justify-center text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent)]"
              >
                <GitHubIcon />
              </a>
              <a
                href={contact.canopyx.href}
                target="_blank"
                rel="noopener noreferrer"
                className="quiet-link ml-1 text-[15.5px]"
              >
                <CanopyxWordmark />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-[920px] px-6 pb-8 sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5 text-[14px] text-[var(--text-muted)]">
          <span>
            {SITE_PROFILE.name} · {SITE_PROFILE.domain}
          </span>
          <a
            href="#top"
            className="transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
