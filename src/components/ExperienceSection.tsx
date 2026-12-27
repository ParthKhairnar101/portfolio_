import { experience } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function ExperienceSection() {
  const { ref: headRef, revealProps: headReveal } = useScrollReveal<HTMLDivElement>();
  const { ref: bodyRef, revealProps: bodyReveal } = useScrollReveal<HTMLElement>(80);

  return (
    <section id="experience" className="section-band" aria-labelledby="experience-heading">
      <div className="page-shell">
        <div className="ember-rule mb-12" />

        <div
          ref={headRef}
          {...headReveal}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12"
        >
          <div className="lg:col-span-7">
            <h2 id="experience-heading" className="section-heading">
              Production engineering experience
            </h2>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end items-end">
            <span className="mono-meta">Backend systems, queues, and search</span>
          </div>
        </div>

        {experience.map((job) => (
          <article
            key={job.company}
            ref={bodyRef}
            {...bodyReveal}
            className="border-t border-[var(--color-rule-strong)] pt-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-4 flex flex-col gap-6">
                <div className="ember-filament">
                  <h3 className="title-2xl">
                    {job.company}
                  </h3>
                  <p className="text-[var(--color-ink-2)] mt-2">{job.role}</p>
                  <p className="mono-meta mt-2">{job.period}</p>
                </div>

                <div className="pt-4 border-t border-[var(--color-rule)]">
                  <dl className="m-0 grid grid-cols-2 gap-x-6 gap-y-5">
                    {job.figures.map((fig) => (
                      <div key={fig.label}>
                        <dt className="figure-md text-[var(--color-ink)]">
                          {fig.value}
                        </dt>
                        <dd className="m-0 mt-1.5 text-sm text-[var(--color-muted)] leading-snug">
                          {fig.label}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="pt-4 border-t border-[var(--color-rule)] flex flex-wrap gap-x-4 gap-y-2">
                  {job.stack.map((tech) => (
                    <span key={tech} className="mono-meta">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-8">
                <p className="lead-copy text-[var(--color-ink)] max-w-[60ch]">
                  {job.summary}
                </p>

                <dl className="m-0 flex flex-col">
                  {job.contributions.map((item) => (
                    <div
                      key={item.area}
                      className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-5 border-t border-[var(--color-rule)] last:border-b"
                    >
                      <dt className="md:col-span-4 text-sm font-medium text-[var(--color-ink)]">
                        {item.area}
                      </dt>
                      <dd className="m-0 md:col-span-8 text-[var(--color-ink-2)] leading-[1.6] max-w-[58ch]">
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
