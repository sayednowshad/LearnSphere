export const Colors = {
  // Base Surfaces
  background: '#FAFAFA',
  surface: '#FFFFFF',
  surfaceMuted: '#FFF7ED',

  // Signature Warm Gradient Stops
  pageGradient: ['#FFE4E6', '#FFEDD5', '#FFFFFF', '#FAFAFA'] as const,
  cardGradient: ['#FFFFFF', '#FFF7ED', '#FCE7F3'] as const,
  brandGradient: ['#F97316', '#EC4899'] as const,

  // Borders
  border: '#FCE7F3',
  borderWarm: '#FED7AA',
  borderStrong: '#FBCFE8',

  // Typography
  textPrimary: '#18181B',
  textSecondary: '#52525B',
  textMuted: '#71717A',
  textInverse: '#FFFFFF',

  // Primary Accents (Rose Pink & Sunset Orange)
  pinkPrimary: '#DB2777',
  pinkAccent: '#EC4899',
  pinkDeep: '#9D174D',
  pinkBg: '#FDF2F8',
  pinkBorder: '#FBCFE8',

  orangePrimary: '#EA580C',
  orangeAccent: '#F97316',
  orangeDeep: '#9A3412',
  orangeBg: '#FFF7ED',
  orangeBorder: '#FED7AA',

  // Legacy aliases kept safe for existing imports
  obsidian: '#DB2777',
  obsidianElevated: '#BE185D',
  indigoBg: '#FDF2F8',
  indigoText: '#BE185D',
  emeraldBg: '#FFF7ED',
  emeraldBorder: '#FED7AA',
  emeraldText: '#9A3412',
  emeraldDot: '#F97316',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
};

export const Radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  pill: 999,
};