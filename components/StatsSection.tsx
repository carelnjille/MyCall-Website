'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { statsData, type StatItem } from '@/content/stats';

function AnimatedStatRow({ stat }: { stat: StatItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(stat.value);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;

    let frameId = 0;
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(stat.value * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, prefersReducedMotion, stat.value]);

  const formattedNumber = displayValue.toLocaleString('fr-CA');

  return (
    <div
      ref={ref}
      className="py-8 sm:py-10 border-b border-black/10 last:border-b-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3 sm:gap-10"
    >
      <div className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight tabular-nums text-[#0B0B0F] shrink-0">
        <span>{formattedNumber}</span>
        <span className="text-[#FF5A36] ml-0.5">{stat.suffix}</span>
      </div>

      <div className="sm:max-w-xl">
        <h3 className="text-xl sm:text-2xl font-bold text-[#0B0B0F] tracking-tight">
          {stat.title}
        </h3>
        <p className="mt-1.5 text-sm sm:text-base text-[#6B7280] leading-relaxed">
          {stat.description}
        </p>
      </div>
    </div>
  );
}

export function StatsSection() {
  return (
    <section aria-label="Chiffres clés" className="py-16 sm:py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col">
          {statsData.map((stat) => (
            <AnimatedStatRow key={stat.id} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
