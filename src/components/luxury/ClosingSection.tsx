import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Share2 } from 'lucide-react';
import type { WeddingConfig } from '../../types/wedding';
import { RoyalDivider, WeddingMonogram } from './LuxuryOrnaments';

interface ClosingSectionProps {
  config: WeddingConfig;
  onShareWhatsApp: () => void;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({ config, onShareWhatsApp }) => {
  const { closing, couple } = config;
  const prefersReduced = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-luxury-border-subtle bg-luxury-bg py-24 text-luxury-text sm:py-32">
      {/* Subtle dusk architectural backdrop */}
      {closing.backgroundImage && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={closing.backgroundImage}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover opacity-20"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, var(--luxury-bg) 0%, rgba(0,0,0,0.45) 50%, var(--luxury-bg) 100%)',
            }}
          />
        </div>
      )}

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9 }}
          className="flex flex-col items-center"
        >
          <WeddingMonogram letters={couple.monogram} size="lg" />

          {closing.eyebrow && (
            <p className="mt-8 font-sans text-[11px] font-medium uppercase tracking-[0.34em] text-luxury-accent">
              {closing.eyebrow}
            </p>
          )}

          <h2 className="mt-3 font-serif text-3xl font-normal sm:text-5xl">
            {closing.heading}
          </h2>

          <p className="mt-5 max-w-xl font-serif text-lg italic leading-relaxed text-luxury-muted sm:text-xl">
            {closing.message}
          </p>

          <RoyalDivider className="my-8" />

          <p className="font-sans text-xs uppercase tracking-[0.26em] text-luxury-muted">
            {closing.familySignOff}
          </p>
          <p className="mt-3 font-script text-5xl text-luxury-text sm:text-6xl">
            {closing.coupleSignOff}
          </p>
          <p className="mt-4 font-sans text-[11px] uppercase tracking-[0.28em] text-luxury-accent">
            {closing.dateDisplay}
          </p>

          {couple.hashtag && (
            <p className="mt-2 font-serif text-sm italic text-luxury-muted">{couple.hashtag}</p>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onShareWhatsApp}
              className="inline-flex items-center gap-2 border border-luxury-border bg-luxury-surface/70 px-6 py-3 font-sans text-[11px] uppercase tracking-[0.24em] text-luxury-text transition-colors hover:border-luxury-accent hover:text-luxury-accent"
            >
              <Share2 className="h-3.5 w-3.5 text-luxury-accent" />
              <span>Share via WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 border border-luxury-border px-6 py-3 font-sans text-[11px] uppercase tracking-[0.24em] text-luxury-muted transition-colors hover:border-luxury-accent hover:text-luxury-accent"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
