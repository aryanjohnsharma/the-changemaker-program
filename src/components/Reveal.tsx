import type { CSSProperties, ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

interface RevealProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function Reveal({ children, className = '', style }: RevealProps) {
  const { ref, isInView } = useInView(0.08);
  return (
    <div
      ref={ref}
      className={`rv ${isInView ? 'is-visible' : ''} ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  );
}
