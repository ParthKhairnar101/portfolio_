import { projects } from '../data/portfolio';
import { ProjectEntry } from './ProjectEntry';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function SelectedProjects() {
  const { ref, revealProps } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="projects" className="section-band" aria-labelledby="projects-heading">
      <div className="page-shell">
        <div
          ref={ref}
          {...revealProps}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12"
        >
          <div className="lg:col-span-7">
            <h2 id="projects-heading" className="section-heading">
              Selected projects
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[var(--color-ink-2)] max-w-[46ch]">
              Four shipped and research systems spanning voice interfaces, thermal computer vision, distributed ledgers, and transactional backend APIs.
            </p>
          </div>
        </div>

        <div className="flex flex-col">
          {projects.map((project, index) => (
            <ProjectEntry key={project.id} project={project} staggerIndex={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
