import type { CSSProperties } from "react";

export const designTokens = {
  color: {
    canvas: "#0F0F0D",
    canvasSoft: "#171411",
    surface: "#181714",
    surfaceRaised: "#1F1B17",
    surfaceGlass: "rgba(24, 23, 20, 0.82)",
    border: "#2E2822",
    borderStrong: "#4B3B2F",
    text: "#EDE8DC",
    textSoft: "#BFB9AD",
    textMuted: "#8A8478",
    brand: "#C0501F",
    brandHover: "#D7602A",
    gold: "#C8A84B",
    burgundy: "#6C2A38",
    success: "#22C55E",
    danger: "#EF4444",
    info: "#3B82F6",
    lightCanvas: "#FFFFFF",
    lightSurface: "#F8F6F1",
    lightSurfaceRaised: "#F2EFE9",
    lightText: "#0E0E0C",
    lightTextSoft: "#2C2B27",
    lightTextMuted: "#706E67",
  },
  font: {
    body: "'Montserrat', 'Outfit', system-ui, sans-serif",
    heading: "'Cormorant', 'Playfair Display', Georgia, serif",
  },
  radius: {
    xs: 4,
    sm: 6,
    md: 8,
    lg: 12,
    pill: 999,
  },
  shadow: {
    sm: "0 1px 2px rgba(0,0,0,0.18)",
    md: "0 8px 24px rgba(0,0,0,0.24)",
    lg: "0 18px 48px rgba(0,0,0,0.32)",
    focus: "0 0 0 3px rgba(192,80,31,0.28)",
  },
  space: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    "2xl": 48,
    "3xl": 64,
  },
  transition: {
    fast: "150ms ease",
    base: "220ms ease",
    slow: "420ms cubic-bezier(.2,.8,.2,1)",
  },
} as const;

export const adminTheme = {
  bg: designTokens.color.canvas,
  blue: designTokens.color.info,
  brd: designTokens.color.border,
  gold: designTokens.color.gold,
  green: designTokens.color.success,
  mid: designTokens.color.textMuted,
  red: designTokens.color.danger,
  sur: designTokens.color.surface,
  sur2: designTokens.color.surfaceRaised,
  terra: designTokens.color.brand,
  txt: designTokens.color.text,
  txt2: designTokens.color.textSoft,
} as const;

export function inputStyle(): CSSProperties {
  return {
    background: adminTheme.sur2,
    border: `1px solid ${adminTheme.brd}`,
    borderRadius: designTokens.radius.sm,
    boxSizing: "border-box",
    color: adminTheme.txt,
    fontFamily: "inherit",
    fontSize: 13,
    outline: "none",
    padding: "9px 12px",
    width: "100%",
  };
}
