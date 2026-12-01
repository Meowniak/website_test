import { PROJECTS } from '../data/siteContent';
import { renderTextWithCanopyx } from './CanopyxWordmark';

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-label="Projects"
      className="page-enter mx-auto max-w-[880px] px-6 pt-8 pb-12 sm:px-10 sm:pt-12 sm:pb-16"
    >
      <ol className="divide-y divide-[var(--border-hairline)]">
        {PROJECTS.map((project) => (
          <li key={project.id} className="py-5 first:pt-0 last:pb-0">
            <h2 className="text-[19px] font-medium text-[var(--text-primary)] sm:text-[20.5px]">
              {renderTextWithCanopyx(project.title)}
            </h2>

            <p className="mt-2 max-w-[64ch] text-[16.5px] leading-[1.66] text-[var(--text-secondary)] sm:text-[17.5px]">
              {renderTextWithCanopyx(project.summary)}
            </p>

            {project.detail && (
              <p className="mt-2.5 max-w-[64ch] text-[16px] leading-[1.66] text-[var(--text-muted)] sm:text-[17px]">
                {renderTextWithCanopyx(project.detail)}
              </p>
            )}

            {project.link && (
              <p className="mt-2.5">
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quiet-link text-[15.5px]"
                >
                  {renderTextWithCanopyx(project.link.label)}
                </a>
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
