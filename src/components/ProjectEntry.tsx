import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ExternalLink, Play } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ProjectEntryProps {
  project: PortfolioProject;
  staggerIndex: number;
}

export function ProjectEntry({ project, staggerIndex }: ProjectEntryProps) {
  const [expanded, setExpanded] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const { ref, revealProps } = useScrollReveal<HTMLElement>(Math.min(staggerIndex * 70, 210));
  const panelId = `project-details-${project.id}`;

  return (
    <article
      ref={ref}
      {...revealProps}
      className="ledger-row py-10"
      aria-labelledby={`project-title-${project.id}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Equal-weight media frame */}
        <div className="lg:col-span-5">
          <figure className="m-0">
            {project.media.kind === 'pair' && project.media.secondary ? (
              <div className="project-media-box grid grid-cols-2 gap-[1px] bg-[var(--color-rule-strong)]">
                <div className="relative h-full overflow-hidden bg-[var(--color-paper)]">
                  <img
                    src={project.media.primary.src}
                    alt={project.media.primary.alt}
                    loading="lazy"
                    className="!object-center"
                  />
                  {project.media.primaryLabel && (
                    <span className="absolute bottom-2 left-2 bg-[var(--color-paper)] text-[var(--color-ink)] px-2 py-0.5 rounded-[var(--radius-card)] mono-meta border border-[var(--color-rule-strong)]">
                      {project.media.primaryLabel}
                    </span>
                  )}
                </div>
                <div className="relative h-full overflow-hidden bg-[var(--color-paper)]">
                  <img
                    src={project.media.secondary.src}
                    alt={project.media.secondary.alt}
                    loading="lazy"
                    className="!object-center"
                  />
                  <span className="absolute bottom-2 left-2 bg-[var(--color-paper)] text-[var(--color-ink)] px-2 py-0.5 rounded-[var(--radius-card)] mono-meta border border-[var(--color-rule-strong)]">
                    {project.media.secondary.label}
                  </span>
                </div>
              </div>
            ) : (
              <div className="project-media-box">
                <img
                  src={project.media.primary.src}
                  alt={project.media.primary.alt}
                  loading={staggerIndex === 0 ? 'eager' : 'lazy'}
                  fetchPriority={staggerIndex === 0 ? 'high' : undefined}
                />
              </div>
            )}
            <figcaption className="mt-2.5 text-xs text-[var(--color-muted)] leading-relaxed">
              {project.media.primary.caption}
            </figcaption>
          </figure>
        </div>

        {/* Equal-weight project narrative & controls */}
        <div className="lg:col-span-7 flex flex-col gap-5 min-w-0">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <span className="mono-meta">{project.index}</span>
              <span className="text-xs text-[var(--color-muted)]">{project.context}</span>
            </div>
            <h3 id={`project-title-${project.id}`} className="title-2xl">
              {project.title}
            </h3>
            <p className="text-sm text-[var(--color-muted)] mt-1.5">{project.subtitle}</p>
          </div>

          <p className="text-[var(--color-ink-2)] leading-[1.62] max-w-[62ch]">
            {project.summary}
          </p>

          {project.team && (
            <p className="text-xs text-[var(--color-muted)]">{project.team}</p>
          )}

          <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-3 border-t border-[var(--color-rule)]">
            {project.stack.map((tech) => (
              <span key={tech} className="mono-meta">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
            <button
              type="button"
              className="project-disclosure-btn"
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => setExpanded((prev) => !prev)}
            >
              <span>{expanded ? 'Hide details' : 'Engineering details'}</span>
              <ChevronDown size={15} strokeWidth={1.5} aria-hidden="true" className="disclosure-chevron" />
            </button>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link text-sm"
                >
                  <span>{link.label}</span>
                  {link.kind === 'live' ? (
                    <ExternalLink size={13} strokeWidth={1.5} aria-hidden="true" />
                  ) : (
                    <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Expandable engineering detail panel */}
      {expanded && (
        <div
          id={panelId}
          className="project-panel-body mt-8 pt-8 border-t border-[var(--color-rule)] flex flex-col gap-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-6 ember-filament">
              <h4 className="title-lg mb-2">Problem</h4>
              <p className="text-sm text-[var(--color-ink-2)] leading-[1.65] max-w-[54ch]">
                {project.problem}
              </p>
            </div>
            <div className="lg:col-span-6">
              <h4 className="title-lg mb-2">Approach</h4>
              <p className="text-sm text-[var(--color-ink-2)] leading-[1.65] max-w-[54ch]">
                {project.approach}
              </p>
            </div>
          </div>

          <dl className="m-0 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 pt-6 border-t border-[var(--color-rule)]">
            {project.highlights.map((item) => (
              <div key={item.title} className="flex flex-col gap-1.5">
                <dt className="text-sm font-medium text-[var(--color-ink)]">{item.title}</dt>
                <dd className="m-0 text-sm text-[var(--color-ink-2)] leading-[1.6]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>

          {project.steps && (
            <div className="pt-6 border-t border-[var(--color-rule)]">
              <h4 className="text-sm font-medium text-[var(--color-ink)] mb-5">
                Processing pipeline
              </h4>
              <ol className="list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                {project.steps.map((node) => (
                  <li
                    key={node.step}
                    className="border-t border-[var(--color-ember-line)] pt-3 flex flex-col gap-1.5"
                  >
                    <span className="mono-meta text-[var(--color-accent)]">{node.step}</span>
                    <div className="text-sm font-medium text-[var(--color-ink)]">{node.label}</div>
                    <p className="text-xs text-[var(--color-ink-2)] leading-[1.55]">{node.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {project.table && (
            <div className="pt-6 border-t border-[var(--color-rule)] overflow-x-auto">
              <table className="data-table">
                <caption className="text-left text-xs text-[var(--color-muted)] mb-3">
                  {project.table.caption}
                </caption>
                <thead>
                  <tr>
                    {project.table.headers.map((header, idx) => (
                      <th key={header} className={idx > 0 ? 'num-col' : undefined}>
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {project.table.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, idx) => (
                        <td key={`${row[0]}-${idx}`} className={idx > 0 ? 'num-col' : undefined}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {project.youtubeId && (
            <div className="pt-6 border-t border-[var(--color-rule)] flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-[var(--color-ink)]">
                  Product walkthrough
                </span>
                <button
                  type="button"
                  className="editorial-link text-sm bg-transparent border-0 p-0 cursor-pointer"
                  onClick={() => setShowVideo((prev) => !prev)}
                >
                  <Play size={14} strokeWidth={1.5} aria-hidden="true" />
                  <span>{showVideo ? 'Hide embedded video' : 'Load embedded video'}</span>
                </button>
              </div>
              {showVideo && (
                <div className="media-frame aspect-video bg-[var(--color-paper)]">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?rel=0`}
                    title={`${project.title} walkthrough video`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              )}
            </div>
          )}

          {project.note && (
            <p className="text-xs text-[var(--color-muted)] pt-4 border-t border-[var(--color-rule)] max-w-[68ch]">
              {project.note}
            </p>
          )}
        </div>
      )}
    </article>
  );
}
