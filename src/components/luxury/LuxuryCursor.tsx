import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export const LuxuryCursor: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorVariant, setCursorVariant] = useState<'default' | 'interactive' | 'view'>('default');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="view"]')) {
        setCursorVariant('view');
      } else if (target.closest('a, button, input, select, textarea, [role="button"]')) {
        setCursorVariant('interactive');
      } else {
        setCursorVariant('default');
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY, prefersReduced]);

  if (!enabled) return null;

  const ringSize = cursorVariant === 'view' ? 58 : cursorVariant === 'interactive' ? 40 : 28;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block" aria-hidden="true">
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          borderColor:
            cursorVariant === 'default'
              ? 'var(--luxury-border)'
              : 'var(--luxury-accent)',
          backgroundColor:
            cursorVariant === 'view' ? 'var(--luxury-accent-soft)' : 'transparent',
        }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border backdrop-blur-[1px]"
      >
        {cursorVariant === 'view' && (
          <span className="font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-luxury-accent">
            View
          </span>
        )}
      </motion.div>
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-luxury-accent"
      />
    </div>
  );
};
