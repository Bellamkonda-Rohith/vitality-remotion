export const COLORS = {
  lightCanvas: "#F8FAFC",
  cardSurface: "#FFFFFF",
  borderSubtle: "#E2E8F0",
  ink: "#0F172A",
  inkMuted: "#475569",
  primaryBlue: "#2E5BFF",
  periwinkleTint: "#EEF2FF",
  deepNavy: "#1E3A8A",
  hookPurple: "#6D28D9",
  alertRed: "#EF4444",
  alertWash: "#FEE2E2",
  emerald: "#10B981",
  amber: "#F59E0B",
  darkCanvas: "#000000",
  darkCard: "rgba(15, 23, 42, 0.78)",
  white: "#FFFFFF",
} as const;

export const PM_COLORS = {
  bg: "#FFFFFF",
  surface: "#F4F4F5",
  ink: "#070708",
  black: "#070708",
  muted: "#6B7280",
  border: "#E5E5E5",
  orange: "#FF6B00",
  orangeGlow: "#FF8A3D",
  brandOrange: "#FF6B00",
  orangeWash: "#FFF7ED",
  destructive: "#E40014",
} as const;

export const RISO_COLORS = {
  cream: "#F5F2EB",
  paperWhite: "#FAF8F3",
  ink: "#111111",
  coral: "#FF3B30",
  lime: "#D9FF00",
  teal: "#0D9488",
  muted: "#57534E",
} as const;

export const SHADOWS = {
  card: "0 20px 50px rgba(15, 23, 42, 0.07), 0 4px 12px rgba(15, 23, 42, 0.03)",
  blueGlow: "0 0 60px rgba(46, 91, 255, 0.45)",
  brutal: "6px 6px 0px #111111",
  orangeGlow: "0 0 50px rgba(249, 115, 22, 0.45)",
} as const;

export const SPRING_CONFIGS = {
  snappy: { damping: 18, stiffness: 220, mass: 0.7 },
  smooth: { damping: 22, stiffness: 140, mass: 0.9 },
  punch: { damping: 14, stiffness: 260, mass: 0.6 },
} as const;
