/**
 * Shared color tokens for web and mobile.
 * Brand references: CanchApp landing, https://canchapp.dev
 */
export const colors = {
  brand: {
    /** CanchApp primary brand blue. */
    navy: "#142B69",
    /** Deeper navy used for landing text and dark sections. */
    navyDeep: "#0C1421",
    /** Lime accent from the CanchApp landing. */
    lime: "#DEEF00",
  },
  background: {
    /** Warm off-white landing background; softer than pure white. */
    canvas: "#F4F4F0",
    /** White cards and raised surfaces. */
    surface: "#FFFFFF",
  },
  text: {
    primary: "#0C1421",
    secondary: "#515A68",
    inverse: "#FFFFFF",
  },
  border: {
    subtle: "#D8D9D2",
  },
  shadow: {
    card: "rgba(12, 20, 33, 0.04)",
  },
} as const;

/** CSS custom properties consumed by the web app. Values come from `colors`. */
export const cssColorVariables = {
  "--color-brand-navy": colors.brand.navy,
  "--color-brand-navy-deep": colors.brand.navyDeep,
  "--color-brand-lime": colors.brand.lime,
  "--color-canvas": colors.background.canvas,
  "--color-surface": colors.background.surface,
  "--color-text-primary": colors.text.primary,
  "--color-text-secondary": colors.text.secondary,
  "--color-text-inverse": colors.text.inverse,
  "--color-border": colors.border.subtle,
  "--color-shadow-card": colors.shadow.card,
} as const;
