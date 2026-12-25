import { Compass, Milestone } from 'lucide-react';
import { futureInterests, timelineMilestones } from '../../data/roadmap';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeader } from '../ui/SectionHeader';

const dotStyles = {
  completed: 'bg-[var(--teal)] ring-4 ring-[var(--teal-soft)]',
  active: 'bg-[var(--accent)] ring-4 ring-[var(--accent-soft)]',
  projection: 'bg-[var(--amber)] ring-4 ring-[var(--amber-soft)]',
};

export function TimelineAndRoadmap() {
  return (
    <section
      id="trayectoria"
      aria-labelledby="trayectoria-title"
      className="py-16 sm:py-20 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <MotionReveal>
          <SectionHeader
            index="05"
            eyebrow="Trayectoria y proyección"
            title="Evolución y objetivos futuros"
            titleId="trayectoria-title"
          />
        </MotionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Concise timeline */}
          <MotionReveal className="lg:col-span-6">
            <div className="flex items-center gap-2 mb-5">
              <Milestone className="w-4 h-4 text-[var(--accent)]" />
              <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Línea de tiempo
              </h3>
            </div>

            <ol className="relative border-l border-[var(--border-strong)] ml-2 space-y-5">
              {timelineMilestones.map((item, idx) => (
                <li key={idx} className="pl-6 relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[5.5px] top-1.5 w-2.5 h-2.5 rounded-full ${dotStyles[item.type]}`}
                  />
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {item.period}
                  </span>
                  <h4 className="font-display text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </MotionReveal>

          {/* Compact Future Interests */}
          <MotionReveal delay={0.06} className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[var(--amber)]" />
                <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Áreas de interés futuro
                </h3>
              </div>
              <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded border border-[var(--amber-border)] bg-[var(--amber-soft)] text-[var(--amber)]">
                En desarrollo futuro
              </span>
            </div>

            <div className="space-y-3">
              {futureInterests.map((cluster) => (
                <div
                  key={cluster.title}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-2.5"
                >
                  <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    {cluster.title}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {cluster.areas.map((area) => (
                      <span
                        key={area}
                        className="font-mono text-xs px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
