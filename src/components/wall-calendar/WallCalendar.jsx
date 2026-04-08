import { useEffect, useMemo, useRef, useState } from "react";
import { MONTH_IMAGES } from "../../constants/calendarConstants.js";
import { WallCalendarProvider } from "../../context/WallCalendarContext.jsx";
import { useIsMobile } from "../../hooks/useIsMobile.js";
import { usePersistedNotes } from "../../hooks/usePersistedNotes.js";
import { getCalendarColors } from "../../theme/calendarColors.js";
import { buildWeekRows } from "../../utils/calendarMath.js";
import { getNoteStorageKey } from "../../utils/dateRange.js";
import { CalendarGrid } from "./CalendarGrid.jsx";
import { CalendarHero } from "./CalendarHero.jsx";
import { CalendarLegend } from "./CalendarLegend.jsx";
import { NotesPanel } from "./NotesPanel.jsx";
import { QuickJumpPanel } from "./QuickJumpPanel.jsx";
import { SelectedRangeBanner } from "./SelectedRangeBanner.jsx";
import { TodayStatsCard } from "./TodayStatsCard.jsx";
import { WallCalendarHeader } from "./WallCalendarHeader.jsx";

/** Half-duration of one swing (out or in) for the spiral “page peel” animation. */
const FLIP_HALF_MS = 460;

/**
 * Fixed wire-o strip — hinge line for the month “page” below.
 * @param {{ isMobile: boolean, borderColor: string }} props
 */
const SpiralBinding = ({ isMobile, borderColor }) => {
  const ringCount = isMobile ? 15 : 22;
  return (
    <div
      aria-hidden
      style={{
        display: "flex",
        justifyContent: "center",
        gap: isMobile ? 5 : 6,
        padding: isMobile ? "9px 10px 7px" : "11px 16px 9px",
        background: "linear-gradient(180deg, #242424 0%, #0b0b0b 100%)",
        borderBottom: `1px solid ${borderColor}`,
        borderRadius: "20px 20px 0 0",
      }}
    >
      {Array.from({ length: ringCount }, (_, i) => (
        <div
          key={i}
          style={{
            width: isMobile ? 6 : 7,
            height: isMobile ? 10 : 12,
            borderRadius: 3,
            border: "2px solid #2d2d2d",
            background: "linear-gradient(180deg, #4a4a4a 0%, #121212 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.12), 0 1px 2px rgba(0,0,0,0.4)",
          }}
        />
      ))}
    </div>
  );
};

export default function WallCalendar() {
  const today = new Date();
  const baseline = useMemo(() => new Date(), []);
  const [currentDate, setCurrentDate] = useState(() => ({
    year: baseline.getFullYear(),
    month: baseline.getMonth(),
  }));
  const [rangeStart, setRangeStart] = useState(null);
  const [rangeEnd, setRangeEnd] = useState(null);
  const [hoveredDay, setHoveredDay] = useState(null);
  const [notes, setNotes] = usePersistedNotes();
  const [noteInput, setNoteInput] = useState("");
  const isMobile = useIsMobile();
  const [animating, setAnimating] = useState(false);
  /** Degrees for rotateX; pivot at top (spiral), like a wall-calendar page. */
  const [pageRotateX, setPageRotateX] = useState(0);
  const [flipSnap, setFlipSnap] = useState(false);
  const [showRangeLabel, setShowRangeLabel] = useState(false);
  const [theme, setTheme] = useState(
    /** @type {'light' | 'dark'} */ ("light"),
  );
  const gridRef = useRef(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { year, month } = currentDate;
  const weekRows = useMemo(() => buildWeekRows(year, month), [year, month]);
  const imgData = MONTH_IMAGES[month];

  const isDark = theme === "dark";
  const colors = useMemo(() => getCalendarColors(isDark), [isDark]);

  const clearSelectionAfterFlip = () => {
    setRangeStart(null);
    setRangeEnd(null);
    setShowRangeLabel(false);
    setHoveredDay(null);
  };

  /**
   * @param {-1 | 1} dir
   * @param {() => void} applyNewDate
   */
  const runMonthFlip = (dir, applyNewDate) => {
    if (animating) return;

    if (reduceMotion) {
      applyNewDate();
      clearSelectionAfterFlip();
      return;
    }

    setAnimating(true);
    setFlipSnap(false);
    /** Current sheet swings away: bottom lifts toward/through the viewer when going forward. */
    setPageRotateX(82 * dir);

    window.setTimeout(() => {
      applyNewDate();
      setFlipSnap(true);
      /** New sheet starts from the opposite side of the hinge and settles flat. */
      setPageRotateX(-82 * dir);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setFlipSnap(false);
          setPageRotateX(0);
        });
      });

      window.setTimeout(() => {
        setAnimating(false);
        clearSelectionAfterFlip();
      }, FLIP_HALF_MS);
    }, FLIP_HALF_MS);
  };

  const handleHeroNavigate = (dir) => {
    runMonthFlip(dir, () => {
      setCurrentDate((prev) => {
        let m = prev.month + dir;
        let y = prev.year;
        if (m > 11) {
          m = 0;
          y++;
        }
        if (m < 0) {
          m = 11;
          y--;
        }
        return { year: y, month: m };
      });
    });
  };

  const goToMonth = (targetYear, targetMonth) => {
    const raw = (targetYear - year) * 12 + (targetMonth - month);
    if (raw === 0) return;
    const dir = /** @type {-1 | 1} */ (raw > 0 ? 1 : -1);
    runMonthFlip(dir, () =>
      setCurrentDate({ year: targetYear, month: targetMonth }),
    );
  };

  const handleDayClick = (day) => {
    const d = new Date(year, month, day);
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(d);
      setRangeEnd(null);
      setShowRangeLabel(false);
      return;
    }
    if (d < rangeStart) {
      setRangeEnd(rangeStart);
      setRangeStart(d);
    } else {
      setRangeEnd(d);
    }
    setShowRangeLabel(true);
  };

  const noteKey = getNoteStorageKey(rangeStart, rangeEnd);

  const handleSaveNote = () => {
    if (!noteKey || !noteInput.trim()) return;
    setNotes((prev) => ({
      ...prev,
      [noteKey]: [...(prev[noteKey] || []), noteInput.trim()],
    }));
    setNoteInput("");
  };

  const handleDeleteNote = (key, idx) => {
    setNotes((prev) => {
      const arr = [...(prev[key] || [])];
      arr.splice(idx, 1);
      if (arr.length === 0) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: arr };
    });
  };

  const handleClearRange = () => {
    setRangeStart(null);
    setRangeEnd(null);
    setShowRangeLabel(false);
  };

  const handleGoToToday = () => {
    goToMonth(today.getFullYear(), today.getMonth());
  };

  const contextValue = useMemo(
    () => ({
      colors,
      isMobile,
      isDark,
      setTheme,
    }),
    [colors, isMobile, isDark],
  );

  return (
    <WallCalendarProvider value={contextValue}>
      <div
        style={{
          minHeight: "100vh",
          background: colors.bg,
          padding: isMobile ? "12px 6px" : "32px 24px",
          fontFamily:
            "var(--font-dm-sans), 'Helvetica Neue', Arial, sans-serif",
          transition: "background 0.3s",
        }}
      >
        <WallCalendarHeader />

        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 320px",
            gap: isMobile ? 16 : 24,
          }}
        >
          <div
            style={{
              background: colors.card,
              borderRadius: 20,
              border: `1px solid ${colors.cardBorder}`,
              overflow: animating ? "visible" : "hidden",
              boxShadow: isDark
                ? "0 4px 40px rgba(0,0,0,0.5)"
                : "0 4px 40px rgba(0,0,0,0.08)",
            }}
          >
            <SpiralBinding
              isMobile={isMobile}
              borderColor={colors.cardBorder}
            />
            <div
              style={{
                perspective: isMobile ? 1100 : 1500,
                perspectiveOrigin: "50% 0%",
                transformStyle: "preserve-3d",
              }}
            >
              <div
                style={{
                  transform: `rotateX(${pageRotateX}deg) translateZ(0)`,
                  transformOrigin: "50% 0%",
                  transformStyle: "preserve-3d",
                  transition: flipSnap
                    ? "none"
                    : `transform ${FLIP_HALF_MS}ms cubic-bezier(0.34, 0.02, 0.2, 1)`,
                  willChange: animating ? "transform" : "auto",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  boxShadow: animating
                    ? isDark
                      ? "0 24px 48px rgba(0,0,0,0.55)"
                      : "0 22px 40px rgba(15,12,8,0.18)"
                    : "none",
                }}
              >
                <CalendarHero
                  year={year}
                  month={month}
                  imgData={imgData}
                  onNavigate={handleHeroNavigate}
                  cardFillColor={colors.card}
                  navDisabled={animating}
                />

                {showRangeLabel && rangeStart && rangeEnd && (
                  <SelectedRangeBanner
                    rangeStart={rangeStart}
                    rangeEnd={rangeEnd}
                    onClear={handleClearRange}
                  />
                )}

                <CalendarGrid
                  gridRef={gridRef}
                  year={year}
                  month={month}
                  weekRows={weekRows}
                  today={today}
                  rangeStart={rangeStart}
                  rangeEnd={rangeEnd}
                  hoveredDay={hoveredDay}
                  setHoveredDay={setHoveredDay}
                  onDayClick={handleDayClick}
                  notes={notes}
                />

                <CalendarLegend />
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <QuickJumpPanel
              year={year}
              month={month}
              onMonthSelect={(i) => goToMonth(year, i)}
              onYearDelta={(delta) => goToMonth(year + delta, month)}
            />

            <NotesPanel
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              noteInput={noteInput}
              onNoteInputChange={setNoteInput}
              onSaveNote={handleSaveNote}
              onDeleteNote={handleDeleteNote}
              notes={notes}
            />

            <TodayStatsCard
              today={today}
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              onGoToToday={handleGoToToday}
            />
          </div>
        </div>
      </div>
    </WallCalendarProvider>
  );
}
