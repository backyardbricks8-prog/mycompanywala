'use client';

import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function PageTransition({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.42, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GsapStaggerGrid({
  children,
  className = '',
  itemSelector = '[data-stagger-item]',
}: {
  children: React.ReactNode;
  className?: string;
  itemSelector?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const items = container.querySelectorAll(itemSelector);
      if (!items.length) return;

      gsap.fromTo(
        items,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: container,
            start: 'top 92%',
            once: true,
          },
        }
      );
    });

    ScrollTrigger.refresh();
    return () => mm.revert();
  }, [itemSelector]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

export function VerifiedCounter({
  target,
  suffix = '+',
}: {
  target: number;
  suffix?: string;
}) {
  const elRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const state = { value: 1 };
      gsap.to(state, {
        value: target,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 95%',
          once: true,
        },
        onUpdate: () => {
          if (el) {
            el.textContent = `${Math.round(state.value)}${suffix}`;
          }
        },
        onComplete: () => {
          if (el) {
            el.textContent = `${target}${suffix}`;
          }
        },
      });
    });

    return () => mm.revert();
  }, [target, suffix]);

  return (
    <span ref={elRef} className="tabular-nums">
      {target}
      {suffix}
    </span>
  );
}
