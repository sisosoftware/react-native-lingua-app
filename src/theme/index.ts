import { colors, palette } from "./colors";
import { radius } from "./radius";
import { shadows } from "./shadows";
import { spacing } from "./spacing";
import {
  fontFamilies,
  fontSizes,
  fontWeights,
  lineHeightMultipliers,
  typography,
} from "./typography";

export {
  colors,
  fontFamilies,
  fontSizes,
  fontWeights,
  lineHeightMultipliers,
  palette,
  radius,
  shadows,
  spacing,
  typography,
};

export type { ColorToken } from "./colors";
export type { RadiusToken } from "./radius";
export type { ShadowToken } from "./shadows";
export type { SpacingToken } from "./spacing";
export type { TypographyVariant } from "./typography";

export const theme = {
  colors,
  palette,
  fontFamilies,
  fontWeights,
  fontSizes,
  lineHeightMultipliers,
  typography,
  spacing,
  radius,
  shadows,
} as const;
