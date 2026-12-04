/**
 * LinkBoost Brand Identity & Design Tokens
 * Warm Cream, Charcoal & Cranberry System (70% Warm Cream & White / 20% Charcoal & Neutrals / 10% Cranberry)
 */

export const THEME = {
  colors: {
    // Primary Identity: Cranberry Action
    brand: {
      DEFAULT: '#E23744',
      hover: '#B92335',
      active: '#B92335',
      light: '#F7C8C9',
      secondary: '#F4A58D',
      muted: 'rgba(226, 55, 68, 0.08)',
      glow: 'rgba(226, 55, 68, 0.22)',
    },

    // Surfaces: Warm Cream Base + Pure White Cards
    surface: {
      app: '#FFF5F2',
      panel: '#FFF5F2',
      card: '#FFFFFF',
      input: '#FFFFFF',
      subtle: '#FBF0ED',
    },

    // Borders & Dividers
    border: {
      subtle: '#F0DFDC',
      DEFAULT: '#D9C0BC',
      focus: '#E23744',
    },

    // Text & Typographic Hierarchy
    text: {
      primary: '#292326',     // Charcoal ink
      secondary: '#433A3E',   // High-contrast body
      muted: '#63575C',       // Secondary hints & descriptions (WCAG AA+)
      subtle: '#786B70',      // Slugs, placeholders & metadata (WCAG AA)
    },

    // Badges & States
    badge: {
      bg: '#F7C8C9',
      border: '#F0DFDC',
      text: '#B92335',
    },
    state: {
      success: '#059669',
      successBg: '#ECFDF5',
      error: '#E23744',
      errorBg: '#FFF5F2',
    },

    // Gradient Combinations
    gradients: {
      sunsetCranberry: 'linear-gradient(135deg, #E23744 0%, #F4A58D 100%)',
      deepBerry: 'linear-gradient(135deg, #B92335 0%, #E23744 100%)',
      softBlush: 'linear-gradient(135deg, #FFF5F2 0%, #F7C8C9 100%)',
      darkBlush: 'linear-gradient(135deg, #292326 0%, #3A2227 100%)',
    },
  },
  darkColors: {
    brand: {
      DEFAULT: '#E23744',
      hover: '#B92335',
      active: '#B92335',
      light: '#F7C8C9',
      secondary: '#F4A58D',
      muted: 'rgba(226, 55, 68, 0.16)',
      glow: 'rgba(226, 55, 68, 0.28)',
    },
    surface: {
      app: '#181315',
      panel: '#211A1D',
      card: '#292326',
      input: '#211A1D',
      subtle: '#332B2F',
    },
    border: {
      subtle: '#3B3135',
      DEFAULT: '#4D4045',
      focus: '#E23744',
    },
    text: {
      primary: '#FFF5F2',
      secondary: '#E6D5D1',
      muted: '#B5A3A8',
      subtle: '#7A6B70',
    },
  },
} as const
