import { NAV_TABS, type SiteTab } from '../data/siteContent';
import { HAS_PUBLISHED_NOTES } from '../utils/journalLoader';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  activeTab: SiteTab;
  onSelectTab: (tab: SiteTab) => void;
}

export function Navbar({ theme, onToggleTheme, activeTab, onSelectTab }: NavbarProps) {
  const visibleTabs: { id: SiteTab; label: string; href: string }[] = [
    ...NAV_TABS,
    ...(HAS_PUBLISHED_NOTES ? [{ id: 'notes' as const, label: 'Notes', href: '#notes' }] : []),
  ];

  const handleTabClick = (event: React.MouseEvent<HTMLAnchorElement>, tab: SiteTab) => {
    event.preventDefault();
    onSelectTab(tab);
  };

  return (
    <header className="mx-auto w-full max-w-[880px] px-5 pt-7 pb-4 sm:px-10 sm:pt-10">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3.5 sm:gap-6 sm:pb-4">
        <nav
          aria-label="Primary navigation"
          className="flex min-w-0 items-center gap-3 text-[13px] sm:gap-7 sm:text-[15.5px]"
        >
          {visibleTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <a
                key={tab.id}
                href={tab.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleTabClick(e, tab.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'font-medium text-[var(--accent)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-[var(--accent)] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-pressed={theme === 'dark'}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          className="inline-flex h-9 w-9 -mr-1.5 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--accent)] sm:h-10 sm:w-10"
        >
          <svg
            viewBox="0 0 20 20"
            width="17"
            height="17"
            aria-hidden="true"
            className="transition-transform duration-200"
            style={{ transform: theme === 'dark' ? 'rotate(180deg)' : 'rotate(0deg)' }}
          >
            <circle
              cx="10"
              cy="10"
              r="7.25"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path d="M10 2.75 A7.25 7.25 0 0 1 10 17.25 Z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </header>
  );
}
