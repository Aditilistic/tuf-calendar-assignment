import { MONTH_NAMES } from "../constants/calendarConstants.js";

/**
 * @param {Date | null} rangeStart
 * @param {Date | null} rangeEnd
 * @returns {string | null}
 */
export const getNoteStorageKey = (rangeStart, rangeEnd) => {
  if (!rangeStart) return null;
  if (rangeEnd) {
    return `${rangeStart.toDateString()}__${rangeEnd.toDateString()}`;
  }
  return rangeStart.toDateString();
};

/**
 * @param {Date | null} rangeStart
 * @param {Date | null} rangeEnd
 * @returns {string}
 */
export const formatRangeDisplay = (rangeStart, rangeEnd) => {
  if (!rangeStart) return "";
  if (!rangeEnd) {
    return `${rangeStart.getDate()} ${MONTH_NAMES[rangeStart.getMonth()]}`;
  }
  return `${rangeStart.getDate()} ${MONTH_NAMES[rangeStart.getMonth()].slice(0, 3)} → ${rangeEnd.getDate()} ${MONTH_NAMES[rangeEnd.getMonth()].slice(0, 3)}`;
};

/**
 * @param {number} day
 * @param {number} year
 * @param {number} month 0-indexed
 * @param {Date | null} rangeStart
 * @param {Date | null} rangeEnd
 * @param {number | null} hoveredDay
 * @returns {boolean}
 */
export const isDateInRangeBand = (
  day,
  year,
  month,
  rangeStart,
  rangeEnd,
  hoveredDay,
) => {
  const d = new Date(year, month, day);
  const end =
    rangeEnd ||
    (hoveredDay ? new Date(year, month, hoveredDay) : null);
  if (!rangeStart || !end) return false;
  const s = rangeStart < end ? rangeStart : end;
  const e = rangeStart < end ? end : rangeStart;
  return d > s && d < e;
};

/**
 * @param {number} day
 * @param {number} year
 * @param {number} month
 * @param {Date | null} anchor
 * @returns {boolean}
 */
export const isSameCalendarDay = (day, year, month, anchor) => {
  if (!anchor) return false;
  const d = new Date(year, month, day);
  return d.toDateString() === anchor.toDateString();
};

/**
 * @param {Date} today
 * @param {number} day
 * @param {number} year
 * @param {number} month
 * @returns {boolean}
 */
export const isTodayCell = (today, day, year, month) =>
  today.getFullYear() === year &&
  today.getMonth() === month &&
  today.getDate() === day;

/**
 * @param {number} month 0-indexed
 * @param {number} day
 * @param {Record<string, string>} holidays
 * @returns {string | undefined}
 */
export const getHolidayLabel = (month, day, holidays) =>
  holidays[`${month + 1}-${day}`];
