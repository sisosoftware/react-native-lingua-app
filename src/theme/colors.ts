/**
 * Color palette and semantic tokens from the Lingua design system.
 */
export const palette = {
  primary: {
    linguaPurple: "#6C4EF5",
    linguaDeepPurple: "#5B3BF6",
    linguaBlue: "#4D8BFF",
    linguaGreen: "#21C16B",
  },
  semantic: {
    success: "#21C16B",
    warning: "#FFC800",
    streak: "#FF8A00",
    error: "#FF4D4F",
    info: "#4D8BFF",
  },
  neutrals: {
    textPrimary: "#0D132B",
    textSecondary: "#6B7280",
    border: "#E5E7EB",
    surface: "#F6F7FB",
    background: "#FFFFFF",
  },
} as const;

export const colors = {
  // Primary
  linguaPurple: palette.primary.linguaPurple,
  linguaDeepPurple: palette.primary.linguaDeepPurple,
  linguaBlue: palette.primary.linguaBlue,
  linguaGreen: palette.primary.linguaGreen,
  primary: palette.primary.linguaPurple,
  primaryDeep: palette.primary.linguaDeepPurple,

  // Semantic
  success: palette.semantic.success,
  warning: palette.semantic.warning,
  streak: palette.semantic.streak,
  error: palette.semantic.error,
  info: palette.semantic.info,

  // Neutrals
  textPrimary: palette.neutrals.textPrimary,
  textSecondary: palette.neutrals.textSecondary,
  border: palette.neutrals.border,
  surface: palette.neutrals.surface,
  background: palette.neutrals.background,
} as const;

export type ColorToken = keyof typeof colors;
