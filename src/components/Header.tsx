import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navigation, profile } from '../data/portfolio';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);

    if (!sections.length || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.2, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-nav">
      <div className="page-shell flex items-center justify-between gap-6">
        <a
          href="#top"
          aria-label={`${profile.name}, back to top`}
          className="wordmark text-[var(--color-ink)] no-underline whitespace-nowrap shrink-0"
        >
          {profile.name}
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              data-active={activeId === item.href ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[var(--radius-control)] border border-[var(--color-rule-strong)] text-ink bg-transparent cursor-pointer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={18} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={18} strokeWidth={1.5} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden fixed inset-x-0 top-[var(--nav-height)] bg-[var(--color-paper-2)] border-b border-[var(--color-rule-strong)] px-4 py-6 z-[var(--z-dropdown)]"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-3 text-base text-[var(--color-ink)] no-underline border-b border-[var(--color-rule)] last:border-b-0"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
