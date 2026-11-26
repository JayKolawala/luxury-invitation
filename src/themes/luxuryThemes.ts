import type {
  LuxuryThemeId,
  LuxuryThemePreset,
  LuxuryThemeTokens,
} from '../types/wedding';

export const LUXURY_THEME_PRESETS: Record<LuxuryThemeId, LuxuryThemePreset> = {
  'emerald-gold': {
    id: 'emerald-gold',
    name: 'Royal Emerald & Gold',
    subtitle: 'Deep forest emerald paired with luminous antique gold',
    ornamentStyle: 'mughal-arch',
    tokens: {
      primary: '#123B32',
      secondary: '#1E5546',
      background: '#101D19',
      surface: '#1A2A24',
      text: '#F7F0E4',
      accent: '#C8A45D',
    },
    editorialLight: {
      background: '#F4EDE0',
      surface: '#FAF5EB',
      text: '#162822',
      muted: '#4B5E56',
      border: 'rgba(18, 59, 50, 0.16)',
    },
  },
  'black-champagne': {
    id: 'black-champagne',
    name: 'Obsidian & Champagne Gold',
    subtitle: 'Midnight velvet noir with warm champagne filigree',
    ornamentStyle: 'art-deco-filigree',
    tokens: {
      primary: '#18181D',
      secondary: '#27272F',
      background: '#0B0B0E',
      surface: '#15151A',
      text: '#F5EFE6',
      accent: '#D8BE8B',
    },
    editorialLight: {
      background: '#F3EEE7',
      surface: '#FAF7F2',
      text: '#18171A',
      muted: '#5A5650',
      border: 'rgba(24, 24, 29, 0.14)',
    },
  },
  'burgundy-gold': {
    id: 'burgundy-gold',
    name: 'Imperial Burgundy & Antique Gold',
    subtitle: 'Velvet claret wine and burnished heirloom gold',
    ornamentStyle: 'royal-jaali',
    tokens: {
      primary: '#4A121E',
      secondary: '#681C2C',
      background: '#1D090E',
      surface: '#2B0F16',
      text: '#FAF2EA',
      accent: '#D2AA5C',
    },
    editorialLight: {
      background: '#F6ECE9',
      surface: '#FCF6F4',
      text: '#2E0D15',
      muted: '#6B424B',
      border: 'rgba(74, 18, 30, 0.16)',
    },
  },
  'royal-blue-silver': {
    id: 'royal-blue-silver',
    name: 'Sapphire & Sterling Silver',
    subtitle: 'Midnight indigo sapphire with moonlit sterling silver',
    ornamentStyle: 'celestial-crest',
    tokens: {
      primary: '#0F2447',
      secondary: '#1A3869',
      background: '#091326',
      surface: '#12213D',
      text: '#F2F5FA',
      accent: '#CBD6E6',
    },
    editorialLight: {
      background: '#EDF1F7',
      surface: '#F7F9FC',
      text: '#0E1C36',
      muted: '#4A5B7A',
      border: 'rgba(15, 36, 71, 0.15)',
    },
  },
  'ivory-rose-gold': {
    id: 'ivory-rose-gold',
    name: 'Alabaster Ivory & Rose Gold',
    subtitle: 'Sunlit travertine ivory with brushed copper rose gold',
    ornamentStyle: 'botanical-crest',
    tokens: {
      primary: '#EFE5DC',
      secondary: '#E2D2C4',
      background: '#FBF8F4',
      surface: '#F3ECE4',
      text: '#2B1D1B',
      accent: '#98584C',
    },
    editorialLight: {
      background: '#2C1F1D',
      surface: '#3A2926',
      text: '#FBF5F0',
      muted: '#D5C3BC',
      border: 'rgba(251, 245, 240, 0.16)',
    },
  },
  'maroon-cream': {
    id: 'maroon-cream',
    name: 'Royal Sindoor Maroon & Cream',
    subtitle: 'Heritage vermilion maroon with warm silk cream',
    ornamentStyle: 'heritage-mandala',
    tokens: {
      primary: '#4D0E18',
      secondary: '#6A1623',
      background: '#23070C',
      surface: '#320C13',
      text: '#FDF6EC',
      accent: '#D8B675',
    },
    editorialLight: {
      background: '#F8EFE3',
      surface: '#FEF9F2',
      text: '#330B12',
      muted: '#6E454B',
      border: 'rgba(77, 14, 24, 0.16)',
    },
  },
};

export const LUXURY_THEME_LIST: LuxuryThemePreset[] = Object.values(LUXURY_THEME_PRESETS);

interface RgbColor {
  r: number;
  g: number;
  b: number;
}

function normalizeHex(hex: string): string {
  const clean = hex.trim().replace('#', '');
  if (clean.length === 3) {
    return (
      '#' +
      clean
        .split('')
        .map((c) => c + c)
        .join('')
    );
  }
  return '#' + clean.slice(0, 6);
}

export function hexToRgb(hex: string): RgbColor {
  const normalized = normalizeHex(hex).replace('#', '');
  const intVal = parseInt(normalized, 16);
  if (Number.isNaN(intVal)) {
    return { r: 16, g: 29, b: 25 };
  }
  return {
    r: (intVal >> 16) & 255,
    g: (intVal >> 8) & 255,
    b: intVal & 255,
  };
}

export function rgba(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function rgbChannels(hex: string): string {
  const { r, g, b } = hexToRgb(hex);
  return `${r} ${g} ${b}`;
}

export function mixHex(hexA: string, hexB: string, weightB: number): string {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const w = Math.max(0, Math.min(1, weightB));
  const r = Math.round(a.r * (1 - w) + b.r * w);
  const g = Math.round(a.g * (1 - w) + b.g * w);
  const bl = Math.round(a.b * (1 - w) + b.b * w);
  return `#${[r, g, bl].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

export function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const channel = [r, g, b].map((c) => {
    const srgb = c / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channel[0] + 0.7152 * channel[1] + 0.0722 * channel[2];
}

export function contrastRatio(hex1: string, hex2: string): number {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function isLightBackground(hex: string): boolean {
  return relativeLuminance(hex) > 0.45;
}

export function getAccessibleTextOn(backgroundHex: string, lightChoice = '#FAF5EE', darkChoice = '#141210'): string {
  return contrastRatio(backgroundHex, lightChoice) >= contrastRatio(backgroundHex, darkChoice)
    ? lightChoice
    : darkChoice;
}

export function buildThemeCssVariables(
  preset: LuxuryThemePreset,
  overrides?: Partial<LuxuryThemeTokens>
): Record<string, string> {
  const tokens: LuxuryThemeTokens = {
    ...preset.tokens,
    ...overrides,
  };

  const lightBase = isLightBackground(tokens.background);
  const mutedText = mixHex(tokens.text, tokens.background, lightBase ? 0.34 : 0.32);
  const surfaceElevated = lightBase
    ? mixHex(tokens.surface, '#FFFFFF', 0.45)
    : mixHex(tokens.surface, tokens.text, 0.06);
  const contrastOnAccent = getAccessibleTextOn(tokens.accent, '#FBF8F4', '#111412');
  const contrastOnPrimary = getAccessibleTextOn(tokens.primary, '#FAF5EE', '#181412');

  return {
    '--luxury-primary': tokens.primary,
    '--luxury-primary-rgb': rgbChannels(tokens.primary),
    '--luxury-secondary': tokens.secondary,
    '--luxury-secondary-rgb': rgbChannels(tokens.secondary),
    '--luxury-bg': tokens.background,
    '--luxury-bg-rgb': rgbChannels(tokens.background),
    '--luxury-surface': tokens.surface,
    '--luxury-surface-rgb': rgbChannels(tokens.surface),
    '--luxury-surface-elevated': surfaceElevated,
    '--luxury-surface-elevated-rgb': rgbChannels(surfaceElevated),
    '--luxury-text': tokens.text,
    '--luxury-text-rgb': rgbChannels(tokens.text),
    '--luxury-text-muted': mutedText,
    '--luxury-text-muted-rgb': rgbChannels(mutedText),
    '--luxury-accent': tokens.accent,
    '--luxury-accent-rgb': rgbChannels(tokens.accent),
    '--luxury-accent-soft': rgba(tokens.accent, lightBase ? 0.14 : 0.18),
    '--luxury-border': rgba(tokens.accent, lightBase ? 0.28 : 0.24),
    '--luxury-border-subtle': rgba(tokens.text, 0.12),
    '--luxury-contrast-on-accent': contrastOnAccent,
    '--luxury-contrast-on-accent-rgb': rgbChannels(contrastOnAccent),
    '--luxury-contrast-on-primary': contrastOnPrimary,
    '--luxury-contrast-on-primary-rgb': rgbChannels(contrastOnPrimary),
    '--luxury-scrim': lightBase ? rgba('#1A1210', 0.56) : rgba(tokens.background, 0.66),
    '--luxury-light-bg': preset.editorialLight.background,
    '--luxury-light-bg-rgb': rgbChannels(preset.editorialLight.background),
    '--luxury-light-surface': preset.editorialLight.surface,
    '--luxury-light-surface-rgb': rgbChannels(preset.editorialLight.surface),
    '--luxury-light-text': preset.editorialLight.text,
    '--luxury-light-text-rgb': rgbChannels(preset.editorialLight.text),
    '--luxury-light-muted': preset.editorialLight.muted,
    '--luxury-light-muted-rgb': rgbChannels(preset.editorialLight.muted),
    '--luxury-light-border': preset.editorialLight.border,
  };
}
