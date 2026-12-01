import { PROJECTS } from '../data/siteContent';
import { renderTextWithCanopyx } from './CanopyxWordmark';

export function ProjectsSection() {
  const fullerItems = PROJECTS.filter((item) => item.weight === 'fuller');
  const briefItems = PROJECTS.filter((item) => item.weight === 'brief');

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-[920px] px-6 sm:px-10"
    >
      <div className="grid grid-cols-1 gap-5 border-t border-[var(--border-hairline)] py-10 md:grid-cols-12 md:gap-10 sm:py-12">
        <div className="md:col-span-3">
          <h2
            id="projects-heading"
            className="text-[15px] font-medium text-[var(--text-muted)]"
          >
            Selected work
          </h2>
        </div>

        <div className="md:col-span-9">
          <ol className="divide-y divide-[var(--border-hairline)]">
            {fullerItems.map((project) => (
              <li key={project.id} className="py-4 first:pt-0 last:pb-0">
                <h3 className="text-[17.5px] font-medium text-[var(--text-primary)]">
                  {renderTextWithCanopyx(project.title)}
                </h3>

                <p className="mt-1.5 max-w-[64ch] text-[15.5px] leading-[1.64] text-[var(--text-secondary)]">
                  {renderTextWithCanopyx(project.summary)}
                </p>

                {project.detail && (
                  <p className="mt-2 max-w-[64ch] text-[15px] leading-[1.64] text-[var(--text-muted)]">
                    {renderTextWithCanopyx(project.detail)}
                  </p>
                )}

                {project.link && (
                  <p className="mt-2">
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="quiet-link text-[14px]"
                    >
                      {renderTextWithCanopyx(project.link.label)}
                    </a>
                  </p>
                )}
              </li>
            ))}
          </ol>

          {briefItems.length > 0 && (
            <div className="mt-5 border-t border-[var(--border-hairline)] pt-5">
              <p className="text-[14px] italic text-[var(--text-muted)]">
                A few smaller things along the way
              </p>

              <ul className="mt-3 space-y-2.5">
                {briefItems.map((item) => (
                  <li key={item.id} className="max-w-[64ch] text-[15.5px] leading-[1.62]">
                    <span className="font-medium text-[var(--text-primary)]">
                      {renderTextWithCanopyx(item.title)}
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      {' '}
                      · {renderTextWithCanopyx(item.summary)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
