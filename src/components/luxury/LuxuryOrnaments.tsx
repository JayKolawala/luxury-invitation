import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLuxuryTheme } from '../../themes/ThemeProvider';
import type { OrnamentStyle } from '../../types/wedding';

interface MonogramProps {
  letters: string;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  className?: string;
}

export const WeddingMonogram: React.FC<MonogramProps> = ({
  letters,
  size = 'md',
  animated = true,
  className = '',
}) => {
  const { ornamentStyle } = useLuxuryTheme();
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animated && !prefersReduced;

  const dims =
    size === 'lg' ? 'w-32 h-32 sm:w-40 sm:h-40' : size === 'sm' ? 'w-11 h-11' : 'w-20 h-20';
  const textClass =
    size === 'lg'
      ? 'text-xl sm:text-2xl tracking-[0.2em]'
      : size === 'sm'
      ? 'text-[10px] tracking-[0.14em]'
      : 'text-sm tracking-[0.18em]';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${dims} ${className}`}
      aria-label={`Wedding monogram ${letters}`}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="absolute inset-0 h-full w-full text-luxury-accent"
        aria-hidden="true"
      >
        {/* Outer crest ring */}
        <motion.circle
          cx="60"
          cy="60"
          r="54"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.65"
          strokeDasharray="340"
          initial={shouldAnimate ? { strokeDashoffset: 340, opacity: 0 } : false}
          animate={{ strokeDashoffset: 0, opacity: 0.65 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Inner ornament depending on active theme style */}
        {ornamentStyle === 'art-deco-filigree' ? (
          <motion.polygon
            points="60,10 110,60 60,110 10,60"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeOpacity="0.55"
            strokeDasharray="285"
            initial={shouldAnimate ? { strokeDashoffset: 285, opacity: 0 } : false}
            animate={{ strokeDashoffset: 0, opacity: 0.55 }}
            transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
        ) : ornamentStyle === 'mughal-arch' || ornamentStyle === 'royal-jaali' ? (
          <motion.path
            d="M60 12 C76 24, 96 34, 96 62 C96 86, 78 104, 60 108 C42 104, 24 86, 24 62 C24 34, 44 24, 60 12 Z"
            stroke="currentColor"
            strokeWidth="0.85"
            strokeOpacity="0.6"
            strokeDasharray="280"
            initial={shouldAnimate ? { strokeDashoffset: 280, opacity: 0 } : false}
            animate={{ strokeDashoffset: 0, opacity: 0.6 }}
            transition={{ duration: 1.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
        ) : ornamentStyle === 'heritage-mandala' ? (
          <motion.circle
            cx="60"
            cy="60"
            r="44"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="3 3"
            strokeOpacity="0.65"
            initial={shouldAnimate ? { rotate: -30, opacity: 0 } : false}
            animate={{ rotate: 0, opacity: 0.65 }}
            transition={{ duration: 1.4, delay: 0.2 }}
          />
        ) : (
          <motion.circle
            cx="60"
            cy="60"
            r="46"
            stroke="currentColor"
            strokeWidth="0.65"
            strokeOpacity="0.45"
            strokeDasharray="290"
            initial={shouldAnimate ? { strokeDashoffset: 290, opacity: 0 } : false}
            animate={{ strokeDashoffset: 0, opacity: 0.45 }}
            transition={{ duration: 1.4, delay: 0.2 }}
          />
        )}
        {/* Cardinal diamond accents */}
        <circle cx="60" cy="6" r="1.6" fill="currentColor" opacity="0.85" />
        <circle cx="60" cy="114" r="1.6" fill="currentColor" opacity="0.85" />
        <circle cx="6" cy="60" r="1.6" fill="currentColor" opacity="0.85" />
        <circle cx="114" cy="60" r="1.6" fill="currentColor" opacity="0.85" />
      </svg>

      <motion.span
        className={`relative font-crest font-medium text-luxury-accent ${textClass}`}
        initial={shouldAnimate ? { opacity: 0, scale: 0.92 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.45 }}
      >
        {letters}
      </motion.span>
    </div>
  );
};

interface HeaderCrestSealProps {
  monogram: string;
  className?: string;
}

/**
 * Miniature royal crest seal crafted specifically for the fixed header bar,
 * adapting its inner geometry to the active luxury theme ornament style.
 */
export const HeaderCrestSeal: React.FC<HeaderCrestSealProps> = ({
  monogram,
  className = '',
}) => {
  const { ornamentStyle } = useLuxuryTheme();
  const match = monogram.trim().match(/^([^\s&]+)\s*&\s*([^\s&]+)$/);

  return (
    <span
      className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-luxury-accent/[0.08] text-luxury-accent transition-transform duration-500 ease-out group-hover:scale-105 ${className}`}
      aria-hidden="true"
    >
      {/* Subtle radial sheen on hover */}
      <span className="pointer-events-none absolute inset-1 rounded-full bg-luxury-accent/10 opacity-0 blur-[2px] transition-opacity duration-500 group-hover:opacity-100" />

      <svg viewBox="0 0 48 48" fill="none" className="absolute inset-0 h-full w-full">
        {/* Outer fine seal ring */}
        <circle
          cx="24"
          cy="24"
          r="22"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.72"
        />
        {/* Delicate beaded inner halo */}
        <circle
          cx="24"
          cy="24"
          r="19.2"
          stroke="currentColor"
          strokeWidth="0.55"
          strokeOpacity="0.35"
          strokeDasharray="1.5 2.5"
        />

        {/* Theme-matched inner frame */}
        {ornamentStyle === 'art-deco-filigree' ? (
          <polygon
            points="24,4.5 43.5,24 24,43.5 4.5,24"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeOpacity="0.42"
            className="origin-center transition-transform duration-700 group-hover:rotate-45"
          />
        ) : ornamentStyle === 'mughal-arch' || ornamentStyle === 'royal-jaali' ? (
          <path
            d="M24 5.5 C30.5 10.5, 38.5 14.5, 38.5 25 C38.5 34.5, 31.5 40.5, 24 42.5 C16.5 40.5, 9.5 34.5, 9.5 25 C9.5 14.5, 17.5 10.5, 24 5.5 Z"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeOpacity="0.45"
          />
        ) : (
          <circle
            cx="24"
            cy="24"
            r="16.8"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeOpacity="0.38"
          />
        )}

        {/* Cardinal diamond jewel accents */}
        <polygon points="24,1 25.3,2.5 24,4 22.7,2.5" fill="currentColor" opacity="0.9" />
        <polygon points="24,44 25.3,45.5 24,47 22.7,45.5" fill="currentColor" opacity="0.9" />
        <polygon points="1,24 2.5,22.7 4,24 2.5,25.3" fill="currentColor" opacity="0.9" />
        <polygon points="44,24 45.5,22.7 47,24 45.5,25.3" fill="currentColor" opacity="0.9" />
      </svg>

      {match ? (
        <span className="relative flex h-6 w-6 items-center justify-center select-none leading-none">
          <span className="absolute left-[2px] top-[1px] font-crest text-[11px] font-semibold tracking-normal">
            {match[1]}
          </span>
          <span className="font-serif text-[10px] italic text-luxury-accent/80">&amp;</span>
          <span className="absolute bottom-[1px] right-[2px] font-crest text-[11px] font-semibold tracking-normal">
            {match[2]}
          </span>
        </span>
      ) : (
        <span className="relative select-none font-crest text-[10px] font-semibold tracking-[0.1em]">
          {monogram}
        </span>
      )}
    </span>
  );
};

interface RoyalDividerProps {
  className?: string;
  tone?: 'theme' | 'light';
}

export const RoyalDivider: React.FC<RoyalDividerProps> = ({
  className = '',
  tone = 'theme',
}) => {
  const { ornamentStyle } = useLuxuryTheme();
  const accentColor = tone === 'light' ? 'text-luxury-accent opacity-80' : 'text-luxury-accent';

  return (
    <div
      className={`flex items-center justify-center gap-4 w-full max-w-md mx-auto ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-luxury-accent/45" />
      <OrnamentGlyph style={ornamentStyle} className={`w-6 h-6 shrink-0 ${accentColor}`} />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-luxury-accent/45" />
    </div>
  );
};

const OrnamentGlyph: React.FC<{ style: OrnamentStyle; className?: string }> = ({
  style,
  className = '',
}) => {
  switch (style) {
    case 'art-deco-filigree':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M12 2L17 12L12 22L7 12L12 2Z" stroke="currentColor" strokeWidth="1.1" />
          <path d="M2 12H22" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.6" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </svg>
      );
    case 'celestial-crest':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </svg>
      );
    case 'botanical-crest':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 4C9.5 7.5 9.5 11.5 12 15C14.5 11.5 14.5 7.5 12 4Z"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path
            d="M4 13C7.5 11 10 12.5 12 16C14 12.5 16.5 11 20 13"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="12" cy="18.5" r="1.3" fill="currentColor" />
        </svg>
      );
    case 'heritage-mandala':
    case 'royal-jaali':
    case 'mughal-arch':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 2.5C14.5 6 18 8.5 18 12.5C18 16.5 15 19.5 12 21.5C9 19.5 6 16.5 6 12.5C6 8.5 9.5 6 12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <circle cx="12" cy="12.5" r="2.1" fill="currentColor" />
        </svg>
      );
  }
};

export const OrnamentalCornerFrame: React.FC<{ className?: string }> = ({ className = '' }) => {
  const prefersReduced = useReducedMotion();

  const corners = [
    { position: 'top-0 left-0', rotation: '', delay: 0.2 },
    { position: 'top-0 right-0', rotation: 'rotate-90', delay: 0.25 },
    { position: 'bottom-0 right-0', rotation: 'rotate-180', delay: 0.3 },
    { position: 'bottom-0 left-0', rotation: 'rotate-[270deg]', delay: 0.35 },
  ];

  return (
    <div className={`pointer-events-none absolute inset-4 sm:inset-8 ${className}`} aria-hidden="true">
      {corners.map((corner) => (
        <div
          key={corner.position}
          className={`absolute h-10 w-10 sm:h-14 sm:w-14 ${corner.position} ${corner.rotation}`}
        >
          <motion.svg
            viewBox="0 0 64 64"
            fill="none"
            className="h-full w-full text-luxury-accent/65"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: corner.delay }}
          >
            <path d="M2 62V14C2 7.4 7.4 2 14 2H62" stroke="currentColor" strokeWidth="1" />
            <path d="M10 42V14C10 11.8 11.8 10 14 10H42" stroke="currentColor" strokeWidth="0.7" />
            <circle cx="10" cy="10" r="1.8" fill="currentColor" />
          </motion.svg>
        </div>
      ))}
    </div>
  );
};
