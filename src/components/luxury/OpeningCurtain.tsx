import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import type { WeddingConfig } from '../../types/wedding';
import { OrnamentalCornerFrame, WeddingMonogram } from './LuxuryOrnaments';

interface OpeningCurtainProps {
  isOpen: boolean;
  config: WeddingConfig;
  guestName?: string | null;
  playAudioOnEnter: boolean;
  hasAudio: boolean;
  onToggleAudioPreference: () => void;
  onEnter: () => void;
}

export const OpeningCurtain: React.FC<OpeningCurtainProps> = ({
  isOpen,
  config,
  guestName,
  playAudioOnEnter,
  hasAudio,
  onToggleAudioPreference,
  onEnter,
}) => {
  const prefersReduced = useReducedMotion();
  const { couple, opening } = config;

  if (!opening?.enabled) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Entrance"
          initial={{ opacity: 1 }}
          exit={
            prefersReduced
              ? { opacity: 0, transition: { duration: 0.35 } }
              : {
                  opacity: 0,
                  clipPath: 'inset(0% 0% 100% 0%)',
                  transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] },
                }
          }
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-luxury-bg px-6 py-12 text-luxury-text"
        >
          {/* Ambient radial glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, var(--luxury-accent-soft) 0%, transparent 62%)',
            }}
            aria-hidden="true"
          />
          <div className="luxury-grain pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

          <OrnamentalCornerFrame />

          <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
            {opening.eyebrow && (
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="font-sans text-[11px] font-medium uppercase tracking-[0.34em] text-luxury-accent"
              >
                {opening.eyebrow}
              </motion.p>
            )}

            <div className="mt-6 sm:mt-8">
              <WeddingMonogram letters={couple.monogram} size="lg" />
            </div>

            {guestName && (
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45 }}
                className="mt-6 font-serif text-lg italic text-luxury-accent sm:text-xl"
              >
                {opening.personalizedPrefix ? `${opening.personalizedPrefix} ` : 'Welcoming '}
                <span className="not-italic font-medium text-luxury-text">{guestName}</span>
              </motion.p>
            )}

            {/* Masked couple names */}
            <div className="mt-6 overflow-hidden">
              <motion.h1
                initial={prefersReduced ? false : { y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 1.0, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-script text-5xl leading-tight text-luxury-text sm:text-7xl md:text-8xl"
              >
                {couple.partner1First}{' '}
                <span className="font-serif text-3xl italic text-luxury-accent sm:text-5xl">&amp;</span>{' '}
                {couple.partner2First}
              </motion.h1>
            </div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.72 }}
              className="mt-4 max-w-md font-serif text-base italic leading-relaxed text-luxury-muted sm:text-lg"
            >
              {opening.greeting}
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.88 }}
              className="mt-3 font-sans text-[11px] uppercase tracking-[0.28em] text-luxury-accent/90"
            >
              {couple.weddingDateDisplay} · {couple.locationDisplay}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 1.0 }}
              className="mt-9 flex flex-col items-center gap-4"
            >
              <button
                type="button"
                onClick={onEnter}
                className="group relative inline-flex items-center gap-3 overflow-hidden border border-luxury-accent/70 bg-luxury-primary/80 px-9 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.28em] text-luxury-contrastOnPrimary transition-all duration-500 hover:border-luxury-accent hover:bg-luxury-accent hover:text-luxury-contrastOnAccent focus:outline-none focus-visible:ring-2 focus-visible:ring-luxury-accent"
              >
                <span className="relative z-10">{opening.enterLabel ?? 'Enter Invitation'}</span>
                <span
                  className="relative z-10 inline-block transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </button>

              {hasAudio && (
                <button
                  type="button"
                  onClick={onToggleAudioPreference}
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-sans text-[11px] uppercase tracking-[0.2em] text-luxury-muted transition-colors hover:text-luxury-accent focus:outline-none focus-visible:ring-1 focus-visible:ring-luxury-accent"
                >
                  {playAudioOnEnter ? (
                    <>
                      <Volume2 className="h-3.5 w-3.5 text-luxury-accent" />
                      <span>Enter with Music</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="h-3.5 w-3.5" />
                      <span>Silent Entrance</span>
                    </>
                  )}
                </button>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
