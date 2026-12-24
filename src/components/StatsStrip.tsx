import { useEffect, useRef, useState } from 'react';

type StatConfigItem = {
  id: string;
  /** Numeric target for count-up animation; null for static text items. */
  value: number | null;
  text?: string;
  suffix?: string;
  label: string;
};

// Keep all numbers in one config array here so they are easy to update.
const STATS_CONFIG: StatConfigItem[] = [
  { id: 'experience', value: 20, suffix: '+', label: 'Years of Experience' },
  { id: 'kitchens', value: 150, suffix: '+', label: 'Kitchens Installed' },
  { id: 'clients', value: 100, suffix: '+', label: 'Happy Clients' },
  { id: 'delivery', value: null, text: 'Pan India', label: 'Delivery' },
];

const DURATION_MS = 1200;

export default function StatsStrip() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [hasEntered, setHasEntered] = useState(
    () => prefersReducedMotion || typeof IntersectionObserver === 'undefined'
  );
  const [counts, setCounts] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const item of STATS_CONFIG) {
      if (item.value !== null) initial[item.id] = prefersReducedMotion ? item.value : 0;
    }
    return initial;
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasEntered) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEntered]);

  useEffect(() => {
    if (!hasEntered || prefersReducedMotion) return;

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      const nextCounts: Record<string, number> = {};
      for (const item of STATS_CONFIG) {
        if (item.value !== null) {
          nextCounts[item.id] = Math.round(eased * item.value);
        }
      }
      setCounts(nextCounts);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [hasEntered, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Key company statistics"
      className="bg-[#08386E] text-white py-10 sm:py-12 border-y border-white/10"
    >
      <div className="container-custom">
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
          {STATS_CONFIG.map((item) => {
            const numericValue = prefersReducedMotion ? item.value : (counts[item.id] ?? 0);
            const displayValue =
              item.value !== null
                ? `${numericValue}${item.suffix ?? ''}`
                : `${item.text ?? ''}${item.suffix ?? ''}`;

            return (
              <div
                key={item.id}
                className="flex flex-col items-center justify-center px-4 py-3 rounded-lg bg-white/[0.04] border border-white/10"
              >
                <dd className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
                  {displayValue}
                </dd>
                <dt className="mt-1.5 text-sm sm:text-base font-medium text-white/85">
                  {item.label}
                </dt>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
