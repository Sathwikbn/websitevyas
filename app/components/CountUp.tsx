'use client';
import { useState, useEffect, useRef } from 'react';

interface Props {
  target: number;
  duration?: number;
  formatter?: (n: number) => string;
}

export default function CountUp({ target, duration = 1400, formatter = n => n.toLocaleString() }: Props) {
  const [count, setCount] = useState(0);
  const spanRef = useRef<HTMLSpanElement>(null);
  const ran = useRef(false);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !ran.current) {
        ran.current = true;
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setCount(Math.round(eased * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.3 });

    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);

  return <span ref={spanRef}>{formatter(count)}</span>;
}
