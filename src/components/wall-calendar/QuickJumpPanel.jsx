import { MONTH_NAMES } from "../../constants/calendarConstants.js";
import { useWallCalendarUi } from "../../context/WallCalendarContext.jsx";

/**
 * @param {{
 *   year: number,
 *   month: number,
 *   onMonthSelect: (monthIndex: number) => void,
 *   onYearDelta: (delta: number) => void,
 * }} props
 */
export const QuickJumpPanel = ({
  year,
  month,
  onMonthSelect,
  onYearDelta,
}) => {
  const { colors } = useWallCalendarUi();

  return (
    <div
      style={{
        background: colors.card,
        borderRadius: 16,
        border: `1px solid ${colors.cardBorder}`,
        padding: "16px 20px",
      }}
    >
      <div
        style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.1em",
          color: colors.muted,
          textTransform: "uppercase",
          marginBottom: 12,
        }}
      >
        Quick Jump
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 6,
        }}
      >
        {MONTH_NAMES.map((m, i) => (
          <button
            key={m}
            type="button"
            onClick={() => onMonthSelect(i)}
            aria-label={`View ${m} ${year}`}
            aria-current={i === month ? "date" : undefined}
            style={{
              background: i === month ? colors.accent : "none",
              border: `1px solid ${i === month ? colors.accent : colors.borderLight}`,
              borderRadius: 8,
              padding: "6px 4px",
              cursor: "pointer",
              fontSize: 10,
              fontWeight: 500,
              color: i === month ? "#fff" : colors.muted,
              fontFamily: "inherit",
              transition: "all 0.15s",
            }}
          >
            {m.slice(0, 3)}
          </button>
        ))}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginTop: 12,
        }}
      >
        <button
          type="button"
          onClick={() => onYearDelta(-1)}
          aria-label={`Go to year ${year - 1}`}
          style={{
            background: "none",
            border: `1px solid ${colors.borderLight}`,
            borderRadius: 8,
            padding: "4px 10px",
            cursor: "pointer",
            fontSize: 12,
            color: colors.muted,
            fontFamily: "inherit",
          }}
        >
          ‹ {year - 1}
        </button>
        <span
          style={{
            flex: 1,
            textAlign: "center",
            fontSize: 13,
            fontWeight: 600,
            color: colors.text,
          }}
        >
          {year}
        </span>
        <button
          type="button"
          onClick={() => onYearDelta(1)}
          aria-label={`Go to year ${year + 1}`}
          style={{
            background: "none",
            border: `1px solid ${colors.borderLight}`,
            borderRadius: 8,
            padding: "4px 10px",
            cursor: "pointer",
            fontSize: 12,
            color: colors.muted,
            fontFamily: "inherit",
          }}
        >
          {year + 1} ›
        </button>
      </div>
    </div>
  );
};
