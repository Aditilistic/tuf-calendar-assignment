export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const MONTH_IMAGES = [
  {
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)",
    label: "Winter Night",
    emoji: "❄️",
  },
  {
    gradient: "linear-gradient(135deg, #2d1b69 0%, #11998e 100%)",
    label: "Aurora",
    emoji: "🌌",
  },
  {
    gradient: "linear-gradient(135deg, #f8b500 0%, #e91e8c 50%, #5c1896 100%)",
    label: "Spring Bloom",
    emoji: "🌸",
  },
  {
    gradient: "linear-gradient(135deg, #0f9b58 0%, #00bf8f 100%)",
    label: "Forest",
    emoji: "🌿",
  },
  {
    gradient: "linear-gradient(135deg, #f7971e 0%, #ffd200 100%)",
    label: "Sunrise",
    emoji: "🌅",
  },
  {
    gradient: "linear-gradient(135deg, #2193b0 0%, #6dd5ed 100%)",
    label: "Ocean",
    emoji: "🌊",
  },
  {
    gradient: "linear-gradient(135deg, #ee0979 0%, #ff6a00 100%)",
    label: "Sunset",
    emoji: "🌄",
  },
  {
    gradient: "linear-gradient(135deg, #fc4a1a 0%, #f7b733 100%)",
    label: "Harvest",
    emoji: "🍂",
  },
  {
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    label: "Sky",
    emoji: "☁️",
  },
  {
    gradient: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
    label: "Dusk",
    emoji: "🌙",
  },
  {
    gradient: "linear-gradient(135deg, #764ba2 0%, #f093fb 100%)",
    label: "Twilight",
    emoji: "✨",
  },
  {
    gradient: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
    label: "Midnight",
    emoji: "🌃",
  },
];

/** @type {Record<string, string>} keys: "month-day" (1-based month) */
export const HOLIDAYS = {
  "1-1": "New Year's Day",
  "2-14": "Valentine's Day",
  "3-17": "St. Patrick's Day",
  "4-1": "April Fools'",
  "5-1": "Labour Day",
  "6-21": "Summer Solstice",
  "7-4": "Independence Day",
  "8-15": "Assumption Day",
  "9-22": "Autumn Equinox",
  "10-31": "Halloween",
  "11-1": "All Saints' Day",
  "12-25": "Christmas Day",
};

export const NOTES_STORAGE_KEY = "wall-calendar-notes-v1";
