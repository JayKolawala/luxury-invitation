import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { WeddingConfig } from '../../types/wedding';
import { RoyalDivider } from './LuxuryOrnaments';

interface CountdownSectionProps {
  config: WeddingConfig;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

function calculateRemaining(targetISO: string): TimeRemaining {
  const targetMs = new Date(targetISO).getTime();
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, completed: false };
}

const CounterUnit: React.FC<{ value: number; label: string }> = ({ value, label }) => {
  const prefersReduced = useReducedMotion();
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="relative flex flex-col items-center border border-luxury-border bg-luxury-surface/70 px-4 py-6 backdrop-blur-sm sm:px-8 sm:py-8">
      <div className="relative h-14 overflow-hidden sm:h-20">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={prefersReduced ? false : { y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReduced ? undefined : { y: -18, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="block font-serif text-5xl font-light tabular-nums leading-none text-luxury-text sm:text-7xl"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-3 font-sans text-[10px] font-medium uppercase tracking-[0.32em] text-luxury-accent sm:text-[11px]">
        {label}
      </span>
    </div>
  );
};

export const CountdownSection: React.FC<CountdownSectionProps> = ({ config }) => {
  const { countdown, couple } = config;
  const prefersReduced = useReducedMotion();
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    calculateRemaining(couple.weddingDateISO)
  );

  useEffect(() => {
    setRemaining(calculateRemaining(couple.weddingDateISO));
    const interval = window.setInterval(() => {
      setRemaining(calculateRemaining(couple.weddingDateISO));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [couple.weddingDateISO]);

  return (
    <section
      id="countdown"
      className="relative overflow-hidden border-y border-luxury-border bg-luxury-primary py-24 text-luxury-contrastOnPrimary sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at center, var(--luxury-secondary) 0%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
        >
          {countdown.eyebrow && (
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.34em] text-luxury-accent">
              {countdown.eyebrow}
            </p>
          )}
          <h2 className="mt-3 font-serif text-3xl font-normal sm:text-5xl">
            {remaining.completed ? countdown.completedHeading : countdown.heading}
          </h2>
          <RoyalDivider className="my-7" />
        </motion.div>

        {remaining.completed ? (
          <p className="mx-auto max-w-xl font-serif text-xl italic leading-relaxed opacity-90">
            {countdown.completedMessage}
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            <CounterUnit value={remaining.days} label="Days" />
            <CounterUnit value={remaining.hours} label="Hours" />
            <CounterUnit value={remaining.minutes} label="Minutes" />
            <CounterUnit value={remaining.seconds} label="Seconds" />
          </div>
        )}

        <p className="mt-8 font-sans text-xs uppercase tracking-[0.28em] text-luxury-accent/90">
          {couple.weddingDateDisplay} · {couple.locationDisplay}
        </p>
      </div>
    </section>
  );
};
