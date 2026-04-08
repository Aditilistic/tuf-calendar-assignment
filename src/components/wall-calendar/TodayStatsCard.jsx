import { MONTH_NAMES } from "../../constants/calendarConstants.js";
import { useWallCalendarUi } from "../../context/WallCalendarContext.jsx";

/**
 * @param {{
 *   today: Date,
 *   rangeStart: Date | null,
 *   rangeEnd: Date | null,
 *   onGoToToday: () => void,
 * }} props
 */
export const TodayStatsCard = ({
  today,
  rangeStart,
  rangeEnd,
  onGoToToday,
}) => {
  const { colors } = useWallCalendarUi();

  const daySpan =
    rangeStart && rangeEnd
      ? Math.round((rangeEnd.getTime() - rangeStart.getTime()) / (1000 * 60 * 60 * 24))
      : null;

  return (
    <div
      style={{
        background: colors.card,
        borderRadius: 16,
        border: `1px solid ${colors.cardBorder}`,
        padding: "14px 20px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{ fontSize: 11, color: colors.muted, fontWeight: 500 }}
          >
            Today
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: colors.text,
              fontFamily: "var(--font-playfair), serif",
            }}
          >
            {today.getDate()}
          </div>
          <div style={{ fontSize: 12, color: colors.muted }}>
            {MONTH_NAMES[today.getMonth()]} {today.getFullYear()}
          </div>
        </div>
        <button
          type="button"
          onClick={onGoToToday}
          aria-label="Jump calendar to today"
          style={{
            background: colors.accentLight,
            border: `1px solid ${colors.accent}33`,
            borderRadius: 10,
            padding: "8px 14px",
            cursor: "pointer",
            fontSize: 12,
            color: colors.accent,
            fontFamily: "inherit",
            fontWeight: 500,
          }}
        >
          Go to today
        </button>
      </div>
      {rangeStart && rangeEnd && daySpan !== null && (
        <div
          style={{
            marginTop: 12,
            paddingTop: 12,
            borderTop: `1px solid ${colors.borderLight}`,
            fontSize: 12,
            color: colors.muted,
          }}
        >
          <span style={{ color: colors.text, fontWeight: 500 }}>{daySpan}</span>{" "}
          days selected in range
        </div>
      )}
    </div>
  );
};
