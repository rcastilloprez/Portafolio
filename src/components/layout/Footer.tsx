import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../../data/profile';
import { NAV_ITEMS } from './Navbar';

interface FooterProps {
  onOpenCv: () => void;
}

export function Footer({ onOpenCv }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[var(--border-subtle)]">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full overflow-hidden bg-white border border-[var(--border-strong)] shrink-0">
                <img
                  src={profile.photo}
                  alt={profile.fullName}
                  width={36}
                  height={36}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </span>
              <span className="font-display font-semibold text-base text-[var(--text-primary)]">
                {profile.fullName}
              </span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
              {profile.roleTitle} · {profile.location}.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-3">
              Mapa del sitio
            </p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  Hoja de vida (PDF)
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-3">
                Perfiles y contacto
              </p>
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Enviar correo electrónico"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Perfil de GitHub"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Perfil de LinkedIn"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            <a
              href="#inicio"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors w-fit"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Volver arriba</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <p>© {year} {profile.fullName}. Información académica y técnica verificada.</p>
          <p className="font-mono">React · TypeScript · Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
