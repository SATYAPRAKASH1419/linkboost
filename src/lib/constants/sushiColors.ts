/**
 * Zomato Sushi Design System — Color Tokens (TypeScript)
 *
 * Three-tier architecture:
 *  1. SUSHI_PRIMITIVES: Raw hex values (Red, Grey, Slate, Green, Blue, Yellow, Orange, Purple)
 *  2. SUSHI_SEMANTIC_VARS: CSS custom property references that adapt automatically to Light / Dark themes
 *  3. SUSHI_THEME_VALUES: Resolved hex/rgba values per theme mode (useful for Canvas, SVG, or SSR email/PDF)
 */

export const SUSHI_PRIMITIVES = {
  white: '#FFFFFF',
  black: '#292326',

  red: {
    50: '#FFF5F2',
    100: '#FCE4E5',
    200: '#F7C8C9',
    300: '#F4A58D',
    400: '#ED6B76',
    500: '#E23744', // Primary CTA Cranberry
    600: '#B92335', // Hover / Active Deep Berry
    700: '#9E1B2B',
    800: '#821523',
    900: '#66101B',
  },

  grey: {
    50: '#FFF5F2',
    100: '#FBF0ED',
    200: '#F0DFDC',
    300: '#D9C0BC',
    400: '#786B70',
    500: '#63575C',
    600: '#433A3E',
    700: '#383034',
    800: '#2F282B',
    900: '#292326',
  },

  slate: {
    50: '#F2F4F7',
    100: '#E4E7EC',
    200: '#C8CDD6',
    300: '#9DA4B0',
    400: '#737B89',
    500: '#525866',
    600: '#383C47',
    700: '#282B33',
    800: '#1E2026',
    900: '#15171B',
    950: '#0E0F12',
  },

  green: {
    50: '#EEFBF2',
    100: '#D7F5E0',
    500: '#24963F',
    600: '#1D7E34',
    700: '#166329',
  },

  blue: {
    50: '#EFF6FF',
    100: '#DBEAFE',
    500: '#256FEF',
    600: '#1D5BD6',
    700: '#1747AB',
  },

  yellow: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    400: '#F5B82E',
    500: '#E59400',
    600: '#C27803',
  },

  orange: {
    50: '#FFF5ED',
    500: '#EF6C00',
    600: '#D45B00',
  },

  purple: {
    50: '#F5F3FF',
    500: '#6D4AFF',
    600: '#5735E5',
  },
} as const;

export const SUSHI_SEMANTIC_VARS = {
  surface: {
    app: 'var(--sushi-surface-app)',
    panel: 'var(--sushi-surface-panel)',
    card: 'var(--sushi-surface-card)',
    subtle: 'var(--sushi-surface-subtle)',
    elevated: 'var(--sushi-surface-elevated)',
    selection: 'var(--sushi-surface-selection)',
    inverse: 'var(--sushi-surface-inverse)',
  },
  text: {
    primary: 'var(--sushi-text-primary)',
    secondary: 'var(--sushi-text-secondary)',
    tertiary: 'var(--sushi-text-tertiary)',
    disabled: 'var(--sushi-text-disabled)',
    brand: 'var(--sushi-text-brand)',
    onBrand: 'var(--sushi-text-on-brand)',
    inverse: 'var(--sushi-text-inverse)',
  },
  border: {
    subtle: 'var(--sushi-border-subtle)',
    default: 'var(--sushi-border-default)',
    strong: 'var(--sushi-border-strong)',
    brand: 'var(--sushi-border-brand)',
    selection: 'var(--sushi-border-selection)',
  },
  brand: {
    primary: 'var(--sushi-brand-primary)',
    hover: 'var(--sushi-brand-hover)',
    pressed: 'var(--sushi-brand-pressed)',
    muted: 'var(--sushi-brand-muted)',
  },
  status: {
    success: 'var(--sushi-success)',
    successBg: 'var(--sushi-success-bg)',
    warning: 'var(--sushi-warning)',
    warningBg: 'var(--sushi-warning-bg)',
    error: 'var(--sushi-error)',
    errorBg: 'var(--sushi-error-bg)',
    info: 'var(--sushi-info)',
    infoBg: 'var(--sushi-info-bg)',
    ratingStar: 'var(--sushi-rating-star)',
  },
} as const;

export const SUSHI_THEME_VALUES = {
  light: {
    surface: {
      app: SUSHI_PRIMITIVES.grey[50],
      panel: SUSHI_PRIMITIVES.grey[50],
      card: SUSHI_PRIMITIVES.white,
      subtle: SUSHI_PRIMITIVES.grey[100],
      elevated: SUSHI_PRIMITIVES.white,
      selection: SUSHI_PRIMITIVES.red[200],
    },
    text: {
      primary: SUSHI_PRIMITIVES.grey[900],
      secondary: SUSHI_PRIMITIVES.grey[600],
      tertiary: SUSHI_PRIMITIVES.grey[500],
      disabled: SUSHI_PRIMITIVES.grey[400],
      brand: SUSHI_PRIMITIVES.red[500],
      onBrand: SUSHI_PRIMITIVES.white,
    },
    border: {
      subtle: SUSHI_PRIMITIVES.grey[200],
      default: SUSHI_PRIMITIVES.grey[300],
      strong: SUSHI_PRIMITIVES.grey[400],
      brand: SUSHI_PRIMITIVES.red[500],
    },
  },
  dark: {
    surface: {
      app: '#181315',
      panel: '#211A1D',
      card: '#292326',
      subtle: '#332B2F',
      elevated: '#332B2F',
      selection: 'rgba(226, 55, 68, 0.18)',
    },
    text: {
      primary: '#FFF5F2',
      secondary: '#E6D5D1',
      tertiary: '#B5A3A8',
      disabled: '#7A6B70',
      brand: '#F4A58D',
      onBrand: '#FFFFFF',
    },
    border: {
      subtle: '#3B3135',
      default: '#4D4045',
      strong: '#635359',
      brand: '#E23744',
    },
  },
} as const;
