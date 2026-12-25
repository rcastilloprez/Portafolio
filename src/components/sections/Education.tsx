import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import {
  certificationsList,
  educationList,
  type EducationStatus,
} from '../../data/education';
import { InstitutionEmblem } from '../ui/InstitutionEmblem';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeader } from '../ui/SectionHeader';

const statusBadgeStyles: Record<EducationStatus, string> = {
  completed:
    'bg-[var(--teal-soft)] text-[var(--teal)] border-[var(--teal-border)]',
  in_progress:
    'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)]',
  projected:
    'bg-[var(--amber-soft)] text-[var(--amber)] border-[var(--amber-border)]',
};

export function Education() {
  return (
    <section
      id="formacion"
      aria-labelledby="formacion-title"
      className="py-16 sm:py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/55"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <MotionReveal>
          <SectionHeader
            index="04"
            eyebrow="Formación y certificaciones"
            title="Educación académica y complementaria"
            titleId="formacion-title"
          />
        </MotionReveal>

        {/* Academic Education */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="w-4 h-4 text-[var(--accent)]" />
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Formación académica
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {educationList.map((edu) => {
              const isProjected = edu.status === 'projected';
              return (
                <article
                  key={edu.id}
                  className={`rounded-xl p-5 flex flex-col gap-4 border transition-colors ${
                    isProjected
                      ? 'border-dashed border-[var(--amber-border)] bg-[var(--bg-surface)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center font-mono text-[11px] font-medium px-2 py-0.5 rounded border ${statusBadgeStyles[edu.status]}`}
                    >
                      {edu.statusLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.period}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <InstitutionEmblem emblem={edu.emblem} label={edu.institution} />
                    <div className="min-w-0">
                      <h4 className="font-display text-base font-semibold text-[var(--text-primary)] leading-snug">
                        {edu.degree}
                      </h4>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        {edu.institution}
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span>{edu.locationOrMode}</span>
                      </p>
                    </div>
                  </div>

                  {edu.note && (
                    <p className="mt-auto text-xs font-mono text-[var(--amber)] pt-2 border-t border-[var(--border-subtle)]">
                      {edu.note}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Certifications */}
        <div id="certificaciones">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-4 h-4 text-[var(--teal)]" />
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Certificaciones
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certificationsList.map((cert) => (
              <article
                key={cert.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex flex-col gap-4 hover:border-[var(--border-strong)] transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center font-mono text-[11px] font-medium px-2 py-0.5 rounded border ${statusBadgeStyles[cert.status]}`}
                  >
                    {cert.statusLabel}
                  </span>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                    {cert.metrics}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <InstitutionEmblem emblem={cert.emblem} label={cert.issuer} />
                  <div className="min-w-0 flex-1 space-y-1">
                    <span className="font-mono text-xs font-semibold text-[var(--teal)]">
                      {cert.issuer}
                    </span>
                    <h4 className="font-display text-base font-semibold text-[var(--text-primary)] leading-snug">
                      {cert.title}
                    </h4>
                  </div>
                </div>

                <div className="mt-auto pt-1 flex flex-wrap gap-1.5">
                  {cert.topics.map((topic) => (
                    <span
                      key={topic}
                      className="font-mono text-[11px] px-2 py-0.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
