import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type {
  LuxuryThemeId,
  LuxuryThemePreset,
  LuxuryThemeTokens,
  OrnamentStyle,
} from '../types/wedding';
import {
  buildThemeCssVariables,
  isLightBackground,
  LUXURY_THEME_LIST,
  LUXURY_THEME_PRESETS,
} from './luxuryThemes';

interface ThemeContextValue {
  activePreset: LuxuryThemePreset;
  tokens: LuxuryThemeTokens;
  ornamentStyle: OrnamentStyle;
  isLightBase: boolean;
  presets: LuxuryThemePreset[];
  setThemeId: (id: LuxuryThemeId) => void;
  setTokenOverrides: (overrides?: Partial<LuxuryThemeTokens>) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface LuxuryThemeProviderProps {
  initialPresetId: LuxuryThemeId;
  initialOverrides?: Partial<LuxuryThemeTokens>;
  children: React.ReactNode;
}

export const LuxuryThemeProvider: React.FC<LuxuryThemeProviderProps> = ({
  initialPresetId,
  initialOverrides,
  children,
}) => {
  const [presetId, setPresetId] = useState<LuxuryThemeId>(() =>
    initialPresetId in LUXURY_THEME_PRESETS ? initialPresetId : 'emerald-gold'
  );

  const [overrides, setOverrides] = useState<Partial<LuxuryThemeTokens> | undefined>(
    initialOverrides
  );

  useEffect(() => {
    setPresetId(initialPresetId in LUXURY_THEME_PRESETS ? initialPresetId : 'emerald-gold');
    setOverrides(initialOverrides);
  }, [initialPresetId, initialOverrides]);

  const activePreset = LUXURY_THEME_PRESETS[presetId] ?? LUXURY_THEME_PRESETS['emerald-gold'];

  const resolvedTokens = useMemo<LuxuryThemeTokens>(
    () => ({
      ...activePreset.tokens,
      ...overrides,
    }),
    [activePreset, overrides]
  );

  const cssVariables = useMemo(
    () => buildThemeCssVariables(activePreset, overrides),
    [activePreset, overrides]
  );

  useEffect(() => {
    const root = document.documentElement;
    Object.entries(cssVariables).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', resolvedTokens.background);
    }
  }, [cssVariables, resolvedTokens.background]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      activePreset,
      tokens: resolvedTokens,
      ornamentStyle: activePreset.ornamentStyle,
      isLightBase: isLightBackground(resolvedTokens.background),
      presets: LUXURY_THEME_LIST,
      setThemeId: setPresetId,
      setTokenOverrides: setOverrides,
    }),
    [activePreset, resolvedTokens]
  );

  return (
    <ThemeContext.Provider value={value}>
      <div
        className="min-h-screen bg-luxury-bg text-luxury-text transition-colors duration-700"
        style={cssVariables as React.CSSProperties}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export function useLuxuryTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useLuxuryTheme must be used within a LuxuryThemeProvider');
  }
  return ctx;
}
