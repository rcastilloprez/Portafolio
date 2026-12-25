import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Globe } from 'lucide-react';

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

  useEffect(() => {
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
  }, []);

  const displayHost = url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Abrir vista en vivo de ${title} (${displayHost}) en una nueva pestaña`}
      className="group block rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-hidden hover:border-[var(--accent)] transition-colors shadow-xs"
    >
      {/* Minimalist browser chrome bar */}
      <div className="px-3.5 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/80 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)] group-hover:bg-red-400/80 transition-colors" />
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)] group-hover:bg-amber-400/80 transition-colors" />
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)] group-hover:bg-emerald-400/80 transition-colors" />
        </div>

        <div className="min-w-0 flex-1 max-w-md px-3 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-center gap-1.5 text-[11px] font-mono text-[var(--text-muted)]">
          <Globe className="w-3 h-3 text-[var(--teal)] shrink-0" />
          <span className="truncate">{displayHost}</span>
        </div>

        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--accent)] shrink-0">
          <span className="hidden sm:inline">Abrir sitio</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      {/* 16:10 Live Preview Viewport */}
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
  );
}
