import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Globe, Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface LiveSitePreviewProps {
  url: string;
  title: string;
  fallbackImage: string;
}

const VIRTUAL_WIDTH = 1440;
const VIRTUAL_HEIGHT = 900;

export function LiveSitePreview({
  url,
  title,
  fallbackImage,
}: LiveSitePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.65);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (collapsed) return;
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / VIRTUAL_WIDTH);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [collapsed]);

  const displayHost = url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-hidden shadow-xs">
      {/* Minimalist browser chrome bar */}
      <div
        className={`px-3.5 py-2.5 bg-[var(--bg-subtle)]/80 flex items-center justify-between gap-3 ${
          collapsed ? '' : 'border-b border-[var(--border-subtle)]'
        }`}
      >
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
        </div>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="min-w-0 flex-1 max-w-md px-3 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] transition-colors flex items-center justify-center gap-1.5 text-[11px] font-mono text-[var(--text-muted)] hover:text-[var(--accent)]"
        >
          <Globe className="w-3 h-3 text-[var(--teal)] shrink-0" />
          <span className="truncate">{displayHost}</span>
        </a>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--accent)] hover:underline"
          >
            <span className="hidden sm:inline">Abrir sitio</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() =>
              setCollapsed((prev) => {
                if (!prev) setIframeLoaded(false);
                return !prev;
              })
            }
            aria-expanded={!collapsed}
            aria-label={collapsed ? 'Expandir vista previa' : 'Contraer vista previa'}
            title={collapsed ? 'Expandir vista previa' : 'Contraer vista previa'}
            className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            {collapsed ? <Plus className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Collapsible 16:10 Live Preview Viewport */}
      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.div
            key="preview-body"
            initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir vista en vivo de ${title} (${displayHost}) en una nueva pestaña`}
              className="group block"
            >
              <div
                ref={containerRef}
                className="relative w-full aspect-[16/10] bg-white overflow-hidden"
              >
                {/* Instant real screenshot backdrop so there is never a blank flash */}
                <img
                  src={fallbackImage}
                  alt={`Vista previa de ${title}`}
                  width={1440}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-top block"
                />

                {/* Real live embedded site scaled smoothly to fit container */}
                <iframe
                  src={url}
                  title={`Vista previa en vivo de ${title}`}
                  loading="lazy"
                  tabIndex={-1}
                  onLoad={() => setIframeLoaded(true)}
                  style={{
                    width: `${VIRTUAL_WIDTH}px`,
                    height: `${VIRTUAL_HEIGHT}px`,
                    transform: `scale(${scale})`,
                    transformOrigin: 'top left',
                  }}
                  className={`absolute top-0 left-0 border-0 pointer-events-none transition-opacity duration-500 ${
                    iframeLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Clickable subtle hover overlay */}
                <div className="absolute inset-0 bg-[#0b0e13]/0 group-hover:bg-[#0b0e13]/25 transition-colors flex items-center justify-center">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--text-primary)] text-[var(--bg-canvas)] text-xs sm:text-sm font-semibold shadow-lg opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                    <span>Visitar {displayHost}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
