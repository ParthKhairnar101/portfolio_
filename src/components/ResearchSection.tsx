import { ArrowUpRight } from 'lucide-react';
import { research } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function ResearchSection() {
  const { ref, revealProps } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="research" className="section-band-alt" aria-labelledby="research-heading">
      <div className="page-shell">
        <div className="ember-rule mb-12" />

        <div
          ref={ref}
          {...revealProps}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14"
        >
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--color-rule)] pb-4">
              <span className="text-sm text-[var(--color-ink-2)]">{research.organization}</span>
              <span className="mono-meta">{research.period}</span>
            </div>

            <h2 id="research-heading" className="section-heading max-w-[20ch]">
              {research.title}
            </h2>

            <p className="title-lg text-[var(--color-ink-2)] max-w-[46ch]">
              {research.subtitle}
            </p>

            <p className="text-[var(--color-ink-2)] leading-[1.65] max-w-[60ch]">
              {research.summary}
            </p>

            <div className="ember-filament mt-2 py-1 flex flex-col gap-3">
              <div>
                <p className="text-sm text-[var(--color-ink)] font-medium">
                  {research.venue}
                </p>
                <p className="text-sm text-[var(--color-muted)] mt-1">
                  {research.publication}
                </p>
              </div>
              <div>
                <a
                  href={research.paperUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <span>Read ITU publication</span>
                  <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--color-rule)]">
              {research.methods.map((method) => (
                <span key={method} className="mono-meta">
                  {method}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-8">
            <figure className="m-0 border border-[var(--color-rule)] rounded-[var(--radius-card)] bg-[var(--color-paper)] p-5">
              <svg
                viewBox="0 0 420 220"
                role="img"
                aria-label="Adaptive threshold optimization loop: loan application data flows into LightGBM and Hyperopt tuning, then MCMC Metropolis-Hastings posterior sampling adjusts approval thresholds evaluated by ROC-AUC and profit-score."
                className="w-full h-auto"
              >
                <line x1="24" y1="54" x2="396" y2="54" stroke="var(--color-rule)" strokeWidth="1" />
                <line x1="24" y1="158" x2="396" y2="158" stroke="var(--color-rule)" strokeWidth="1" />

                <rect x="24" y="28" width="108" height="52" rx="2" fill="var(--color-paper-2)" stroke="var(--color-slate)" strokeWidth="1" />
                <text x="36" y="50" fill="var(--color-ink)" fontSize="11" fontFamily="var(--font-body)">307,511 loans</text>
                <text x="36" y="66" fill="var(--color-muted)" fontSize="10" fontFamily="var(--font-outlier)">K-fold CV</text>

                <line x1="132" y1="54" x2="156" y2="54" stroke="var(--color-muted)" strokeWidth="1" />
                <polygon points="156,50 163,54 156,58" fill="var(--color-muted)" />

                <rect x="164" y="28" width="108" height="52" rx="2" fill="var(--color-paper-2)" stroke="var(--color-rule-strong)" strokeWidth="1" />
                <text x="176" y="50" fill="var(--color-ink)" fontSize="11" fontFamily="var(--font-body)">LightGBM</text>
                <text x="176" y="66" fill="var(--color-muted)" fontSize="10" fontFamily="var(--font-outlier)">Hyperopt tuning</text>

                <line x1="272" y1="54" x2="296" y2="54" stroke="var(--color-muted)" strokeWidth="1" />
                <polygon points="296,50 303,54 296,58" fill="var(--color-muted)" />

                <rect x="304" y="28" width="92" height="52" rx="2" fill="var(--color-oxblood)" stroke="var(--color-ember-line)" strokeWidth="1" />
                <text x="316" y="50" fill="var(--color-ink)" fontSize="11" fontFamily="var(--font-body)">MCMC</text>
                <text x="316" y="66" fill="var(--color-ink-2)" fontSize="9.5" fontFamily="var(--font-outlier)">Thresholding</text>

                <line x1="350" y1="80" x2="350" y2="128" stroke="var(--color-accent)" strokeWidth="1" />
                <polygon points="346,128 350,135 354,128" fill="var(--color-accent)" />

                <rect x="164" y="136" width="232" height="44" rx="2" fill="var(--color-paper-2)" stroke="var(--color-ember-line)" strokeWidth="1" />
                <text x="178" y="156" fill="var(--color-ink)" fontSize="11" fontFamily="var(--font-body)">Dynamic cutoff evaluation</text>
                <text x="178" y="170" fill="var(--color-muted)" fontSize="10" fontFamily="var(--font-outlier)">ROC-AUC &amp; profit-score</text>

                <path d="M164 158 H78 V86" fill="none" stroke="var(--color-slate)" strokeWidth="1" strokeDasharray="4 4" />
                <polygon points="74,87 78,80 82,87" fill="var(--color-slate)" />
                <text x="36" y="198" fill="var(--color-muted)" fontSize="10" fontFamily="var(--font-outlier)">Metropolis-Hastings posterior update</text>
              </svg>
              <figcaption className="mt-3 text-xs text-[var(--color-muted)]">
                Adaptive threshold adjustment architecture published under ITU Finance / Fair AI.
              </figcaption>
            </figure>

            <dl className="m-0 flex flex-col">
              {research.details.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 py-3.5 border-t border-[var(--color-rule)] last:border-b"
                >
                  <dt className="text-sm text-[var(--color-muted)]">{row.label}</dt>
                  <dd className="m-0 text-sm text-[var(--color-ink)] sm:text-right num">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
