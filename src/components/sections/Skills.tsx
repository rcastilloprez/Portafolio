import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  provenanceMeta,
  skillCategories,
  skills,
  type SkillCategoryId,
  type SkillProvenance,
} from '../../data/skills';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { TechIcon } from '../ui/TechIcon';

const provenanceStyles: Record<SkillProvenance, string> = {
  project:
    'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)]',
  academic:
    'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-strong)]',
  certified:
    'bg-[var(--teal-soft)] text-[var(--teal)] border-[var(--teal-border)]',
  learning:
    'bg-[var(--amber-soft)] text-[var(--amber)] border-[var(--amber-border)]',
};

const provenanceDot: Record<SkillProvenance, string> = {
  project: 'bg-[var(--accent)]',
  academic: 'bg-[var(--text-muted)]',
  certified: 'bg-[var(--teal)]',
  learning: 'bg-[var(--amber)]',
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId>('all');
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredSkills =
    selectedCategory === 'all'
      ? skills
      : skills.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="habilidades"
      aria-labelledby="habilidades-title"
      className="py-16 sm:py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/55"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <MotionReveal>
          <SectionHeader
            index="02"
            eyebrow="Tecnologías y habilidades"
            title="Stack técnico"
            titleId="habilidades-title"
          />
        </MotionReveal>

        {/* Filter bar + compact inline legend */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
          <div
            role="tablist"
            aria-label="Filtrar habilidades por categoría"
            className="flex flex-wrap gap-2"
          >
            {skillCategories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] border-[var(--text-primary)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Ultra-compact provenance legend */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-[var(--text-muted)]">
            {(Object.keys(provenanceMeta) as SkillProvenance[]).map((key) => (
              <span key={key} className="inline-flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${provenanceDot[key]}`} aria-hidden="true" />
                {provenanceMeta[key].label}
              </span>
            ))}
          </div>
        </div>

        {/* Clean compact icon-driven tiles with expandable ecosystem cards */}
        <div
          role="tabpanel"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 items-start"
        >
          {filteredSkills.map((skill) => {
            const key = `${skill.category}-${skill.name}`;
            const details = skill.details ?? [];
            const hasDetails = details.length > 0;
            const isExpanded = expandedSkill === key;

            const cardContent = (
              <>
                <div className="w-14 h-14 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex items-center justify-center group-hover:border-[var(--accent-border)] transition-colors">
                  <TechIcon name={skill.icon} className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-base font-semibold text-[var(--text-primary)] leading-tight">
                    {skill.name}
                  </h3>

                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    <span
                      className={`inline-block font-mono text-[11px] font-medium px-2 py-0.5 rounded border ${provenanceStyles[skill.provenance]}`}
                    >
                      {provenanceMeta[skill.provenance].label}
                    </span>

                    {hasDetails && (
                      <span
                        className={`inline-flex items-center gap-0.5 font-mono text-[11px] font-medium px-1.5 py-0.5 rounded border transition-colors ${
                          isExpanded
                            ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)] group-hover:border-[var(--border-strong)] group-hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span>+{details.length}</span>
                        <ChevronDown
                          className={`w-3 h-3 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    )}
                  </div>
                </div>

                {hasDetails && (
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="details"
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="w-full overflow-hidden"
                      >
                        <div className="pt-3 mt-0.5 border-t border-[var(--border-subtle)] flex flex-wrap justify-center gap-1.5">
                          {details.map((item) => (
                            <span
                              key={item.name}
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2 py-1 rounded-md bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                            >
                              {item.icon && <TechIcon name={item.icon} className="w-3.5 h-3.5 shrink-0" />}
                              <span>{item.name}</span>
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </>
            );

            if (hasDetails) {
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setExpandedSkill(isExpanded ? null : key)}
                  aria-expanded={isExpanded}
                  title={
                    isExpanded
                      ? `Ocultar detalle de ${skill.name}`
                      : `Desplegar ${details.length} herramientas de ${skill.name}`
                  }
                  className={`group w-full rounded-xl border bg-[var(--bg-surface)] p-5 hover:-translate-y-0.5 transition-all flex flex-col items-center text-center gap-3.5 cursor-pointer ${
                    isExpanded
                      ? 'border-[var(--accent)] shadow-xs'
                      : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {cardContent}
                </button>
              );
            }

            return (
              <div
                key={key}
                className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 hover:border-[var(--border-strong)] hover:-translate-y-0.5 transition-all flex flex-col items-center text-center gap-3.5"
              >
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
