import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { WeddingConfig } from '../../types/wedding';
import { useLuxuryAudio } from '../../hooks/useLuxuryAudio';
import { LuxuryCursor } from './LuxuryCursor';
import { OpeningCurtain } from './OpeningCurtain';
import { LuxuryNav } from './LuxuryNav';
import { HeroSection } from './HeroSection';
import { FamilyInvitation } from './FamilyInvitation';
import { OurStorySection } from './OurStorySection';
import { CountdownSection } from './CountdownSection';
import { EventsSection } from './EventsSection';
import { GallerySection } from './GallerySection';
import { VenueSection } from './VenueSection';
import { ClosingSection } from './ClosingSection';

interface LuxuryInvitationTemplateProps {
  config: WeddingConfig;
  openingReplayKey?: number;
  onOpenAtelier: () => void;
}

export const LuxuryInvitationTemplate: React.FC<LuxuryInvitationTemplateProps> = ({
  config,
  openingReplayKey = 0,
  onOpenAtelier,
}) => {
  const guestName = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const param = new URLSearchParams(window.location.search).get('guest');
    return param ? param.trim() : null;
  }, []);

  const [curtainOpen, setCurtainOpen] = useState<boolean>(Boolean(config.opening?.enabled));
  const [playAudioOnEnter, setPlayAudioOnEnter] = useState<boolean>(false);

  const audio = useLuxuryAudio(config.media?.audio?.src);

  useEffect(() => {
    setCurtainOpen(Boolean(config.opening?.enabled));
  }, [config.id, config.opening?.enabled, openingReplayKey]);

  // Dynamic SEO & Open Graph metadata
  useEffect(() => {
    document.title = config.seo.title;
    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    updateMeta('meta[name="description"]', config.seo.description);
    updateMeta('meta[property="og:title"]', config.seo.title);
    updateMeta('meta[property="og:description"]', config.seo.description);
    updateMeta('meta[property="og:image"]', config.seo.ogImage);
  }, [config.seo]);

  // Lock body scroll while opening curtain is active
  useEffect(() => {
    if (!curtainOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [curtainOpen]);

  const handleEnterInvitation = useCallback(() => {
    setCurtainOpen(false);
    if (playAudioOnEnter && audio.hasAudio) {
      void audio.play();
    }
  }, [audio, playAudioOnEnter]);

  const handleShareWhatsApp = useCallback(() => {
    const shareBase =
      config.media?.whatsappShareText ??
      `You are invited to the wedding celebration of ${config.couple.partner1First} & ${config.couple.partner2First}.`;
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const text = encodeURIComponent(`${shareBase} ${url}`);
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  }, [config.couple.partner1First, config.couple.partner2First, config.media?.whatsappShareText]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-luxury-bg text-luxury-text">
        <LuxuryCursor />

        <OpeningCurtain
          isOpen={curtainOpen}
          config={config}
          guestName={guestName}
          playAudioOnEnter={playAudioOnEnter}
          hasAudio={audio.hasAudio}
          onToggleAudioPreference={() => setPlayAudioOnEnter((prev) => !prev)}
          onEnter={handleEnterInvitation}
        />

        <LuxuryNav
          config={config}
          audioStatus={audio.status}
          onToggleAudio={audio.toggle}
          onOpenAtelier={onOpenAtelier}
          onShareWhatsApp={handleShareWhatsApp}
        />

        <main>
          <HeroSection config={config} revealed={!curtainOpen} />
          <FamilyInvitation config={config} />
          <OurStorySection config={config} />
          <CountdownSection config={config} />
          <EventsSection config={config} />
          <GallerySection config={config} />
          <VenueSection config={config} />
        </main>

        <ClosingSection config={config} onShareWhatsApp={handleShareWhatsApp} />
      </div>
    </MotionConfig>
  );
};
