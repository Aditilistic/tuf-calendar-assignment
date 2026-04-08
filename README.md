# Interactive Wall Calendar

A responsive **React** calendar experience styled after a physical **spiral-bound wall calendar**: hero month header, date grid with adjacent-month “ghost” days, integrated notes, and **client-side persistence**. Built for a frontend engineering take-home focused on UI polish, interaction design, and maintainable component structure.

---

## Demo & submission

| Deliverable | Notes |
|-------------|--------|
| **Source** | This repository |
| **Run locally** | See [Getting started](#getting-started) |
| **Video walkthrough** | *Required for submission* — demonstrate range selection, notes (add + persist after refresh), month change / flip, and responsive layout (desktop vs narrow / mobile viewport). |
| **Live URL** | *Optional* — deploy the `dist` output to any static host (e.g. Vercel, Netlify, GitHub Pages). |

---

## Assignment requirements (mapping)

| Requirement | Implementation |
|-------------|----------------|
| Wall-calendar aesthetic | Rounded sheet, shadow, **wire-o binding strip**, month hero with curved transition into the grid, weekday/weekend styling. |
| Day range selection | First click = start, second = end (order-independent). **Hover preview** before confirming end. **Start/end** highlighted as accent circles; **in-range** days use a light band. Banner with **Clear** when a full range is selected. |
| Integrated notes | **Notes panel**: attach text to the **current selection** (single day or range). Save with **⌘ Enter** / **Ctrl Enter** or the button. Notes list with **per-item delete**. Persisted in **`localStorage`**. |
| Responsive layout | **Desktop**: main calendar sheet + side column (quick jump, notes, today). **Mobile**: single column with touch-friendly spacing (`useIsMobile` breakpoint). |
| No backend | All state is **in-browser** (`localStorage` + React state). |

---

## Feature highlights

- **Spiral “page peel”** — Month changes animate with a **top-hinged `rotateX` flip** (perspective aligned to the binding), matching a tear-off wall calendar. **`prefers-reduced-motion`** skips the animation and updates the month immediately.
- **Navigation** — Hero **prev/next**, **Quick Jump** month grid, **year ±**, **Go to today**.
- **Holidays** — Static markers on key dates (see `src/constants/calendarConstants.js`).
- **Themes** — Light / dark toggle with a shared token map in `src/theme/calendarColors.js`.
- **Accessibility** — Keyboard-operable day cells, labels on controls, `aria-busy` on nav while flipping.

---

## Tech stack

- **React 18** (function components, hooks)
- **Vite 6** (dev server + production build)
- **Plain ES modules** — no extra UI framework; styling is **inline** next to components for clarity in a small assessment scope
- **JSDoc** types on several modules for editor assistance

> The original brief allows **React or Next.js**. This project uses **Vite + React** for speed and simplicity; the calendar is a single tree that can be dropped into a Next.js route with minimal changes.

---

## Getting started

**Prerequisites:** Node.js **18+** (20 LTS recommended) and npm.

```bash
git clone <your-repo-url>
cd tuf-assignment
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server with HMR |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Serve `dist/` locally |

---

## Project structure

```text
src/
  App.jsx
  main.jsx
  components/wall-calendar/   # Calendar UI (hero, grid, notes, panels, legend)
  context/WallCalendarContext.jsx
  hooks/                      # useIsMobile, usePersistedNotes
  theme/calendarColors.js
  constants/calendarConstants.js
  utils/calendarMath.js       # Month grid construction
  utils/dateRange.js          # Range helpers & note keys
public/                       # Static assets served as-is
```

---

## Data persistence

| Key | Purpose |
|-----|---------|
| `wall-calendar-notes-v1` | Map of note IDs → string arrays. Keys use `Date.prototype.toDateString()` for a day, or `start__end` for a range. |

Clear site storage if you need a clean slate while testing.

---

## Design decisions (short)

- **Inline styles** — Keeps the assessment self-contained and avoids CSS pipeline decisions; tokens live in `getCalendarColors()` for theme consistency.
- **Context** — `WallCalendarProvider` shares theme and breakpoint-related UI flags without prop drilling through every leaf.
- **No date library** — Reduces bundle size; grid math is implemented explicitly for this use case.
- **Flip animation** — Two-phase `rotateX` + midpoint content swap avoids heavy “double DOM page” tricks while still reading as a physical page turn.

---

## Browser support

Targets **modern evergreen browsers** (Chrome, Firefox, Safari, Edge) with CSS 3D transforms and `localStorage`. Test your recording device’s browser if submitting a video demo.

---

## Author

Aditi Chaturvedi
# tuf-calendar-UI
# tuf-calendar-assignment
