import {
  ArrowRight,
  Download,
  FileText,
  Github,
  Linkedin,
  MapPin,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { profile } from '../../data/profile';

interface HeroProps {
  onOpenCv: () => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export function Hero({ onOpenCv }: HeroProps) {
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
          {/* Left column: choreographed executive entrance */}
          <div className="lg:col-span-8 space-y-5 sm:space-y-6">
            {/* 1. Availability pill + location */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE_EDITORIAL }}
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

            {/* 2. Role eyebrow with architectural hairline + masked display title reveal */}
            <div className="space-y-2.5">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.75, delay: 0.22, ease: EASE_EDITORIAL }}
                className="flex items-center gap-2.5"
              >
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.75, delay: 0.28, ease: EASE_EDITORIAL }}
                  className="hidden sm:inline-block w-6 h-[2px] bg-[var(--accent)] origin-left rounded-full shrink-0"
                />
                <p className="font-mono text-sm sm:text-base uppercase tracking-[0.12em] text-[var(--accent)] font-semibold">
                  {profile.roleTitle}
                </p>
              </motion.div>

              <div className="overflow-hidden pb-1">
                <motion.h1
                  id="hero-title"
                  initial={{ opacity: 0, y: '38%' }}
                  animate={{ opacity: 1, y: '0%' }}
                  transition={{ duration: 0.95, delay: 0.34, ease: EASE_EDITORIAL }}
                  className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.08] text-[var(--text-primary)]"
                >
                  {profile.fullName}
                </motion.h1>
              </div>
            </div>

            {/* Mobile-only portrait positioned right after the name */}
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.95, delay: 0.44, ease: EASE_EDITORIAL }}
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

            {/* 3. Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.52, ease: EASE_EDITORIAL }}
              className="text-base sm:text-xl leading-relaxed text-[var(--text-secondary)] max-w-2xl"
            >
              {profile.tagline}
            </motion.p>

            {/* 4. Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.66, ease: EASE_EDITORIAL }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#proyectos"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[var(--accent-solid)] text-white hover:bg-[var(--accent-solid-hover)] transition-colors shadow-xs"
              >
                <span>Ver proyectos</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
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

            {/* 5. Precision animated divider + quick links */}
            <div className="pt-4 space-y-4">
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.78, ease: EASE_EDITORIAL }}
                className="h-px w-full bg-[var(--border-subtle)] origin-left"
              />

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.88, ease: EASE_EDITORIAL }}
                className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-secondary)]"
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
          </div>

          {/* Desktop portrait: calm, weighty editorial settle */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.05, delay: 0.38, ease: EASE_EDITORIAL }}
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
