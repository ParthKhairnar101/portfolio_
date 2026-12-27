import { achievements, certifications, profile } from '../data/portfolio';

export function CredentialsSection() {
  return (
    <section id="credentials" className="section-band" aria-labelledby="credentials-heading">
      <div className="page-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h2 id="credentials-heading" className="section-heading mb-10">
              Achievements and recognition
            </h2>

            <dl className="m-0 flex flex-col">
              {achievements.map((item) => (
                <div
                  key={item.title}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-5 border-t border-[var(--color-rule)] last:border-b"
                >
                  <dt className="sm:col-span-8">
                    <div className="text-base font-medium text-[var(--color-ink)]">
                      {item.title}
                    </div>
                    <div className="text-sm text-[var(--color-ink-2)] mt-1">{item.detail}</div>
                  </dt>
                  <dd className="m-0 sm:col-span-4 sm:text-right mono-meta self-center">
                    {item.meta}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <h3 className="title-xl mb-6">
                Education
              </h3>
              <div className="ember-filament py-1">
                <div className="title-lg text-[var(--color-ink)]">
                  {profile.education.degree}
                </div>
                <div className="text-sm text-[var(--color-ink-2)] mt-2">
                  {profile.education.institution}
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-1 mt-3 mono-meta">
                  <span>{profile.education.graduation}</span>
                  <span>CGPA {profile.education.cgpa}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="title-xl mb-6">
                Certifications
              </h3>
              <dl className="m-0 flex flex-col">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="py-4 border-t border-[var(--color-rule)] last:border-b"
                  >
                    <dt className="text-[var(--text-sm)] font-medium text-[var(--color-ink)]">
                      {cert.title}
                    </dt>
                    <dd className="m-0 mono-meta mt-1">{cert.code}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
