import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="bg-[var(--color-paper-2)]" aria-labelledby="contact-heading">
      <div className="page-shell pt-20 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-14 border-b border-[var(--color-rule)]">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <h2 id="contact-heading" className="section-heading max-w-[18ch]">
              Let us build reliable systems.
            </h2>
            <p className="text-[var(--color-ink-2)] max-w-[48ch]">
              Open to software engineering roles in backend systems, distributed infrastructure, data pipelines, and applied AI engineering.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.contact.email}`} className="btn-primary">
                <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>Email Parth</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="btn-secondary"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>Copy address</span>
                  </>
                )}
              </button>
            </div>
            <span className="mono-meta">{profile.contact.email}</span>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm text-[var(--color-muted)]">
            {profile.name}, B.Tech Computer Science, {profile.education.institution}
          </div>

          <div className="flex items-center gap-6">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noreferrer"
              className="editorial-link"
            >
              <span>GitHub</span>
              <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="editorial-link"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a href={`mailto:${profile.contact.email}`} className="editorial-link">
              <span>Email</span>
              <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
