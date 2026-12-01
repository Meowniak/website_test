import { SITE_PROFILE, type SiteTab } from '../data/siteContent';
import { CanopyxWordmark } from './CanopyxWordmark';

function GmailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-[21px] w-[21px] shrink-0"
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
      className="h-[21px] w-[21px] shrink-0"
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
      className="h-[21px] w-[21px] shrink-0"
    >
      <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18.34H5.67V9.75h2.67v8.59ZM7 8.58a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1Zm11.34 9.76h-2.67v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.09-1.6 2.21v4.25h-2.67V9.75h2.56v1.17h.04c.36-.67 1.23-1.39 2.53-1.39 2.7 0 3.2 1.78 3.2 4.09v4.72Z" />
    </svg>
  );
}

export function ContactSection() {
  const { contact } = SITE_PROFILE;

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="mx-auto max-w-[880px] px-6 pb-10 sm:px-10 sm:pb-12"
    >
      <div className="border-t border-[var(--border-hairline)] pt-8 sm:pt-10">
        <p className="max-w-[58ch] text-[17px] leading-[1.68] text-[var(--text-secondary)] sm:text-[18px]">
          {SITE_PROFILE.contactPrompt}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5">
          <a
            href={`mailto:${contact.email}`}
            aria-label={`Email ${contact.email}`}
            title={contact.email}
            className="inline-flex h-10 w-10 -ml-2 items-center justify-center text-[var(--text-secondary)] transition-all duration-150 hover:-translate-y-0.5 hover:text-[var(--accent)]"
          >
            <GmailIcon />
          </a>
          <a
            href={contact.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={contact.whatsapp.label}
            title={contact.whatsapp.label}
            className="inline-flex h-10 w-10 items-center justify-center text-[var(--text-secondary)] transition-all duration-150 hover:-translate-y-0.5 hover:text-[var(--accent)]"
          >
            <WhatsAppIcon />
          </a>
          <a
            href={contact.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={contact.linkedin.label}
            title={contact.linkedin.label}
            className="inline-flex h-10 w-10 items-center justify-center text-[var(--text-secondary)] transition-all duration-150 hover:-translate-y-0.5 hover:text-[var(--accent)]"
          >
            <LinkedInIcon />
          </a>
          <a
            href={contact.canopyx.href}
            target="_blank"
            rel="noopener noreferrer"
            className="quiet-link ml-1 text-[17px]"
          >
            <CanopyxWordmark />
          </a>
        </div>
      </div>
    </section>
  );
}

interface SiteFooterProps {
  activeTab: SiteTab;
  onSelectTab: (tab: SiteTab) => void;
}

export function SiteFooter({ activeTab, onSelectTab }: SiteFooterProps) {
  return (
    <footer className="mx-auto w-full max-w-[880px] px-6 pb-8 sm:px-10">
      <div className="flex items-center justify-end border-t border-[var(--border-hairline)] pt-5 text-[14.5px] text-[var(--text-muted)] sm:text-[15px]">
        {activeTab === 'home' ? (
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="transition-colors duration-150 hover:text-[var(--accent)]"
          >
            Back to top ↑
          </a>
        ) : (
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onSelectTab('home');
            }}
            className="transition-colors duration-150 hover:text-[var(--accent)]"
          >
            ← Back home
          </a>
        )}
      </div>
    </footer>
  );
}
