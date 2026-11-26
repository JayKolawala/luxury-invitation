import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Clock, ExternalLink, MapPin, Sparkles } from 'lucide-react';
import type { WeddingConfig, WeddingEvent } from '../../types/wedding';
import { LuxuryImage } from './LuxuryMedia';
import { RoyalDivider } from './LuxuryOrnaments';

interface EventsSectionProps {
  config: WeddingConfig;
}

const EventCard: React.FC<{
  event: WeddingEvent;
  index: number;
  monogram: string;
  staggerOffset?: boolean;
}> = ({ event, index, monogram, staggerOffset = false }) => {
  const prefersReduced = useReducedMotion();
  const numberLabel = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay: Math.min(index * 0.1, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col overflow-hidden border border-luxury-border bg-luxury-surface transition-colors duration-500 hover:border-luxury-accent/60 ${
        staggerOffset ? 'lg:translate-y-8' : ''
      }`}
    >
      {/* Event Photograph */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <LuxuryImage
          src={event.image}
          alt={event.imageAlt ?? event.name}
          monogramFallback={monogram}
          className="h-full w-full"
          imgClassName="transition-transform duration-1000 group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute top-4 left-4 border border-luxury-accent/60 bg-black/55 px-3 py-1 font-crest text-xs tracking-[0.22em] text-luxury-accent backdrop-blur-sm">
          {numberLabel}
        </span>
        {event.dressCode && (
          <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 border border-white/25 bg-black/55 px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.2em] text-[#FAF5EC] backdrop-blur-sm">
              <Sparkles className="h-3 w-3 text-luxury-accent" />
              <span>{event.dressCode}</span>
            </span>
          </div>
        )}
      </div>

      {/* Event Content */}
      <div className="flex flex-1 flex-col p-7 sm:p-9">
        {event.subtitle && (
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-luxury-accent">
            {event.subtitle}
          </p>
        )}

        <h3 className="mt-2 font-serif text-3xl font-normal text-luxury-text sm:text-[2rem]">
          {event.name}
        </h3>

        <div className="mt-5 space-y-2.5 border-y border-luxury-border-subtle py-4 font-sans text-xs tracking-wide text-luxury-muted">
          <div className="flex items-center gap-2.5">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-luxury-accent" />
            <span className="text-luxury-text/95">{event.date}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="h-3.5 w-3.5 shrink-0 text-luxury-accent" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-luxury-accent" />
            <div>
              <span className="text-luxury-text/95">{event.venue}</span>
              {event.venueAddress && (
                <span className="block text-[11px] text-luxury-muted">{event.venueAddress}</span>
              )}
            </div>
          </div>
        </div>

        <p className="mt-5 flex-1 font-serif text-base leading-relaxed text-luxury-text/[0.88] sm:text-lg">
          {event.description}
        </p>

        {event.dressCodeNote && (
          <p className="mt-4 font-sans text-[11px] italic text-luxury-muted">
            Attire Note: {event.dressCodeNote}
          </p>
        )}

        {event.mapsUrl && (
          <div className="mt-6 pt-2">
            <a
              href={event.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-luxury-accent/50 pb-1 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-luxury-accent transition-colors hover:border-luxury-accent hover:text-luxury-text"
            >
              <span>Get Directions</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        )}
      </div>
    </motion.article>
  );
};

export const EventsSection: React.FC<EventsSectionProps> = ({ config }) => {
  const { events, couple } = config;
  const prefersReduced = useReducedMotion();

  if (!events.items.length) return null;

  const count = events.items.length;

  const gridClass =
    count === 1
      ? 'grid-cols-1 max-w-3xl mx-auto'
      : count === 2
      ? 'grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto'
      : count === 3
      ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 md:grid-cols-2';

  return (
    <section
      id="events"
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
          {events.eyebrow && (
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.34em] text-luxury-accent">
              {events.eyebrow}
            </p>
          )}
          <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight sm:text-5xl md:text-6xl">
            {events.heading}
          </h2>
          {events.subtitle && (
            <p className="mt-4 font-serif text-lg italic leading-relaxed text-luxury-muted">
              {events.subtitle}
            </p>
          )}
          <RoyalDivider className="mt-8" />
        </motion.div>

        <div className={`mt-16 grid gap-8 sm:gap-10 ${gridClass} ${count >= 4 ? 'lg:pb-8' : ''}`}>
          {events.items.map((event, idx) => (
            <EventCard
              key={event.id}
              event={event}
              index={idx}
              monogram={couple.monogram}
              staggerOffset={(count === 3 && idx === 1) || (count >= 4 && idx % 2 === 1)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
