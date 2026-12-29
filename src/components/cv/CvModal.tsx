import { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../../data/profile';

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cv-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: SMOOTH_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-[3px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key="cv-dialog"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.36, ease: SMOOTH_EASE }}
            className="relative w-full max-w-5xl sm:h-[88vh] flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl"
          >
        {/* Modal toolbar */}
        <div className="px-4 sm:px-5 py-3.5 rounded-t-2xl border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex p-1.5 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] shrink-0">
              <FileText className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2
                id="cv-modal-title"
                className="font-display text-sm sm:text-base font-semibold text-[var(--text-primary)] truncate"
              >
                Hoja de Vida — {profile.fullName}
              </h2>
              <p className="font-mono text-[11px] text-[var(--text-muted)] truncate">
                Documento oficial en PDF · 2 páginas
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={profile.links.cvPdf}
              download="HV_Roberto_Carlos_Castillo_Perez.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[var(--accent-solid)] text-white hover:bg-[var(--accent-solid-hover)] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Descargar PDF</span>
            </a>

            <a
              href={profile.links.cvPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Abrir en pestaña</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar vista previa de hoja de vida"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile-friendly native PDF action view (avoids empty gray PDF iframes on Android/iOS) */}
        <div className="sm:hidden p-6 rounded-b-2xl space-y-5 text-center">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] flex items-center justify-center">
            <FileText className="w-7 h-7" />
          </div>

          <div className="space-y-1.5">
            <p className="font-display text-base font-semibold text-[var(--text-primary)]">
              Hoja de Vida en PDF
            </p>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Ábrelo directamente con el visor nativo de tu celular o descárgalo para revisarlo
              cuando quieras.
            </p>
            <p className="font-mono text-[11px] text-[var(--text-muted)] pt-1">
              HV_Roberto_Carlos_Castillo_Perez.pdf
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <a
              href={profile.links.cvPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-[var(--accent-solid)] text-white hover:bg-[var(--accent-solid-hover)] transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Abrir PDF en el celular</span>
            </a>
            <a
              href={profile.links.cvPdf}
              download="HV_Roberto_Carlos_Castillo_Perez.pdf"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Descargar PDF</span>
            </a>
          </div>
        </div>

        {/* Desktop embedded real PDF viewer */}
        <div className="hidden sm:block flex-1 bg-[#e5e7eb] dark:bg-[#11151d] relative">
          <iframe
            src={`${profile.links.cvPdf}#view=FitH`}
            title={`Hoja de vida en PDF de ${profile.fullName}`}
            className="w-full h-full border-0 block"
          />
        </div>

        {/* Desktop fallback helper bar */}
        <div className="hidden sm:flex px-5 py-2.5 rounded-b-2xl border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span>
            ¿Tu navegador no previsualiza PDFs embebidos? Usa los botones superiores para abrirlo o
            descargarlo.
          </span>
          <a
            href={profile.links.cvPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[var(--accent)] hover:underline"
          >
            HV_Roberto_Carlos_Castillo_Perez.pdf
          </a>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
