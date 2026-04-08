import { createContext, useContext } from "react";

/** @typedef {ReturnType<import('../theme/calendarColors.js').getCalendarColors>} CalendarColors */

/**
 * @typedef {object} WallCalendarContextValue
 * @property {CalendarColors} colors
 * @property {boolean} isMobile
 * @property {boolean} isDark
 * @property {(value: 'light' | 'dark') => void} setTheme
 */

/** @type {React.Context<WallCalendarContextValue | null>} */
export const WallCalendarContext = createContext(null);

export const useWallCalendarUi = () => {
  const ctx = useContext(WallCalendarContext);
  if (!ctx) {
    throw new Error("useWallCalendarUi must be used within WallCalendarProvider");
  }
  return ctx;
};

/**
 * @param {{ children: React.ReactNode, value: WallCalendarContextValue }} props
 */
export const WallCalendarProvider = ({ children, value }) => (
  <WallCalendarContext.Provider value={value}>{children}</WallCalendarContext.Provider>
);
