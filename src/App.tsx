import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ExperienceSection } from './components/ExperienceSection';
import { ResearchSection } from './components/ResearchSection';
import { SelectedProjects } from './components/SelectedProjects';
import { SkillsSection } from './components/SkillsSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactFooter } from './components/ContactFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)]">
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[var(--z-tooltip)] focus:bg-[var(--color-ink)] focus:text-[var(--color-paper)] focus:px-4 focus:py-2 focus:rounded-[var(--radius-control)]"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <ExperienceSection />
        <ResearchSection />
        <SelectedProjects />
        <SkillsSection />
        <CredentialsSection />
      </main>
      <ContactFooter />
    </div>
  );
}
