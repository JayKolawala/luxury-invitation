import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Compass, Copy, ExternalLink, MapPin } from 'lucide-react';
import type { WeddingConfig } from '../../types/wedding';
import { LuxuryImage } from './LuxuryMedia';
import { RoyalDivider } from './LuxuryOrnaments';

interface VenueSectionProps {
  config: WeddingConfig;
}

export const VenueSection: React.FC<VenueSectionProps> = ({ config }) => {
  const { venue, couple } = config;
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const fullAddress = [...venue.addressLines, venue.cityCountry].join(', ');

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${venue.name}, ${fullAddress}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-luxury-bg py-24 text-luxury-text sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="mx-auto max-w-2xl text-center"
        >
          {venue.eyebrow && (
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.34em] text-luxury-accent">
              {venue.eyebrow}
            </p>
          )}
          <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight sm:text-5xl md:text-6xl">
            {venue.heading}
          </h2>
          {venue.tagline && (
            <p className="mt-4 font-serif text-lg italic leading-relaxed text-luxury-muted">
              {venue.tagline}
            </p>
          )}
          <RoyalDivider className="mt-8" />
        </motion.div>

        {/* Full-Width Architectural Spread + Overlapping Hospitality Card */}
        <div className="relative mt-16">
          <LuxuryImage
            src={venue.heroImage}
            alt={venue.name}
            monogramFallback={couple.monogram}
            className="aspect-[16/9] min-h-[300px] w-full shadow-2xl"
          />

          <div className="relative z-10 mx-auto -mt-10 max-w-5xl px-2 sm:-mt-20 sm:px-6">
            <div className="grid grid-cols-1 gap-8 border border-luxury-border bg-luxury-surface/95 p-7 shadow-2xl backdrop-blur-md sm:p-11 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-luxury-accent">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Palace Sanctuary</span>
                </span>

                <h3 className="mt-2 font-serif text-3xl font-normal text-luxury-text sm:text-4xl">
                  {venue.name}
                </h3>

                <p className="mt-4 font-serif text-lg leading-relaxed text-luxury-text/90">
                  {venue.description}
                </p>

                <div className="mt-6 border-l-2 border-luxury-accent/60 pl-4 font-sans text-sm leading-relaxed text-luxury-muted">
                  {venue.addressLines.map((line) => (
                    <div key={line} className="text-luxury-text/95">
                      {line}
                    </div>
                  ))}
                  <div>{venue.cityCountry}</div>
                  {venue.coordinates && (
                    <div className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-luxury-accent">
                      <Compass className="h-3 w-3" />
                      <span>
                        {venue.coordinates.lat.toFixed(4)}° N, {venue.coordinates.lng.toFixed(4)}° E
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 border border-luxury-accent bg-luxury-accent px-7 py-3 font-sans text-xs font-medium uppercase tracking-[0.24em] text-luxury-contrastOnAccent transition-all duration-300 hover:opacity-90"
                  >
                    <span>{venue.directionsLabel ?? 'Get Directions'}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-2 border border-luxury-border px-5 py-3 font-sans text-xs uppercase tracking-[0.2em] text-luxury-text transition-colors hover:border-luxury-accent hover:text-luxury-accent"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-luxury-accent" />
                        <span>Address Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-luxury-accent" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Hospitality / Secondary Vignette */}
              <div className="flex flex-col justify-between gap-6 border-t border-luxury-border-subtle pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                {venue.secondaryImage && (
                  <LuxuryImage
                    src={venue.secondaryImage}
                    alt={`${venue.name} architectural detail`}
                    monogramFallback={couple.monogram}
                    className="hidden aspect-[16/10] w-full lg:block"
                  />
                )}

                {venue.hospitalityNotes && venue.hospitalityNotes.length > 0 && (
                  <div className="space-y-4">
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-luxury-accent">
                      Guest Hospitality
                    </p>
                    {venue.hospitalityNotes.map((note) => (
                      <div key={note.label}>
                        <div className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-luxury-text">
                          {note.label}
                        </div>
                        <div className="mt-0.5 font-serif text-base leading-snug text-luxury-muted">
                          {note.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
