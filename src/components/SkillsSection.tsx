import { skillCategories } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section id="skills" className="section-band" aria-labelledby="skills-heading">
      <div className="page-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
          <div className="lg:col-span-6">
            <h2 id="skills-heading" className="section-heading">
              Technical stack
            </h2>
          </div>
          <div className="lg:col-span-6 flex items-end lg:justify-end">
            <p className="text-[var(--color-ink-2)] max-w-[46ch]">
              Tools and architectural disciplines applied across production backend systems, data pipelines, and ML research.
            </p>
          </div>
        </div>

        <dl className="m-0 flex flex-col">
          {skillCategories.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-6 border-t border-[var(--color-rule)] last:border-b"
            >
              <dt className="md:col-span-4 text-base font-medium text-[var(--color-ink)]">
                {group.category}
              </dt>
              <dd className="m-0 md:col-span-8 text-[var(--color-ink-2)] leading-[1.7] max-w-[68ch]">
                {group.items.join(', ')}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
