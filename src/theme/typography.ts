import type { TextStyle } from "react-native";

/**
 * Poppins font family names registered in the app root layout.
 */
export const fontFamilies = {
  sans: "Poppins",
  regular: "Poppins-Regular",
  medium: "Poppins-Medium",
  semibold: "Poppins-SemiBold",
  bold: "Poppins-Bold",
} as const;

export const fontWeights = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
} as const;

export const fontSizes = {
  h1: 32,
  h2: 24,
  h3: 20,
  h4: 16,
  bodyLarge: 16,
  bodyMedium: 14,
  bodySmall: 13,
  caption: 11,
} as const;

export const lineHeightMultipliers = {
  h1: 1.2,
  h2: 1.3,
  h3: 1.3,
  h4: 1.4,
  bodyLarge: 1.6,
  bodyMedium: 1.6,
  bodySmall: 1.6,
  caption: 1.4,
} as const;

/**
 * Named typography styles matching the Lingua design theme.
 * Uses explicit weight-specific Poppins fontFamily names for reliable native rendering.
 */
export const typography = {
  h1: {
    fontFamily: fontFamilies.bold,
    fontSize: fontSizes.h1,
    lineHeight: Number((fontSizes.h1 * lineHeightMultipliers.h1).toFixed(1)),
  },
  h2: {
    fontFamily: fontFamilies.semibold,
    fontSize: fontSizes.h2,
    lineHeight: Number((fontSizes.h2 * lineHeightMultipliers.h2).toFixed(1)),
  },
  h3: {
    fontFamily: fontFamilies.semibold,
    fontSize: fontSizes.h3,
    lineHeight: Number((fontSizes.h3 * lineHeightMultipliers.h3).toFixed(1)),
  },
  h4: {
    fontFamily: fontFamilies.medium,
    fontSize: fontSizes.h4,
    lineHeight: Number((fontSizes.h4 * lineHeightMultipliers.h4).toFixed(1)),
  },
  bodyLarge: {
    fontFamily: fontFamilies.regular,
    fontSize: fontSizes.bodyLarge,
    lineHeight: Number(
      (fontSizes.bodyLarge * lineHeightMultipliers.bodyLarge).toFixed(1)
    ),
  },
  bodyMedium: {
    fontFamily: fontFamilies.regular,
    fontSize: fontSizes.bodyMedium,
    lineHeight: Number(
      (fontSizes.bodyMedium * lineHeightMultipliers.bodyMedium).toFixed(1)
    ),
  },
  bodySmall: {
    fontFamily: fontFamilies.regular,
    fontSize: fontSizes.bodySmall,
    lineHeight: Number(
      (fontSizes.bodySmall * lineHeightMultipliers.bodySmall).toFixed(1)
    ),
  },
  caption: {
    fontFamily: fontFamilies.regular,
    fontSize: fontSizes.caption,
    lineHeight: Number(
      (fontSizes.caption * lineHeightMultipliers.caption).toFixed(1)
    ),
  },
} as const satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;
