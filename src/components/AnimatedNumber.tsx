import { useEffect, useState } from 'react';

interface AnimatedNumberProps {
  value: string;
  durationMs?: number;
}

export function AnimatedNumber({ value, durationMs = 900 }: AnimatedNumberProps) {
  const match = value.match(/^(\d+)(.*)$/);
  const numericTarget = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : '';

  const [displayNum, setDisplayNum] = useState<number>(numericTarget ?? 0);

  useEffect(() => {
    if (numericTarget === null) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayNum(numericTarget);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = Math.max(0, now - start);
      const progress = Math.min(Math.max(elapsed / durationMs, 0), 1);
      // easeOutExpo curve for crisp settle
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplayNum(Math.round(numericTarget * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    setDisplayNum(0);
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [numericTarget, durationMs]);

  if (numericTarget === null) return <>{value}</>;
  return (
    <>
      {displayNum}
      {suffix}
    </>
  );
}
