import { useWallCalendarUi } from "../../context/WallCalendarContext.jsx";

export const WallCalendarHeader = () => {
  const { colors, isDark, setTheme } = useWallCalendarUi();

  const handleToggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        maxWidth: 1100,
        margin: "0 auto 20px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: colors.accent,
          }}
        />
        <span
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: colors.muted,
          }}
        >
          Wall Calendar
        </span>
      </div>
      <button
        type="button"
        onClick={handleToggleTheme}
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        style={{
          background: "none",
          border: `1px solid ${colors.cardBorder}`,
          borderRadius: 20,
          padding: "5px 14px",
          cursor: "pointer",
          fontSize: 12,
          color: colors.muted,
          fontFamily: "inherit",
          transition: "all 0.2s",
        }}
      >
        {isDark ? "☀ Light" : "◐ Dark"}
      </button>
    </div>
  );
};
