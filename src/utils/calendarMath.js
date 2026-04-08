/**
 * @param {number} year
 * @param {number} month 0-indexed
 * @returns {number}
 */
export const getDaysInMonth = (year, month) =>
  new Date(year, month + 1, 0).getDate();

/**
 * Monday-based weekday index (0 = Monday … 6 = Sunday)
 * @param {number} year
 * @param {number} month 0-indexed
 * @returns {number}
 */
export const getFirstDayOfMonth = (year, month) => {
  const d = new Date(year, month, 1).getDay();
  return d === 0 ? 6 : d - 1;
};

/**
 * @param {number} year
 * @param {number} month 0-indexed
 * @returns {Array<{ day: number, currentMonth: boolean }>}
 */
export const buildGridCells = (year, month) => {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const prevDays = getDaysInMonth(year, month - 1);

  const gridCells = [];
  for (let i = 0; i < firstDay; i++) {
    gridCells.push({ day: prevDays - firstDay + i + 1, currentMonth: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    gridCells.push({ day: d, currentMonth: true });
  }
  const remainder = 42 - gridCells.length;
  for (let d = 1; d <= remainder; d++) {
    gridCells.push({ day: d, currentMonth: false });
  }
  return gridCells;
};

/**
 * @param {number} year
 * @param {number} month 0-indexed
 * @returns {Array<Array<{ day: number, currentMonth: boolean }>>}
 */
export const buildWeekRows = (year, month) => {
  const gridCells = buildGridCells(year, month);
  const weekRows = [];
  for (let i = 0; i < 42; i += 7) {
    weekRows.push(gridCells.slice(i, i + 7));
  }
  return weekRows;
};
