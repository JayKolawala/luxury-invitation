import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { WeddingConfig } from '../../types/wedding';
import { OrnamentalCornerFrame, RoyalDivider } from './LuxuryOrnaments';

interface HeroSectionProps {
  config: WeddingConfig;
  revealed: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ config, revealed }) => {
  const { couple, hero } = config;
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.75], ['0%', '14%']);

  const showVideo = Boolean(hero.videoUrl && !videoFailed);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-luxury-bg text-luxury-text"
    >
      {/* Background Cinematic Media */}
      <motion.div
        style={prefersReduced ? undefined : { y: mediaY, scale: mediaScale }}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        {showVideo ? (
          <video
            src={hero.videoUrl}
            poster={hero.posterImage ?? hero.backgroundImage}
            autoPlay
            muted
            loop
            playsInline
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : !imageFailed ? (
          <img
            src={hero.backgroundImage}
            alt={`${couple.partner1First} and ${couple.partner2First}`}
            loading="eager"
            decoding="sync"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-luxury-primary via-luxury-bg to-luxury-secondary" />
        )}
      </motion.div>

      {/* Editorial Multi-Stop Vignette for Legibility across all Themes */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,14,12,0.58) 0%, rgba(10,14,12,0.34) 42%, rgba(10,14,12,0.82) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 52%, transparent 25%, rgba(8,10,9,0.52) 100%)',
        }}
        aria-hidden="true"
      />

      <OrnamentalCornerFrame className="opacity-75" />

      {/* Hero Foreground Content */}
      <motion.div
        style={prefersReduced ? undefined : { opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-20 pb-24 text-center text-[#F9F4EC]"
      >
        {hero.eyebrow && (
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={revealed ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="font-sans text-[11px] font-medium uppercase tracking-[0.34em] text-luxury-accent"
          >
            {hero.eyebrow}
          </motion.p>
        )}

        <div className="mt-6 overflow-hidden sm:mt-8">
          <motion.h1
            initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
            animate={revealed ? { y: '0%', opacity: 1 } : undefined}
            transition={{ duration: 1.15, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-script text-[4.1rem] leading-[0.95] text-[#FAF5EC] drop-shadow-sm sm:text-[6.2rem] md:text-[7.5rem]"
          >
            {couple.partner1First}
            <span className="mx-3 inline-block font-serif text-4xl italic text-luxury-accent sm:mx-5 sm:text-5xl md:text-6xl">
              &amp;
            </span>
            {couple.partner2First}
          </motion.h1>
        </div>

        {(couple.partner1Last || couple.partner2Last) && (
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={revealed ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="mt-3 font-crest text-xs uppercase tracking-[0.38em] text-[#EFE6D8]/85 sm:text-sm"
          >
            {[couple.partner1Last, couple.partner2Last].filter(Boolean).join('  ·  ')}
          </motion.p>
        )}

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scaleX: 0.6 }}
          animate={revealed ? { opacity: 1, scaleX: 1 } : undefined}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="mt-7 w-full max-w-xs"
        >
          <RoyalDivider />
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={revealed ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="mt-6 space-y-2"
        >
          <p className="font-serif text-2xl font-normal tracking-wide text-[#FAF5EC] sm:text-3xl">
            {couple.weddingDateDisplay}
          </p>
          <p className="font-sans text-xs uppercase tracking-[0.28em] text-luxury-accent">
            {couple.locationDisplay}
          </p>
        </motion.div>

        {hero.tagline && (
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={revealed ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, delay: 0.8 }}
            className="mt-7 max-w-xl font-serif text-base italic leading-relaxed text-[#EFE6D8]/85 sm:text-lg"
          >
            {hero.tagline}
          </motion.p>
        )}
      </motion.div>

      {/* Scroll Cue */}
      <motion.a
        href="#invitation"
        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
        animate={revealed ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.9, delay: 1.0 }}
        className="group absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[#FAF5EC]/80 transition-colors hover:text-luxury-accent focus:outline-none"
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.3em]">
          {hero.scrollLabel ?? 'Scroll to Unfold'}
        </span>
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4 text-luxury-accent" />
        </motion.span>
      </motion.a>
    </section>
  );
};
