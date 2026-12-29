import { useEffect, useRef, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../../data/profile';
import type { Theme } from '../../hooks/useTheme';
import { ThemeToggle } from '../ui/ThemeToggle';

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'formacion', label: 'Formación' },
  { id: 'trayectoria', label: 'Trayectoria' },
  { id: 'contacto', label: 'Contacto' },
];

interface NavbarProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenCv: () => void;
}

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onOpenCv,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-[var(--bg-canvas)]/90 backdrop-blur-md border-b border-[var(--border-subtle)]'
            : 'bg-[var(--bg-canvas)]/70 backdrop-blur-sm border-b border-transparent'
        }`}
      >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand photo avatar + name */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-2.5 group"
          aria-label={`Inicio — ${profile.fullName}`}
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full overflow-hidden bg-white border border-[var(--border-strong)] group-hover:border-[var(--accent)] transition-colors shrink-0">
            <img
              src={profile.photo}
              alt={profile.fullName}
              width={36}
              height={36}
              className="w-full h-full object-cover object-top"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
              {profile.shortName}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              Software · Sistemas
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCv}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Hoja de vida</span>
          </button>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.18, ease: SMOOTH_EASE }}
                  className="inline-flex"
                >
                  <X className="w-4 h-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  transition={{ duration: 0.18, ease: SMOOTH_EASE }}
                  className="inline-flex"
                >
                  <Menu className="w-4 h-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile / tablet navigation drawer (smooth absolute overlay) */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.nav
            key="mobile-nav"
            id="mobile-nav-panel"
            aria-label="Navegación móvil"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.36, ease: SMOOTH_EASE }}
            className="lg:hidden absolute top-full left-0 right-0 z-40 overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xl"
          >
            <motion.div
              initial={{ y: -10 }}
              animate={{ y: 0 }}
              exit={{ y: -8 }}
              transition={{ duration: 0.36, ease: SMOOTH_EASE }}
              className="px-5 py-4 space-y-1"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="pt-2 mt-2 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCv();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-[var(--accent-solid)] text-white hover:bg-[var(--accent-solid-hover)] transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Ver o descargar CV (PDF)</span>
                </button>
              </div>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>

    {/* Backdrop outside <header> so backdrop-blur on <header> never traps fixed positioning */}
    <AnimatePresence initial={false}>
      {mobileOpen && (
        <motion.div
          key="mobile-backdrop"
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: SMOOTH_EASE }}
          className="no-print lg:hidden fixed inset-0 top-16 z-30 bg-black/30 backdrop-blur-[2px]"
        />
      )}
    </AnimatePresence>
    </>
  );
}
