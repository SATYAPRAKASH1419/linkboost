/**
 * LinkBoost Brand Identity & Design Tokens
 * Refined Ruby-Cranberry & Obsidian Editorial System
 */

export const THEME = {
  colors: {
    // Primary Identity: Deep Ruby-Cranberry Action
    brand: {
      DEFAULT: '#C81E3A',
      hover: '#A3162D',
      muted: 'rgba(200, 30, 58, 0.08)',
      glow: 'rgba(200, 30, 58, 0.22)',
    },

    // Surfaces: Pure White Base + Crisp Alabaster Stage
    surface: {
      app: '#FFFFFF',
      panel: '#F8F8F7',       // Crisp alabaster architectural tint
      card: '#FFFFFF',
      input: '#FFFFFF',
      subtle: '#F0EFED',
    },

    // Borders & Dividers
    border: {
      subtle: '#E6E5E2',
      DEFAULT: '#D4D3CE',
      focus: '#C81E3A',
    },

    // Text & Typographic Hierarchy
    text: {
      primary: '#111113',     // Crisp obsidian ink
      secondary: '#3F3F46',   // High-emphasis body
      muted: '#71717A',       // Secondary hints & descriptions
      subtle: '#A1A1AA',      // Slugs, placeholders & metadata
    },

    // Badges & States
    badge: {
      bg: '#FDF2F4',
      border: '#FBCFE8',
      text: '#881337',
    },
    state: {
      success: '#059669',
      successBg: '#ECFDF5',
      error: '#DC2626',
      errorBg: '#FEF2F2',
    },
  },
} as const
