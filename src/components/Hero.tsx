import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Branches } from '@lucasmarkes/hairline/react';
import { profile } from '../data/portfolio';

export function Hero() {
  return (
    <section id="top" className="hero-surface" aria-label="Introduction">
      <div className="hero-ambient" aria-hidden="true" />
      <div className="page-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h1 className="hero-display hero-seq-1">
              {profile.headline}
            </h1>

            <p className="lead-copy text-[var(--color-ink-2)] max-w-[44ch] hero-seq-2">
              {profile.summary}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 hero-seq-3">
              <a href="#experience" className="btn-primary">
                <span>View experience</span>
                <ArrowDownRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a href="#projects" className="btn-secondary">
                <span>Selected projects</span>
              </a>
            </div>

            <div className="flex flex-col gap-3 pt-5 max-w-[48ch]">
              <div className="hero-divider-ember hero-rule-draw" aria-hidden="true" />
              <div className="hero-seq-4 flex flex-col gap-3">
                <span className="mono-meta">
                  {profile.education.degree}, {profile.education.institution}
                </span>
                <div className="flex items-center gap-6">
                  <a
                    href={profile.contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link text-xs"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                  <a
                    href={profile.contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link text-xs"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 hero-enter-delay">
            <div className="ember-filament">
              <div className="hairline-stage">
                <div className="relative w-full aspect-[4/3]">
                  <Branches
                    intensity={0.38}
                    theme="dark"
                    play={false}
                    label="Interactive isometric commit graph illustrating backend systems and delivery lineage"
                    className="w-full h-full"
                    style={{
                      ['--hl-plate' as string]: 'var(--color-paper-2)',
                      ['--hl-lo' as string]: 'var(--color-rule)',
                      ['--hl-mid' as string]: 'var(--color-slate)',
                      ['--hl-edge' as string]: 'var(--color-muted)',
                      ['--hl-hi' as string]: 'var(--color-accent)',
                      ['--hl-sw' as string]: '1',
                    }}
                  />
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-4 border-t border-[var(--color-rule)]">
                  <span className="text-sm text-[var(--color-ink-2)]">
                    Move pointer to trace lineage
                  </span>
                  <span className="mono-meta whitespace-nowrap shrink-0">131 PRs shipped</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
