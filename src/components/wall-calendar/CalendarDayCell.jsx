import {
  getHolidayLabel,
  isDateInRangeBand,
  isSameCalendarDay,
  isTodayCell,
} from "../../utils/dateRange.js";
import { HOLIDAYS } from "../../constants/calendarConstants.js";
import { useWallCalendarUi } from "../../context/WallCalendarContext.jsx";

/**
 * @param {{
 *   day: number,
 *   currentMonth: boolean,
 *   colIdx: number,
 *   year: number,
 *   month: number,
 *   today: Date,
 *   rangeStart: Date | null,
 *   rangeEnd: Date | null,
 *   hoveredDay: number | null,
 *   onHoverDay: (day: number | null) => void,
 *   onDayClick: (day: number) => void,
 *   notes: Record<string, string[]>,
 * }} props
 */
export const CalendarDayCell = ({
  day,
  currentMonth,
  colIdx,
  year,
  month,
  today,
  rangeStart,
  rangeEnd,
  hoveredDay,
  onHoverDay,
  onDayClick,
  notes,
}) => {
  const { colors, isMobile } = useWallCalendarUi();

  const isSat = colIdx === 5;
  const isSun = colIdx === 6;
  const inRange =
    currentMonth &&
    isDateInRangeBand(day, year, month, rangeStart, rangeEnd, hoveredDay);
  const isStart =
    currentMonth && isSameCalendarDay(day, year, month, rangeStart);
  const isEnd = currentMonth && isSameCalendarDay(day, year, month, rangeEnd);
  const todayFlag = currentMonth && isTodayCell(today, day, year, month);
  const holiday = currentMonth
    ? getHolidayLabel(month, day, HOLIDAYS)
    : null;
  const hovered = currentMonth && hoveredDay === day;

  const isEndpoint = isStart || isEnd;
  const hasHoverPreview =
    currentMonth &&
    rangeStart &&
    !rangeEnd &&
    hoveredDay &&
    new Date(year, month, day) >= rangeStart &&
    day <= hoveredDay;

  const dateKey = new Date(year, month, day).toDateString();
  const hasNoteForDay = Boolean(notes[dateKey]);

  const handleClick = () => {
    if (currentMonth) onDayClick(day);
  };

  const handleMouseEnter = () => {
    if (currentMonth) onHoverDay(day);
  };

  const handleMouseLeave = () => {
    onHoverDay(null);
  };

  const handleKeyDown = (e) => {
    if (!currentMonth) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onDayClick(day);
    }
  };

  return (
    <div
      role={currentMonth ? "button" : undefined}
      tabIndex={currentMonth ? 0 : undefined}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={handleKeyDown}
      aria-label={
        currentMonth
          ? `${day}${holiday ? `, ${holiday}` : ""}${todayFlag ? ", today" : ""}`
          : undefined
      }
      aria-current={todayFlag && currentMonth ? "date" : undefined}
      title={holiday || undefined}
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: isMobile ? 38 : 46,
        cursor: currentMonth ? "pointer" : "default",
        borderRadius: isStart
          ? "10px 0 0 10px"
          : isEnd
            ? "0 10px 10px 0"
            : inRange || hasHoverPreview
              ? 0
              : 10,
        background: isEndpoint
          ? colors.accent
          : inRange || hasHoverPreview
            ? colors.rangeInner
            : hovered && currentMonth
              ? colors.accentLight
              : "transparent",
        transition: "background 0.12s",
      }}
    >
      <span
        style={{
          fontSize: isMobile ? 12 : 14,
          fontWeight: isEndpoint ? 600 : todayFlag ? 600 : 400,
          color: isEndpoint
            ? "#fff"
            : !currentMonth
              ? colors.muted
              : todayFlag
                ? colors.accent
                : isSat
                  ? colors.satColor
                  : isSun
                    ? colors.sunColor
                    : colors.text,
          lineHeight: 1,
          zIndex: 1,
          position: "relative",
        }}
      >
        {day}
      </span>

      {todayFlag && !isEndpoint && (
        <div
          style={{
            position: "absolute",
            bottom: 5,
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: colors.accent,
            opacity: 0.7,
          }}
          aria-hidden
        />
      )}

      {holiday && currentMonth && (
        <div
          style={{
            position: "absolute",
            top: 3,
            right: 4,
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: "#f7b731",
          }}
          aria-hidden
        />
      )}

      {hasNoteForDay && currentMonth && (
        <div
          style={{
            position: "absolute",
            bottom: 3,
            right: 4,
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: "#22c55e",
          }}
          aria-hidden
        />
      )}
    </div>
  );
};
