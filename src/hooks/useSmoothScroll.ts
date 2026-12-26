import { useEffect } from 'react';

const HEADER_OFFSET = 64;

// Velvety ease-in-out curve for calm acceleration and soft landing
function easeInOutQuart(t: number): number {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

let cancelActiveScroll: (() => void) | null = null;
let programmaticScrollTargetId: string | null = null;

export function getProgrammaticScrollTargetId(): string | null {
  return programmaticScrollTargetId;
}

function computeTargetY(target: HTMLElement): number {
  if (target.id === 'inicio') return 0;
  const currentScroll = window.scrollY || document.documentElement.scrollTop;
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  return Math.min(
    maxScroll,
    Math.max(0, target.getBoundingClientRect().top + currentScroll - HEADER_OFFSET)
  );
}

export function smoothScrollToElement(target: HTMLElement | null) {
  if (!target) return;

  if (cancelActiveScroll) {
    cancelActiveScroll();
    cancelActiveScroll = null;
  }

  programmaticScrollTargetId = target.id || null;
  window.dispatchEvent(
    new CustomEvent('portfolio:navigate', { detail: { id: target.id } })
  );

  const startY = window.scrollY || document.documentElement.scrollTop;
  const initialTargetY = computeTargetY(target);
  const initialDistance = initialTargetY - startY;

  if (Math.abs(initialDistance) < 2) {
    programmaticScrollTargetId = null;
    window.dispatchEvent(new CustomEvent('portfolio:scroll-end'));
    return;
  }

  // Calm, smooth duration scaling with distance (850ms to 1350ms)
  const duration = Math.min(1350, Math.max(850, Math.abs(initialDistance) * 0.52));
  const startTime = performance.now();

  let rafId = 0;

  const cleanup = () => {
    window.removeEventListener('wheel', cancel);
    window.removeEventListener('touchstart', cancel);
    window.removeEventListener('keydown', cancel);
    if (cancelActiveScroll === cancel) {
      cancelActiveScroll = null;
    }
    programmaticScrollTargetId = null;
    window.dispatchEvent(new CustomEvent('portfolio:scroll-end'));
  };

  const cancel = () => {
    cancelAnimationFrame(rafId);
    cleanup();
  };

  cancelActiveScroll = cancel;

  window.addEventListener('wheel', cancel, { passive: true });
  window.addEventListener('touchstart', cancel, { passive: true });
  window.addEventListener('keydown', cancel, { passive: true });

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutQuart(progress);
    const liveTargetY = computeTargetY(target);
    const nextY = startY + (liveTargetY - startY) * eased;

    window.scrollTo({ top: nextY, left: 0, behavior: 'instant' as ScrollBehavior });

    if (progress < 1) {
      rafId = requestAnimationFrame(step);
    } else {
      cleanup();
    }
  };

  rafId = requestAnimationFrame(step);
}

export function useSmoothScroll() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const id = href.slice(1);
      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      smoothScrollToElement(target);

      // Keep the URL clean during in-page navigation so reloads preserve scroll position
      if (window.location.hash) {
        window.history.replaceState(
          null,
          '',
          window.location.pathname + window.location.search
        );
      }
    };

    document.addEventListener('click', handleClick, { capture: true });
    return () => {
      document.removeEventListener('click', handleClick, { capture: true });
      cancelActiveScroll?.();
    };
  }, []);
}
