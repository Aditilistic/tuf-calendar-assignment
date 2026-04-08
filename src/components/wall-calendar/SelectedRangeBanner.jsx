import { formatRangeDisplay } from "../../utils/dateRange.js";
import { useWallCalendarUi } from "../../context/WallCalendarContext.jsx";

/**
 * @param {{
 *   rangeStart: Date,
 *   rangeEnd: Date,
 *   onClear: () => void,
 * }} props
 */
export const SelectedRangeBanner = ({ rangeStart, rangeEnd, onClear }) => {
  const { colors } = useWallCalendarUi();

  return (
    <div
      style={{
        background: colors.accentLight,
        borderBottom: `1px solid ${colors.borderLight}`,
        padding: "8px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <span style={{ fontSize: 13, color: colors.accent, fontWeight: 500 }}>
        📅 {formatRangeDisplay(rangeStart, rangeEnd)} selected
      </span>
      <button
        type="button"
        onClick={onClear}
        aria-label="Clear selected date range"
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: 12,
          color: colors.muted,
          fontFamily: "inherit",
        }}
      >
        Clear
      </button>
    </div>
  );
};
