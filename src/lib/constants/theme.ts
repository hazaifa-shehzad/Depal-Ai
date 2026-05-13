export const THEME = {
  colors: {
    background: "#F8FAFC",
    surface: "#FFFFFF",
    surfaceMuted: "#F1F5F9",
    primary: "#2563EB",
    primaryDark: "#1D4ED8",
    secondary: "#14B8A6",
    text: "#0F172A",
    textMuted: "#64748B",
    border: "#E2E8F0",
    success: "#16A34A",
    warning: "#F59E0B",
    danger: "#DC2626",
    info: "#0284C7",
  },
  radius: {
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.25rem",
    card: "1.5rem",
  },
  shadow: {
    card: "0 18px 45px rgba(15, 23, 42, 0.08)",
    soft: "0 10px 25px rgba(15, 23, 42, 0.06)",
  },
} as const;

export const RISK_COLORS = {
  low: THEME.colors.success,
  medium: THEME.colors.warning,
  high: THEME.colors.danger,
} as const;
