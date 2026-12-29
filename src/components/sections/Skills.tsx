import { useState } from 'react';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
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

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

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
  const [selectedProvenance, setSelectedProvenance] = useState<SkillProvenance | null>(null);
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null);

  const filteredSkills = skills.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesProvenance =
      selectedProvenance === null || item.provenance === selectedProvenance;
    return matchesCategory && matchesProvenance;
  });

  const toggleProvenance = (key: SkillProvenance) => {
    setSelectedProvenance((prev) => (prev === key ? null : key));
  };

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

        {/* Primary category filter tabs + subtle secondary origin filter pills */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-7">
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

          {/* Subtle interactive origin pills (distinct from main category tabs) */}
          <div
            role="group"
            aria-label="Filtrar por origen de aprendizaje"
            className="flex flex-wrap items-center gap-1.5"
          >
            <SlidersHorizontal
              className="w-3.5 h-3.5 text-[var(--text-muted)] mr-1 shrink-0"
              aria-hidden="true"
            />
            {(Object.keys(provenanceMeta) as SkillProvenance[]).map((key) => {
              const isSelected = selectedProvenance === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleProvenance(key)}
                  aria-pressed={isSelected}
                  title={
                    isSelected
                      ? `Quitar filtro ${provenanceMeta[key].label}`
                      : `Filtrar por ${provenanceMeta[key].label}`
                  }
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono border transition-all cursor-pointer ${
                    isSelected
                      ? `${provenanceStyles[key]} font-medium shadow-2xs`
                      : 'border-transparent bg-transparent text-[var(--text-muted)] hover:border-[var(--border-subtle)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${provenanceDot[key]}`}
                    aria-hidden="true"
                  />
                  <span>{provenanceMeta[key].label}</span>
                  {isSelected && <X className="w-3 h-3 opacity-80" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean compact icon-driven tiles with expandable ecosystem cards */}
        {filteredSkills.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)]/60 p-8 text-center space-y-3">
            <p className="text-sm text-[var(--text-secondary)]">
              No hay tecnologías que coincidan con esa combinación de categoría y origen.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedProvenance(null);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <span>Mostrar todo el stack</span>
            </button>
          </div>
        ) : (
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
                  <div className="flex flex-col items-center text-center gap-3.5">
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
                            className={`inline-flex items-center gap-0.5 font-mono text-[11px] font-medium px-1.5 py-0.5 rounded border transition-colors duration-300 ${
                              isExpanded
                                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)] group-hover:border-[var(--border-strong)] group-hover:text-[var(--text-primary)]'
                            }`}
                          >
                            <span>+{details.length}</span>
                            <ChevronDown
                              className={`w-3 h-3 transition-transform duration-300 ease-out ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {hasDetails && (
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          key="details"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.38, ease: SMOOTH_EASE }}
                          className="w-full overflow-hidden"
                        >
                          <motion.div
                            initial={{ y: -8 }}
                            animate={{ y: 0 }}
                            exit={{ y: -6 }}
                            transition={{ duration: 0.38, ease: SMOOTH_EASE }}
                            className="pt-3.5"
                          >
                            <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap justify-center gap-1.5">
                              {details.map((item) => (
                                <span
                                  key={item.name}
                                  className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2 py-1 rounded-md bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                                >
                                  {item.icon && (
                                    <TechIcon name={item.icon} className="w-3.5 h-3.5 shrink-0" />
                                  )}
                                  <span>{item.name}</span>
                                </span>
                              ))}
                            </div>
                          </motion.div>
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
                    className={`group w-full rounded-xl border bg-[var(--bg-surface)] p-5 hover:-translate-y-0.5 transition-all duration-300 flex flex-col items-center text-center cursor-pointer ${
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
                  className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 hover:border-[var(--border-strong)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col items-center text-center"
                >
                  {cardContent}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
