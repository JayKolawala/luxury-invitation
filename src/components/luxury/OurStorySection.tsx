import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import type { WeddingConfig } from '../../types/wedding';
import { LuxuryImage } from './LuxuryMedia';
import { RoyalDivider } from './LuxuryOrnaments';

interface OurStorySectionProps {
  config: WeddingConfig;
}

export const OurStorySection: React.FC<OurStorySectionProps> = ({ config }) => {
  const { story, couple } = config;
  const prefersReduced = useReducedMotion();

  if (!story || !story.milestones.length) return null;

  return (
    <section
      id="story"
      className="relative overflow-hidden bg-luxury-bg py-24 text-luxury-text sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="mx-auto max-w-2xl text-center"
        >
          {story.eyebrow && (
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.34em] text-luxury-accent">
              {story.eyebrow}
            </p>
          )}
          <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-luxury-text sm:text-5xl md:text-6xl">
            {story.heading}
          </h2>
          {story.subtitle && (
            <p className="mt-4 font-serif text-lg italic leading-relaxed text-luxury-muted">
              {story.subtitle}
            </p>
          )}
          <RoyalDivider className="mt-8" />
        </motion.div>

        {/* Editorial Timeline Chapters */}
        <div className="relative mt-20 space-y-20 sm:space-y-28">
          {/* Vertical subtle spine on desktop */}
          <div
            className="pointer-events-none absolute left-1/2 top-4 bottom-4 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-luxury-border to-transparent lg:block"
            aria-hidden="true"
          />

          {story.milestones.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            const chapterNumber = String(idx + 1).padStart(2, '0');

            return (
              <article
                key={item.id}
                className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                {/* Chapter dot on desktop spine */}
                <span
                  className="pointer-events-none absolute left-1/2 top-1/2 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-luxury-accent bg-luxury-bg lg:block"
                  aria-hidden="true"
                />

                {/* Photograph Column */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-2 lg:pl-6' : 'lg:order-1 lg:pr-6'
                  }`}
                >
                  <div className="relative">
                    {/* Offset decorative architectural border */}
                    <div
                      className={`pointer-events-none absolute inset-0 translate-y-3 border border-luxury-border ${
                        isReversed ? '-translate-x-3' : 'translate-x-3'
                      }`}
                      aria-hidden="true"
                    />
                    <LuxuryImage
                      src={item.image}
                      alt={item.imageAlt}
                      monogramFallback={couple.monogram}
                      className="relative aspect-[4/5] w-full shadow-2xl"
                      imgClassName="transition-transform duration-1000 hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Editorial Text Column */}
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-1 lg:pr-10 lg:text-right' : 'lg:order-2 lg:pl-10'
                  }`}
                >
                  <div
                    className={`flex items-center gap-3 ${
                      isReversed ? 'lg:justify-end' : 'justify-start'
                    }`}
                  >
                    <span className="font-crest text-xs tracking-[0.25em] text-luxury-accent/70">
                      {chapterNumber}
                    </span>
                    <span className="h-px w-8 bg-luxury-border" aria-hidden="true" />
                    <span className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-luxury-accent">
                      {item.yearOrSeason}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-3xl font-normal text-luxury-text sm:text-4xl">
                    {item.title}
                  </h3>

                  {item.location && (
                    <p
                      className={`mt-2 inline-flex items-center gap-1.5 font-sans text-xs uppercase tracking-[0.2em] text-luxury-muted ${
                        isReversed ? 'lg:flex-row-reverse' : ''
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5 text-luxury-accent" />
                      <span>{item.location}</span>
                    </p>
                  )}

                  <p className="mt-5 font-serif text-lg leading-relaxed text-luxury-text/90 sm:text-xl sm:leading-relaxed">
                    {item.narrative}
                  </p>

                  {item.pullQuote && (
                    <blockquote
                      className={`mt-6 border-luxury-accent/60 font-serif text-base italic text-luxury-accent sm:text-lg ${
                        isReversed ? 'lg:border-r-2 lg:pr-4 border-l-2 pl-4 lg:border-l-0 lg:pl-0' : 'border-l-2 pl-4'
                      }`}
                    >
                      {item.pullQuote}
                    </blockquote>
                  )}
                </motion.div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
