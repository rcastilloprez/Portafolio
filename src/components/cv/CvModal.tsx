import { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { profile } from '../../data/profile';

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

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl h-[88vh] flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl">
        {/* Modal toolbar */}
        <div className="px-4 sm:px-5 py-3.5 rounded-t-2xl border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="hidden sm:inline-flex p-1.5 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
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

          <div className="flex items-center gap-2">
            <a
              href={profile.links.cvPdf}
              download="HV_Roberto_Carlos_Castillo_Perez.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[var(--accent-solid)] text-white hover:bg-[var(--accent-solid-hover)] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Descargar PDF</span>
            </a>

            <a
              href={profile.links.cvPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Abrir en pestaña</span>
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

        {/* Embedded real PDF viewer */}
        <div className="flex-1 bg-[#e5e7eb] dark:bg-[#11151d] relative">
          <iframe
            src={`${profile.links.cvPdf}#view=FitH`}
            title={`Hoja de vida en PDF de ${profile.fullName}`}
            className="w-full h-full border-0 block"
          />
        </div>

        {/* Mobile / fallback helper bar */}
        <div className="px-4 sm:px-5 py-2.5 rounded-b-2xl border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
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
      </div>
    </div>
  );
}
