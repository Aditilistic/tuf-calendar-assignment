import { useWallCalendarUi } from "../../context/WallCalendarContext.jsx";

export const CalendarLegend = () => {
  const { colors } = useWallCalendarUi();

  const items = [
    { color: colors.accent, label: "Selected" },
    { color: "#f7b731", label: "Holiday" },
    { color: "#22c55e", label: "Has note" },
  ];

  return (
    <div
      style={{
        borderTop: `1px solid ${colors.borderLight}`,
        padding: "10px 24px",
        display: "flex",
        gap: 20,
        flexWrap: "wrap",
      }}
    >
      {items.map(({ color, label }) => (
        <div
          key={label}
          style={{ display: "flex", alignItems: "center", gap: 6 }}
        >
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: color,
            }}
          />
          <span style={{ fontSize: 11, color: colors.muted }}>{label}</span>
        </div>
      ))}
    </div>
  );
};
