import { MONTH_NAMES } from "../../constants/calendarConstants.js";
import { useWallCalendarUi } from "../../context/WallCalendarContext.jsx";

/**
 * @param {{
 *   year: number,
 *   month: number,
 *   imgData: { gradient: string, label: string, emoji: string },
 *   onNavigate: (dir: -1 | 1) => void,
 *   cardFillColor: string,
 *   navDisabled?: boolean,
 * }} props
 */
export const CalendarHero = ({
  year,
  month,
  imgData,
  onNavigate,
  cardFillColor,
  navDisabled = false,
}) => {
  const { isMobile } = useWallCalendarUi();

  return (
    <div
      style={{
        height: isMobile ? 180 : 240,
        background: imgData.gradient,
        position: "relative",
        overflow: "hidden",
        transition: "background 0.6s ease",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.04)",
          top: -60,
          left: -40,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 140,
          height: 140,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.06)",
          bottom: -40,
          right: 60,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 20,
          left: 24,
          fontSize: isMobile ? 32 : 40,
          opacity: 0.9,
        }}
        aria-hidden
      >
        {imgData.emoji}
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          padding: isMobile ? "16px 20px" : "20px 28px",
          textAlign: "right",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-playfair), serif",
            fontSize: isMobile ? 28 : 38,
            fontWeight: 700,
            color: "rgba(255,255,255,0.95)",
            lineHeight: 1,
            letterSpacing: "-0.02em",
            textShadow: "0 2px 20px rgba(0,0,0,0.3)",
          }}
        >
          {MONTH_NAMES[month]}
        </div>
        <div
          style={{
            fontSize: isMobile ? 14 : 16,
            color: "rgba(255,255,255,0.65)",
            fontWeight: 300,
            letterSpacing: "0.15em",
            marginTop: 4,
          }}
        >
          {year}
        </div>
      </div>

      <svg
        style={{
          position: "absolute",
          bottom: -2,
          left: 0,
          width: "100%",
          height: 40,
        }}
        viewBox="0 0 400 40"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M0,40 L0,20 Q100,0 200,20 Q300,40 400,20 L400,40 Z"
          fill={cardFillColor}
        />
      </svg>

      <div
        style={{
          position: "absolute",
          bottom: 8,
          left: 0,
          display: "flex",
          gap: 6,
          padding: "0 20px",
        }}
      >
        <button
          type="button"
          onClick={() => onNavigate(-1)}
          disabled={navDisabled}
          aria-label="Previous month"
          aria-busy={navDisabled}
          style={{
            background: "rgba(255,255,255,0.15)",
            border: "1px solid rgba(255,255,255,0.25)",
            borderRadius: 8,
            width: 32,
            height: 32,
            color: "#fff",
            cursor: navDisabled ? "wait" : "pointer",
            opacity: navDisabled ? 0.45 : 1,
            fontSize: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backdropFilter: "blur(4px)",
            transition: "background 0.2s",
          }}
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => onNavigate(1)}
          disabled={navDisabled}
          aria-label="Next month"
          aria-busy={navDisabled}
          style={{
            background: "rgba(255,255,255,0.15)",
            border: "1px solid rgba(255,255,255,0.25)",
            borderRadius: 8,
            width: 32,
            height: 32,
            color: "#fff",
            cursor: navDisabled ? "wait" : "pointer",
            opacity: navDisabled ? 0.45 : 1,
            fontSize: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backdropFilter: "blur(4px)",
            transition: "background 0.2s",
          }}
        >
          →
        </button>
        <div style={{ display: "flex", alignItems: "center", marginLeft: 6 }}>
          <span
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,0.5)",
              letterSpacing: "0.08em",
            }}
          >
            {imgData.label}
          </span>
        </div>
      </div>
    </div>
  );
};
