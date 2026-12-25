import {
  ArrowRight,
  Download,
  FileText,
  Github,
  Linkedin,
  MapPin,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { profile } from '../../data/profile';

interface HeroProps {
  onOpenCv: () => void;
}

export function Hero({ onOpenCv }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const fadeProps = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-blueprint-grid"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg-canvas)]/70 to-[var(--bg-canvas)]"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left column: concise presentation */}
          <div className="lg:col-span-8 space-y-5 sm:space-y-6">
            <motion.div
              {...fadeProps(0)}
              className="flex flex-wrap items-center gap-3 text-xs font-mono"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--teal-soft)] border border-[var(--teal-border)] text-[var(--teal)] font-medium">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--teal)] opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--teal)]" />
                </span>
                {profile.availability}
              </span>

              <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                <MapPin className="w-3.5 h-3.5" />
                {profile.location}
              </span>
            </motion.div>

            <motion.div {...fadeProps(0.06)} className="space-y-2.5">
              <p className="font-mono text-sm sm:text-base uppercase tracking-[0.12em] text-[var(--accent)] font-semibold">
                {profile.roleTitle}
              </p>
              <h1
                id="hero-title"
                className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.06] text-[var(--text-primary)]"
              >
                {profile.fullName}
              </h1>
            </motion.div>

            {/* Mobile-only portrait positioned right after the name */}
            <motion.div
              {...fadeProps(0.1)}
              className="lg:hidden flex justify-center py-1"
            >
              <figure className="w-40 sm:w-48 p-1.5 sm:p-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-sm">
                <div className="rounded-xl overflow-hidden bg-white border border-[var(--border-subtle)]">
                  <img
                    src={profile.photo}
                    alt={`Fotografía profesional de ${profile.fullName}`}
                    width={240}
                    height={300}
                    loading="eager"
                    decoding="async"
                    className="w-full aspect-[4/5] object-cover object-top block"
                  />
                </div>
              </figure>
            </motion.div>

            <motion.p
              {...fadeProps(0.12)}
              className="text-base sm:text-xl leading-relaxed text-[var(--text-secondary)] max-w-2xl"
            >
              {profile.tagline}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              {...fadeProps(0.16)}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[var(--accent-solid)] text-white hover:bg-[var(--accent-solid-hover)] transition-colors shadow-xs"
              >
                <span>Ver proyectos</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contacto"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <span>Contactar</span>
              </a>

              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Ver CV</span>
              </button>
            </motion.div>

            {/* Quick links */}
            <motion.div
              {...fadeProps(0.2)}
              className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-secondary)]"
            >
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.links.cvPdf}
                download="HV_Roberto_Carlos_Castillo_Perez.pdf"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Descargar CV (PDF)</span>
              </a>
            </motion.div>
          </div>

          {/* Desktop portrait: right column unchanged */}
          <motion.div
            {...fadeProps(0.14)}
            className="hidden lg:flex lg:col-span-4 justify-end"
          >
            <figure className="w-64 p-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-sm">
              <div className="rounded-xl overflow-hidden bg-white border border-[var(--border-subtle)]">
                <img
                  src={profile.photo}
                  alt={`Fotografía profesional de ${profile.fullName}`}
                  width={240}
                  height={300}
                  loading="eager"
                  decoding="async"
                  className="w-full aspect-[4/5] object-cover object-top block"
                />
              </div>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
