/**
 * @param {boolean} isDark
 */
export const getCalendarColors = (isDark) => ({
  bg: isDark ? "#0d0d0d" : "#f5f3ef",
  card: isDark ? "#181818" : "#ffffff",
  cardBorder: isDark ? "#2a2a2a" : "#e8e4dc",
  text: isDark ? "#f0ede8" : "#1a1714",
  muted: isDark ? "#666" : "#9a9690",
  accent: "#0077ff",
  accentLight: isDark ? "rgba(0,119,255,0.18)" : "rgba(0,119,255,0.08)",
  rangeInner: isDark ? "rgba(0,119,255,0.12)" : "rgba(0,119,255,0.06)",
  todayBg: isDark ? "#1a1a1a" : "#fafafa",
  satColor: "#0077ff",
  sunColor: isDark ? "#ff6b6b" : "#e53e3e",
  noteBg: isDark ? "#1e1e1e" : "#fafaf7",
  noteCard: isDark ? "#252525" : "#f0ede8",
  borderLight: isDark ? "#232323" : "#ede9e0",
});
