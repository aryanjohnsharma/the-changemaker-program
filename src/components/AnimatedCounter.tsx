import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  target: number;
  durationMs?: number;
}

export function AnimatedCounter({ target, durationMs = 1600 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(() => {
    if (typeof window !== 'undefined') {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      return reduced ? target : 0;
    }
    return target;
  });
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || hasAnimatedRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setValue(target);
      hasAnimatedRef.current = true;
      return;
    }

    let rafId = 0;

    const startCount = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      setValue(0);
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        // Smooth easeOutQuart so numbers accelerate quickly and settle crisply
        const eased = 1 - Math.pow(1 - progress, 4);
        const nextVal = Math.round(eased * target);
        setValue(nextVal);

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setValue(target);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startCount();
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, durationMs]);

  return (
    <span ref={ref} className="counter-value">
      {value}
    </span>
  );
}
