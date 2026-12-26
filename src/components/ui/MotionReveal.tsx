import type { ReactNode } from 'react';

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Contenedor neutro para el resto de secciones:
 * mantiene la animación de entrada exclusivamente en el Hero.
 */
export function MotionReveal({ children, className }: MotionRevealProps) {
  return <div className={className}>{children}</div>;
}
