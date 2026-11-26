import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { WeddingConfig } from '../../types/wedding';
import { RoyalDivider, WeddingMonogram } from './LuxuryOrnaments';

interface FamilyInvitationProps {
  config: WeddingConfig;
}

export const FamilyInvitation: React.FC<FamilyInvitationProps> = ({ config }) => {
  const { family, couple } = config;
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="invitation"
      className="relative overflow-hidden py-24 sm:py-32"
      style={{
        backgroundColor: 'var(--luxury-light-bg)',
        color: 'var(--luxury-light-text)',
      }}
    >
      {/* Subtle architectural top & bottom hairlines */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ backgroundColor: 'var(--luxury-light-border)' }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <WeddingMonogram letters={couple.monogram} size="md" />

          {family.eyebrow && (
            <p className="mt-7 font-sans text-[11px] font-semibold uppercase tracking-[0.34em] text-luxury-accent">
              {family.eyebrow}
            </p>
          )}

          <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight sm:text-5xl">
            {family.heading}
          </h2>

          <RoyalDivider className="my-8" tone="light" />
        </motion.div>

        {/* Two Families Editorial Spread */}
        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
          {[family.brideFamily, family.groomFamily].map((side, index) => (
            <motion.div
              key={side.names}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: index * 0.14 }}
              className="flex flex-col items-center rounded-sm border px-7 py-9 sm:px-10"
              style={{
                backgroundColor: 'var(--luxury-light-surface)',
                borderColor: 'var(--luxury-light-border)',
              }}
            >
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-luxury-accent">
                {side.relationLabel}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-medium leading-snug sm:text-[1.7rem]">
                {side.names}
              </h3>
              {side.lineage && (
                <p
                  className="mt-2.5 font-sans text-xs tracking-[0.18em] uppercase"
                  style={{ color: 'var(--luxury-light-muted)' }}
                >
                  {side.lineage}
                </p>
              )}
            </motion.div>
          ))}
        </div>

        {/* Poetic Invitation Message */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mx-auto mt-12 max-w-3xl"
        >
          <p className="font-serif text-xl font-normal leading-relaxed sm:text-2xl sm:leading-relaxed">
            {family.invitationMessage}
          </p>

          {family.blessingsQuote && (
            <p
              className="mt-7 font-serif text-base italic sm:text-lg"
              style={{ color: 'var(--luxury-light-muted)' }}
            >
              {family.blessingsQuote}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};
