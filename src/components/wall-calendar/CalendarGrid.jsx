import { DAY_LABELS } from "../../constants/calendarConstants.js";
import { useWallCalendarUi } from "../../context/WallCalendarContext.jsx";
import { CalendarDayCell } from "./CalendarDayCell.jsx";

/**
 * @param {{
 *   gridRef: React.RefObject<HTMLDivElement | null>,
 *   year: number,
 *   month: number,
 *   weekRows: Array<Array<{ day: number, currentMonth: boolean }>>,
 *   today: Date,
 *   rangeStart: Date | null,
 *   rangeEnd: Date | null,
 *   hoveredDay: number | null,
 *   setHoveredDay: (v: number | null) => void,
 *   onDayClick: (day: number) => void,
 *   notes: Record<string, string[]>,
 * }} props
 */
export const CalendarGrid = ({
  gridRef,
  year,
  month,
  weekRows,
  today,
  rangeStart,
  rangeEnd,
  hoveredDay,
  setHoveredDay,
  onDayClick,
  notes,
}) => {
  const { colors, isMobile } = useWallCalendarUi();

  return (
    <div
      ref={gridRef}
      style={{
        padding: isMobile ? "12px 12px 16px" : "16px 24px 24px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          marginBottom: 6,
        }}
        role="row"
      >
        {DAY_LABELS.map((d, i) => (
          <div
            key={d}
            style={{
              textAlign: "center",
              fontSize: isMobile ? 10 : 11,
              fontWeight: 600,
              letterSpacing: "0.08em",
              padding: "6px 0",
              color:
                i === 5
                  ? colors.satColor
                  : i === 6
                    ? colors.sunColor
                    : colors.muted,
              textTransform: "uppercase",
            }}
            role="columnheader"
          >
            {d}
          </div>
        ))}
      </div>

      {weekRows.map((row, ri) => (
        <div
          key={ri}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            marginBottom: 2,
          }}
          role="row"
        >
          {row.map(({ day, currentMonth }, ci) => (
            <CalendarDayCell
              key={`${ri}-${ci}-${day}-${currentMonth}`}
              day={day}
              currentMonth={currentMonth}
              colIdx={ci}
              year={year}
              month={month}
              today={today}
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              hoveredDay={hoveredDay}
              onHoverDay={setHoveredDay}
              onDayClick={onDayClick}
              notes={notes}
            />
          ))}
        </div>
      ))}
    </div>
  );
};
