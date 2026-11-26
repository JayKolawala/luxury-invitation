import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Film, Play, X } from 'lucide-react';
import type { GalleryItem, GalleryVideo, WeddingConfig } from '../../types/wedding';
import { LuxuryImage } from './LuxuryMedia';
import { RoyalDivider } from './LuxuryOrnaments';

interface GallerySectionProps {
  config: WeddingConfig;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ config }) => {
  const { gallery, couple } = config;
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<GalleryVideo | null>(null);

  const items = gallery?.items ?? [];
  const videos = gallery?.videos ?? [];

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(items.map((item) => item.category).filter((c): c is string => Boolean(c)))
    );
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null && !activeVideo) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setActiveVideo(null);
      } else if (lightboxIndex !== null && filteredItems.length > 0) {
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
        } else if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
          );
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, activeVideo, filteredItems.length]);

  if (!gallery || (!items.length && !videos.length)) return null;

  const getSpanClass = (aspect?: GalleryItem['aspect']) => {
    switch (aspect) {
      case 'wide':
        return 'md:col-span-2 aspect-[16/9]';
      case 'tall':
        return 'md:row-span-2 aspect-[3/4] md:aspect-auto';
      case 'landscape':
        return 'aspect-[4/3]';
      case 'portrait':
      default:
        return 'aspect-[3/4]';
    }
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden py-24 sm:py-32"
      style={{
        backgroundColor: 'var(--luxury-light-bg)',
        color: 'var(--luxury-light-text)',
      }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85 }}
          className="mx-auto max-w-2xl text-center"
        >
          {gallery.eyebrow && (
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.34em] text-luxury-accent">
              {gallery.eyebrow}
            </p>
          )}
          <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight sm:text-5xl md:text-6xl">
            {gallery.heading}
          </h2>
          {gallery.subtitle && (
            <p
              className="mt-4 font-serif text-lg italic leading-relaxed"
              style={{ color: 'var(--luxury-light-muted)' }}
            >
              {gallery.subtitle}
            </p>
          )}
          <RoyalDivider className="mt-8" tone="light" />
        </motion.div>

        {/* Category Filter */}
        {categories.length > 0 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {categories.map((cat) => {
              const selected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`border px-5 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.24em] transition-all duration-300 ${
                    selected
                      ? 'border-luxury-accent bg-luxury-accent text-luxury-contrastOnAccent'
                      : 'border-current/20 bg-transparent opacity-75 hover:border-luxury-accent hover:opacity-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Asymmetrical Editorial Grid */}
        {filteredItems.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3 md:auto-rows-[280px]">
            {filteredItems.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                data-cursor="view"
                onClick={() => setLightboxIndex(idx)}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75, delay: Math.min(idx * 0.06, 0.25) }}
                className={`group relative overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-luxury-accent ${getSpanClass(
                  item.aspect
                )}`}
              >
                <LuxuryImage
                  src={item.src}
                  alt={item.alt}
                  monogramFallback={couple.monogram}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                {item.caption && (
                  <div className="pointer-events-none absolute right-5 bottom-4 left-5 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="font-serif text-base italic text-[#FAF5EC]">{item.caption}</p>
                  </div>
                )}
              </motion.button>
            ))}
          </div>
        )}

        {/* Optional Video Film Showcase */}
        {videos.length > 0 && (
          <div className="mt-14 space-y-6">
            {videos.map((video) => (
              <div
                key={video.id}
                className="group relative overflow-hidden border"
                style={{ borderColor: 'var(--luxury-light-border)' }}
              >
                <button
                  type="button"
                  data-cursor="view"
                  onClick={() => setActiveVideo(video)}
                  className="relative block aspect-[21/9] min-h-[240px] w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-luxury-accent"
                >
                  <LuxuryImage
                    src={video.poster}
                    alt={video.title}
                    monogramFallback={couple.monogram}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-1000 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-black/45 transition-colors duration-500 group-hover:bg-black/35" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-[#FAF5EC]">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-luxury-accent/80 bg-black/50 text-luxury-accent backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                    <span className="mt-4 inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.3em] text-luxury-accent">
                      <Film className="h-3.5 w-3.5" />
                      <span>Invitation Film {video.duration ? `· ${video.duration}` : ''}</span>
                    </span>
                    <h3 className="mt-2 font-serif text-2xl sm:text-3xl">{video.title}</h3>
                    {video.subtitle && (
                      <p className="mt-1 font-serif text-sm italic text-[#EFE6D8]/85 sm:text-base">
                        {video.subtitle}
                      </p>
                    )}
                  </div>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredItems[lightboxIndex] && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo Lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:border-luxury-accent hover:text-luxury-accent"
            >
              <X className="h-5 w-5" />
            </button>

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                    );
                  }}
                  className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:border-luxury-accent hover:text-luxury-accent sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
                  }}
                  className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:border-luxury-accent hover:text-luxury-accent sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.div
              key={filteredItems[lightboxIndex].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] max-w-5xl flex-col items-center"
            >
              <img
                src={filteredItems[lightboxIndex].src}
                alt={filteredItems[lightboxIndex].alt}
                className="max-h-[76vh] w-auto object-contain shadow-2xl"
              />
              <div className="mt-4 flex flex-col items-center text-center text-[#FAF5EC]">
                {filteredItems[lightboxIndex].caption && (
                  <p className="font-serif text-lg italic">{filteredItems[lightboxIndex].caption}</p>
                )}
                <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.26em] text-luxury-accent">
                  {lightboxIndex + 1} / {filteredItems.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
              className="absolute top-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:border-luxury-accent hover:text-luxury-accent"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden border border-luxury-border bg-luxury-bg text-luxury-text"
            >
              {activeVideo.src ? (
                <video
                  src={activeVideo.src}
                  poster={activeVideo.poster}
                  controls
                  autoPlay
                  playsInline
                  className="aspect-video w-full bg-black"
                />
              ) : activeVideo.embedUrl ? (
                <iframe
                  src={activeVideo.embedUrl}
                  title={activeVideo.title}
                  className="aspect-video w-full"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
              ) : (
                <div className="relative aspect-video w-full overflow-hidden">
                  <motion.img
                    src={activeVideo.poster}
                    alt={activeVideo.title}
                    animate={prefersReduced ? undefined : { scale: [1, 1.08, 1] }}
                    transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 p-6 text-center text-[#FAF5EC]">
                    <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-luxury-accent">
                      Cinematic Film Reel
                    </p>
                    <h4 className="mt-2 font-serif text-3xl">{activeVideo.title}</h4>
                    <p className="mt-2 max-w-md font-serif text-base italic text-[#EFE6D8]/85">
                      Add a `src` MP4 or `embedUrl` in your wedding configuration to stream the full
                      save-the-date film here.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
