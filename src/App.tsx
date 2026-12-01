import { useEffect, useState } from 'react';
import { BeyondTerminalSection } from './components/BeyondTerminalSection';
import { ContactSection, SiteFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { JournalSection } from './components/JournalSection';
import { LeadershipSection } from './components/LeadershipSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { QuoteAside } from './components/QuoteAside';
import { TechnicalDomainsSection } from './components/TechnicalDomainsSection';
import { CARL_SAGAN_QUOTE, type SiteTab } from './data/siteContent';
import { resolveActiveTab } from './utils/contentFilters';
import { HAS_PUBLISHED_NOTES } from './utils/journalLoader';

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark';
  }
  return 'light';
}

function getInitialTab(): SiteTab {
  if (typeof window === 'undefined') return 'home';
  return resolveActiveTab(window.location.hash, HAS_PUBLISHED_NOTES);
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeTab, setActiveTab] = useState<SiteTab>(getInitialTab);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('atul-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const tabLabels: Record<SiteTab, string> = {
      home: 'Atul Kayastha',
      work: 'Atul Kayastha · Work',
      projects: 'Atul Kayastha · Projects',
      domains: 'Atul Kayastha · Domains',
      community: 'Atul Kayastha · Community',
      notes: 'Atul Kayastha · Notes',
    };
    document.title = tabLabels[activeTab];
  }, [activeTab]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveTab(resolveActiveTab(window.location.hash, HAS_PUBLISHED_NOTES));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectTab = (tab: SiteTab) => {
    setActiveTab(tab);
    const nextHash = tab === 'home' ? '#home' : `#${tab}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', tab === 'home' ? window.location.pathname : nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-[2px] focus:bg-[var(--text-primary)] focus:px-3.5 py-2 focus:text-[14px] focus:text-[var(--bg-canvas)]"
      >
        Skip to content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
      />

      <main id="main-content" className="flex-1">
        {activeTab === 'home' && (
          <div key="home" className="page-enter">
            <HeroSection />
            <QuoteAside />
            <BeyondTerminalSection />
            <QuoteAside quote={CARL_SAGAN_QUOTE} />
            <ContactSection />
          </div>
        )}
        {activeTab === 'work' && <ExperienceSection key="work" />}
        {activeTab === 'projects' && <ProjectsSection key="projects" />}
        {activeTab === 'domains' && <TechnicalDomainsSection key="domains" />}
        {activeTab === 'community' && <LeadershipSection key="community" />}
        {activeTab === 'notes' && <JournalSection key="notes" />}
      </main>

      <SiteFooter activeTab={activeTab} onSelectTab={handleSelectTab} />
    </div>
  );
}
