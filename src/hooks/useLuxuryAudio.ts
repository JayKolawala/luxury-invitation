import { useCallback, useEffect, useRef, useState } from 'react';

export type AudioStatus = 'unavailable' | 'paused' | 'loading' | 'playing' | 'error';

export function useLuxuryAudio(src?: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [status, setStatus] = useState<AudioStatus>(src ? 'paused' : 'unavailable');

  useEffect(() => {
    if (!src) {
      setStatus('unavailable');
      return;
    }

    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.45;
    audio.preload = 'metadata';
    audioRef.current = audio;
    setStatus('paused');

    const handlePlaying = () => setStatus('playing');
    const handlePause = () => setStatus('paused');
    const handleWaiting = () => setStatus('loading');
    const handleError = () => setStatus('error');

    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('error', handleError);
      audioRef.current = null;
    };
  }, [src]);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      setStatus('loading');
      await audio.play();
      setStatus('playing');
    } catch {
      setStatus('paused');
    }
  }, []);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setStatus('paused');
  }, []);

  const toggle = useCallback(() => {
    if (status === 'playing' || status === 'loading') {
      pause();
    } else if (status === 'paused') {
      void play();
    }
  }, [pause, play, status]);

  return {
    status,
    isPlaying: status === 'playing',
    hasAudio: Boolean(src) && status !== 'error' && status !== 'unavailable',
    play,
    pause,
    toggle,
  };
}
