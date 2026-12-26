import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Globe, Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface LiveSitePreviewProps {
  url: string;
  title: string;
  fallbackImage: string;
  mobileFallbackImage?: string;
}

interface NetworkInfo {
  saveData?: boolean;
}

const DESKTOP_W = 1440;
const DESKTOP_H = 900;
const MOBILE_W = 500;
const MOBILE_H = 660;
const MOBILE_BREAKPOINT = 560;
const MOUNT_DELAY_MS = 450;
const UNMOUNT_GRACE_MS = 1800;

function isDataSaverEnabled(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & { connection?: NetworkInfo };
  return Boolean(nav.connection?.saveData);
}

export function LiveSitePreview({
  url,
  title,
  fallbackImage,
  mobileFallbackImage,
}: LiveSitePreviewProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(960);
  const [mountIframe, setMountIframe] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [saveData] = useState<boolean>(isDataSaverEnabled);
  const prefersReducedMotion = useReducedMotion();

  // Intent-debounced viewport mount (450ms) + grace unmount (1800ms)
  useEffect(() => {
    if (collapsed || saveData) {
      setMountIframe(false);
      setIframeLoaded(false);
      return;
    }

    const target = wrapperRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;

    let mountTimer: number | null = null;
    let unmountTimer: number | null = null;

    const clearTimers = () => {
      if (mountTimer !== null) {
        window.clearTimeout(mountTimer);
        mountTimer = null;
      }
      if (unmountTimer !== null) {
        window.clearTimeout(unmountTimer);
        unmountTimer = null;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (unmountTimer !== null) {
            window.clearTimeout(unmountTimer);
            unmountTimer = null;
          }
          if (mountTimer === null) {
            mountTimer = window.setTimeout(() => {
              mountTimer = null;
              setMountIframe(true);
            }, MOUNT_DELAY_MS);
          }
        } else {
          if (mountTimer !== null) {
            window.clearTimeout(mountTimer);
            mountTimer = null;
          }
          if (unmountTimer === null) {
            unmountTimer = window.setTimeout(() => {
              unmountTimer = null;
              setMountIframe(false);
              setIframeLoaded(false);
            }, UNMOUNT_GRACE_MS);
          }
        }
      },
      { rootMargin: '40px 0px', threshold: 0.15 }
    );

    observer.observe(target);
    return () => {
      clearTimers();
      observer.disconnect();
    };
  }, [collapsed, saveData]);

  // Keep virtual viewport scale crisp on resize
  useEffect(() => {
    if (collapsed) return;
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      if (el.clientWidth > 0) {
        setContainerWidth(el.clientWidth);
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [collapsed]);

  const isMobilePreview = containerWidth < MOBILE_BREAKPOINT;
  const virtualW = isMobilePreview ? MOBILE_W : DESKTOP_W;
  const virtualH = isMobilePreview ? MOBILE_H : DESKTOP_H;
  const scale = containerWidth / virtualW;
  const activeFallback =
    isMobilePreview && mobileFallbackImage ? mobileFallbackImage : fallbackImage;

  const shouldRenderIframe = mountIframe && !collapsed && !saveData;
  const displayHost = url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div
      ref={wrapperRef}
      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-hidden shadow-xs"
    >
      {/* Minimalist preview bar */}
      <div
        className={`px-3 sm:px-3.5 py-2.5 bg-[var(--bg-subtle)]/80 flex items-center justify-between gap-2.5 sm:gap-3 ${
          collapsed ? '' : 'border-b border-[var(--border-subtle)]'
        }`}
      >
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="min-w-0 flex-1 max-w-md px-2.5 sm:px-3 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] transition-colors flex items-center gap-1.5 text-[11px] font-mono text-[var(--text-muted)] hover:text-[var(--accent)]"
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
            <span>Abrir</span>
            <span className="hidden sm:inline">sitio</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() =>
              setCollapsed((prev) => {
                if (!prev) {
                  setMountIframe(false);
                  setIframeLoaded(false);
                }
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

      {/* Collapsible adaptive live preview viewport */}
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
                className="relative w-full aspect-[25/33] sm:aspect-[16/10] bg-white overflow-hidden"
              >
                {/* Instant lightweight real screenshot backdrop */}
                <img
                  src={activeFallback}
                  alt={`Vista previa de ${title}`}
                  width={virtualW}
                  height={virtualH}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-top block"
                />

                {/* Live embedded site mounted after 450ms intent delay (skipped on saveData) */}
                {shouldRenderIframe && (
                  <iframe
                    src={url}
                    title={`Vista previa en vivo de ${title}`}
                    sandbox="allow-scripts allow-same-origin"
                    referrerPolicy="no-referrer"
                    tabIndex={-1}
                    onLoad={() => setIframeLoaded(true)}
                    style={{
                      width: `${virtualW}px`,
                      height: `${virtualH}px`,
                      transform: `scale(${scale})`,
                      transformOrigin: 'top left',
                    }}
                    className={`absolute top-0 left-0 border-0 pointer-events-none transition-opacity duration-500 ${
                      iframeLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                )}

                {/* Clickable hover overlay on desktop + subtle tap cue on mobile */}
                <div className="absolute inset-0 bg-[#0b0e13]/0 group-hover:bg-[#0b0e13]/25 transition-colors flex items-end justify-end p-3 sm:items-center sm:justify-center sm:p-0">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[var(--text-primary)]/90 sm:bg-[var(--text-primary)] text-[var(--bg-canvas)] text-xs sm:text-sm font-semibold shadow-lg opacity-95 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all">
                    <span>Visitar sitio</span>
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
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
