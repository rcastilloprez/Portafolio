import { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  FolderGit2,
  FolderPlus,
  Layers,
  Server,
  ShieldCheck,
  Terminal,
  Users,
  Wrench,
} from 'lucide-react';
import { projects, type ProjectItem } from '../../data/projects';
import { LiveSitePreview } from '../ui/LiveSitePreview';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeader } from '../ui/SectionHeader';

const webLayerIcons = [Layers, Server, Database];
const systemsLayerIcons = [Cpu, Terminal, Wrench];

function ProjectCard({ project }: { project: ProjectItem }) {
  const items = project.explorerItems ?? [];
  const [selectedItemId, setSelectedItemId] = useState<string>(items[0]?.id ?? '');
  const activeItem = items.find((item) => item.id === selectedItemId) ?? items[0];

  const isLowLevel = project.id === 'chip8-emulator';
  const layerIcons = isLowLevel ? systemsLayerIcons : webLayerIcons;

  return (
    <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden shadow-xs">
      {/* Header bar */}
      <div className="px-5 sm:px-6 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded bg-[var(--accent-solid)] text-white whitespace-nowrap shrink-0">
            {project.code}
          </span>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {project.domain}
          </span>
          {project.statusTag && (
            <span className="font-mono text-[11px] font-medium px-2 py-0.5 rounded border border-[var(--amber-border)] bg-[var(--amber-soft)] text-[var(--amber)] whitespace-nowrap">
              {project.statusTag}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-[var(--accent-solid)] text-white hover:bg-[var(--accent-solid-hover)] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Ver sitio en vivo</span>
            </a>
          )}

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Ver repositorio</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="p-4 sm:p-8 space-y-7">
        {/* Title + Stack */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {project.name}
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {project.subtitle} {project.problem}
            </p>
            {project.roleSummary && (
              <p className="mt-2.5 pl-3 border-l-2 border-[var(--accent)] text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[var(--accent)] mr-1.5">
                  Mi rol:
                </span>
                {project.roleSummary}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs font-medium px-3 py-1 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Optional live clickable website preview */}
        {project.liveUrl && project.previewImage && (
          <LiveSitePreview
            url={project.liveUrl}
            title={project.name}
            fallbackImage={project.previewImage}
            mobileFallbackImage={project.previewImageMobile}
          />
        )}

        {/* Features + Compact 3-tier Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-3">
              {isLowLevel ? 'Implementado actualmente' : 'Funcionalidades'}
            </p>
            <ul className="space-y-2.5">
              {project.features.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[var(--teal)] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.architecture && (
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-3">
                Arquitectura
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.architecture.map((layer, index) => {
                  const Icon = layerIcons[index] ?? Layers;
                  return (
                    <div
                      key={layer.layer}
                      className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 space-y-1.5"
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[var(--accent)] shrink-0" />
                        <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                          {layer.technology}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {layer.purpose}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Compact Interactive Explorer (Roles or VM Modules) */}
        {activeItem && (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-4">
            <div className="flex items-center gap-2">
              {isLowLevel ? (
                <Cpu className="w-4 h-4 text-[var(--teal)]" />
              ) : (
                <ShieldCheck className="w-4 h-4 text-[var(--teal)]" />
              )}
              <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                {project.explorerTitle ?? 'Componentes'}
              </h4>
            </div>

            <div
              role="tablist"
              aria-label={project.explorerTitle ?? `Detalles de ${project.name}`}
              className="grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-4 gap-2"
            >
              {items.map((item) => {
                const isSelected = item.id === activeItem.id;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setSelectedItemId(item.id)}
                    className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-medium border text-left transition-all cursor-pointer flex items-center gap-2 ${
                      isSelected
                        ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] border-[var(--text-primary)]'
                        : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isLowLevel ? (
                      <Cpu className="w-3.5 h-3.5 opacity-80 shrink-0" />
                    ) : (
                      <Users className="w-3.5 h-3.5 opacity-80 shrink-0" />
                    )}
                    <span className="truncate">{item.name}</span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-xl">
                <strong className="text-[var(--text-primary)]">{activeItem.name}:</strong>{' '}
                {activeItem.summary}
              </p>
              <div className="flex flex-wrap gap-1.5 shrink-0">
                {activeItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] px-2.5 py-0.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Honest active-development roadmap note if applicable */}
        {project.roadmapNote && (
          <p className="pt-3 border-t border-[var(--border-subtle)] font-mono text-xs text-[var(--text-muted)] leading-relaxed">
            {project.roadmapNote}
          </p>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section
      id="proyectos"
      aria-labelledby="proyectos-title"
      className="py-16 sm:py-20 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <MotionReveal>
          <SectionHeader
            index="03"
            eyebrow="Proyectos"
            title="Proyectos destacados"
            titleId="proyectos-title"
          />
        </MotionReveal>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <MotionReveal key={project.id} delay={index * 0.05}>
              <ProjectCard project={project} />
            </MotionReveal>
          ))}
        </div>

        {/* Minimalist upcoming projects bar */}
        <MotionReveal delay={0.08} className="mt-6">
          <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)]/50 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <FolderPlus className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
              <p className="text-sm text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">Próximos proyectos:</strong> espacio
                preparado para nuevos desarrollos en Java/Backend, Ciencia de Datos y Electrónica.
              </p>
            </div>
            <span className="font-mono text-[11px] text-[var(--text-muted)] shrink-0">
              En evolución
            </span>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
