// Centralised design tokens for Astro Mantra.
// Mirrors /app/design_guidelines.json so screens stay consistent.

export const colors = {
  bg: "#0A0512",
  surface1: "#170D26",
  surface2: "#23153A",
  surface3: "#3B265E",
  gold: "#D4AF37",
  goldDim: "rgba(212, 175, 55, 0.15)",
  goldBorder: "rgba(212, 175, 55, 0.3)",
  purple: "#6A1B9A",
  textPrimary: "#F5F0FA",
  textSecondary: "#B3A6C7",
  textMuted: "#7A6B91",
  border: "rgba(255, 255, 255, 0.10)",
  success: "#03DAC6",
  error: "#CF6679",
  liveRed: "#FF3B6B",
  tabBarBg: "rgba(10, 5, 18, 0.95)",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  screen: 24,
} as const;

export const radii = {
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  pill: 9999,
} as const;

export const fonts = {
  heading: "PlayfairDisplay_700Bold",
  bodyBold: "Manrope_700Bold",
  bodyRegular: "Manrope_400Regular",
} as const;

export const type = {
  h1: {
    fontSize: 32,
    lineHeight: 40,
    fontFamily: fonts.heading,
    color: colors.textPrimary,
  },
  h2: {
    fontSize: 24,
    lineHeight: 32,
    fontFamily: fonts.heading,
    color: colors.textPrimary,
  },
  h3: {
    fontSize: 18,
    lineHeight: 26,
    fontFamily: fonts.heading,
    color: colors.gold,
  },
  bodyLarge: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.bodyRegular,
    color: colors.textPrimary,
  },
  bodyMedium: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.bodyRegular,
    color: colors.textSecondary,
  },
  bodySmall: {
    fontSize: 12,
    lineHeight: 18,
    fontFamily: fonts.bodyRegular,
    color: colors.textSecondary,
  },
  overline: {
    fontSize: 10,
    lineHeight: 14,
    fontFamily: fonts.bodyBold,
    color: colors.gold,
    textTransform: "uppercase" as const,
    letterSpacing: 1.5,
  },
} as const;

export const shadows = {
  goldGlow: {
    shadowColor: colors.gold,
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },
} as const;
