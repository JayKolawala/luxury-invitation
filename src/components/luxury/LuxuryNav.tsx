import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Share2, Volume2, VolumeX, X } from 'lucide-react';
import type { WeddingConfig } from '../../types/wedding';
import type { AudioStatus } from '../../hooks/useLuxuryAudio';
import { HeaderCrestSeal } from './LuxuryOrnaments';

interface LuxuryNavProps {
  config: WeddingConfig;
  audioStatus: AudioStatus;
  onToggleAudio: () => void;
  onShareWhatsApp: () => void;
}

export const LuxuryNav: React.FC<LuxuryNavProps> = ({
  config,
  audioStatus,
  onToggleAudio,
  onShareWhatsApp,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#invitation', label: 'Invitation', show: true },
    { href: '#story', label: 'Story', show: Boolean(config.story?.milestones.length) },
    { href: '#events', label: 'Celebrations', show: config.events.items.length > 0 },
    {
      href: '#gallery',
      label: 'Gallery',
      show: Boolean(config.gallery?.items.length || config.gallery?.videos?.length),
    },
    { href: '#venue', label: 'Venue', show: true },
  ].filter((item) => item.show);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'border-b border-luxury-border bg-luxury-bg/[0.92] py-3 text-luxury-text backdrop-blur-md shadow-lg'
            : 'bg-gradient-to-b from-black/60 via-black/25 to-transparent py-5 text-[#FAF5EC]'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Brand Monogram & Editorial Lockup */}
          <a
            href="#hero"
            aria-label={`${config.couple.partner1First} and ${config.couple.partner2First} — Return to top`}
            className="group flex min-w-0 items-center gap-3 rounded-sm pr-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-luxury-accent"
          >
            <HeaderCrestSeal monogram={config.couple.monogram} />

            <span className="flex min-w-0 flex-col">
              <span className="truncate font-serif text-[16px] font-medium tracking-[0.04em] leading-tight transition-colors duration-300 group-hover:text-luxury-accent sm:text-[19px]">
                {config.couple.partner1First}
                <span className="mx-1.5 font-serif font-normal italic text-luxury-accent">&amp;</span>
                {config.couple.partner2First}
              </span>
              <span className="mt-0.5 hidden items-center gap-1.5 font-sans text-[9px] font-medium uppercase tracking-[0.26em] opacity-75 sm:inline-flex">
                <span className="h-px w-3 bg-luxury-accent/60" aria-hidden="true" />
                <span>{config.couple.weddingDateDisplay}</span>
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] opacity-85 transition-colors hover:text-luxury-accent hover:opacity-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {audioStatus !== 'unavailable' && audioStatus !== 'error' && (
              <button
                type="button"
                onClick={onToggleAudio}
                aria-label={audioStatus === 'playing' ? 'Pause music' : 'Play music'}
                title={config.media?.audio?.title ?? 'Ambient Score'}
                className="flex h-9 items-center gap-2 rounded-full border border-luxury-border px-3 font-sans text-[10px] uppercase tracking-[0.18em] transition-colors hover:border-luxury-accent hover:text-luxury-accent"
              >
                {audioStatus === 'playing' ? (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-luxury-accent" />
                    <span className="hidden sm:inline">Playing</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Sound</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onShareWhatsApp}
              aria-label="Share invitation on WhatsApp"
              title="Share via WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-luxury-border transition-colors hover:border-luxury-accent hover:text-luxury-accent"
            >
              <Share2 className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-luxury-border lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Fine gold scroll progress bar */}
        <motion.div
          style={{ scaleX }}
          className="absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-luxury-accent"
        />

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="absolute inset-x-0 top-full z-30 border-b border-luxury-border bg-luxury-bg/95 px-6 py-6 text-luxury-text backdrop-blur-lg lg:hidden"
            >
              <nav className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="border-b border-luxury-border-subtle pb-2.5 font-serif text-xl text-luxury-text transition-colors hover:text-luxury-accent"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
