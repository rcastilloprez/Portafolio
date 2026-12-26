import { Globe2 } from 'lucide-react';
import { profile } from '../../data/profile';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeader } from '../ui/SectionHeader';

export function About() {
  return (
    <section
      id="sobre-mi"
      aria-labelledby="sobre-mi-title"
      className="py-16 sm:py-20 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <MotionReveal>
          <SectionHeader
            index="01"
            eyebrow="Sobre mí"
            title="Enfoque analítico y visión de ingeniería"
            titleId="sobre-mi-title"
          />
        </MotionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Concise bio */}
          <MotionReveal className="lg:col-span-7 space-y-4">
            {profile.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[var(--text-secondary)]"
              >
                {paragraph}
              </p>
            ))}

            {/* Compact Languages row */}
            <div className="pt-4 mt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row gap-4 sm:gap-8">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] shrink-0">
                <Globe2 className="w-4 h-4 text-[var(--teal)]" />
                <span>Idiomas</span>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {profile.languages.map((lang) => (
                  <div key={lang.name} className="flex items-baseline gap-2">
                    <span className="font-semibold text-[var(--text-primary)]">
                      {lang.name}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      ({lang.status})
                    </span>
                  </div>
                ))}
              </div>
            </div>
            {profile.languages
              .filter((lang) => lang.status !== 'Nativo' && lang.detail)
              .map((lang) => (
                <p key={lang.name} className="text-xs text-[var(--text-muted)]">
                  {lang.name}: {lang.detail}
                </p>
              ))}
          </MotionReveal>

          {/* Compact principles list */}
          <MotionReveal delay={0.06} className="lg:col-span-5">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4">
              {profile.principles.map((item) => (
                <div
                  key={item.index}
                  className="pb-3.5 last:pb-0 border-b last:border-b-0 border-[var(--border-subtle)]"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-[var(--accent)] font-medium">
                      {item.index}
                    </span>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-secondary)] pl-6">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
