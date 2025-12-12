/**
 * EasyStock Design System - Design Tokens
 * Basado en Material Design, Bootstrap y principios de WCAG 2.1
 */

export const designTokens = {
  // Color Palette - WCAG AA compliant
  colors: {
    // Brand Colors
    primary: {
      50: '#E8F4F8',
      100: '#C6E3EE',
      200: '#A1D2E3',
      300: '#7BC0D8',
      400: '#76A9BB', // Main brand color
      500: '#5E8FA9',
      600: '#4A7488',
      700: '#375967',
      800: '#2F6C82', // Secondary brand
      900: '#1E4451',
    },
    secondary: {
      50: '#E8F1F3',
      100: '#C5DBE1',
      200: '#9FC4CE',
      300: '#79ACBB',
      400: '#5C9AAD',
      500: '#3F889F',
      600: '#2F6C82', // Main secondary
      700: '#275765',
      800: '#1F4248',
      900: '#172D2B',
    },
    // Neutral Colors
    neutral: {
      0: '#FFFFFF',
      50: '#F7F9FB',  // Background
      100: '#F1F3F5',
      200: '#E4E7EB',
      300: '#D1D5DB',
      400: '#9CA3AF',
      500: '#6B7280',
      600: '#4A4A4A', // Text primary
      700: '#374151',
      800: '#1F2937',
      900: '#111827',
    },
    // Semantic Colors
    success: {
      50: '#F0F9F4',
      100: '#DCF4E4',
      500: '#4CAF50',
      600: '#3D8B40',
      700: '#2E7D32',
    },
    warning: {
      50: '#FFF8E1',
      100: '#FFECB3',
      500: '#FF9800',
      600: '#F57C00',
      700: '#E65100',
    },
    danger: {
      50: '#FEF2F2',
      100: '#FEE2E2',
      500: '#F44336',
      600: '#E53935',
      700: '#C62828',
    },
    info: {
      50: '#E3F2FD',
      100: '#BBDEFB',
      500: '#2196F3',
      600: '#1976D2',
      700: '#1565C0',
    },
    accent: '#607D8B',
  },

  // Spacing Scale (8px base unit - Material Design)
  spacing: {
    0: '0',
    1: '0.25rem',   // 4px
    2: '0.5rem',    // 8px
    3: '0.75rem',   // 12px
    4: '1rem',      // 16px
    5: '1.25rem',   // 20px
    6: '1.5rem',    // 24px
    8: '2rem',      // 32px
    10: '2.5rem',   // 40px
    12: '3rem',     // 48px
    16: '4rem',     // 64px
    20: '5rem',     // 80px
    24: '6rem',     // 96px
  },

  // Typography Scale
  typography: {
    fontFamily: {
      sans: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
      mono: "'Fira Code', 'Courier New', monospace",
    },
    fontSize: {
      xs: '0.75rem',      // 12px
      sm: '0.875rem',     // 14px
      base: '1rem',       // 16px
      lg: '1.125rem',     // 18px
      xl: '1.25rem',      // 20px
      '2xl': '1.5rem',    // 24px
      '3xl': '1.875rem',  // 30px
      '4xl': '2.25rem',   // 36px
      '5xl': '3rem',      // 48px
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    },
    letterSpacing: {
      tight: '-0.015em',
      normal: '0',
      wide: '0.025em',
    },
  },

  // Border Radius
  borderRadius: {
    none: '0',
    sm: '0.25rem',   // 4px
    md: '0.375rem',  // 6px
    lg: '0.5rem',    // 8px
    xl: '0.75rem',   // 12px
    '2xl': '1rem',   // 16px
    full: '9999px',
  },

  // Shadows (Material Design elevation)
  shadows: {
    none: 'none',
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
  },

  // Transitions
  transitions: {
    duration: {
      fast: '150ms',
      normal: '200ms',
      slow: '300ms',
    },
    timing: {
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    },
  },

  // Breakpoints (Bootstrap compatible)
  breakpoints: {
    xs: '0px',
    sm: '640px',   // Mobile landscape
    md: '768px',   // Tablet
    lg: '1024px',  // Desktop
    xl: '1280px',  // Large desktop
    '2xl': '1536px',
  },

  // Z-index Scale
  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modalBackdrop: 1040,
    modal: 1050,
    popover: 1060,
    tooltip: 1070,
  },

  // Component Specific Tokens
  components: {
    button: {
      height: {
        sm: '2rem',      // 32px
        md: '2.5rem',    // 40px
        lg: '3rem',      // 48px
      },
      padding: {
        sm: '0.5rem 1rem',
        md: '0.75rem 1.5rem',
        lg: '1rem 2rem',
      },
    },
    input: {
      height: {
        sm: '2rem',
        md: '2.5rem',
        lg: '3rem',
      },
      padding: {
        sm: '0.5rem 0.75rem',
        md: '0.75rem 1rem',
        lg: '1rem 1.25rem',
      },
    },
    card: {
      padding: {
        sm: '1rem',
        md: '1.5rem',
        lg: '2rem',
      },
    },
  },
};

export type DesignTokens = typeof designTokens;
