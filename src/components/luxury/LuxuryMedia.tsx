import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface LuxuryImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  revealClip?: boolean;
  monogramFallback?: string;
}

export const LuxuryImage: React.FC<LuxuryImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  revealClip = true,
  monogramFallback = '✦',
}) => {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(!src);
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={`relative overflow-hidden bg-luxury-surface ${className}`}
      initial={
        revealClip && !prefersReduced
          ? { clipPath: 'inset(6% 0% 6% 0%)', opacity: 0.8 }
          : undefined
      }
      whileInView={
        revealClip && !prefersReduced
          ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
          : undefined
      }
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Loading shimmer */}
      {!loaded && !errored && (
        <div
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-luxury-surface via-luxury-secondary/35 to-luxury-surface"
          aria-hidden="true"
        />
      )}

      {/* Graceful fallback if media is unavailable */}
      {errored ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-luxury-primary/70 to-luxury-surface p-6 text-center">
          <span className="font-crest text-2xl text-luxury-accent/70">{monogramFallback}</span>
          <span className="mt-2 max-w-[220px] font-serif text-sm italic text-luxury-muted">
            {alt}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`h-full w-full object-cover transition-opacity duration-700 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </motion.div>
  );
};
