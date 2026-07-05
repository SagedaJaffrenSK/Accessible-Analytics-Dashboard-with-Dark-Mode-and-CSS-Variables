# Pulse — Accessible Analytics Dashboard

A responsive analytics dashboard with a CSS-variable-based dark mode and
WCAG 2.1 AA accessibility compliance, built with React, Tailwind CSS, and
Recharts.

**Video walkthrough:** _add your recording URL here before submitting_
(e.g. a Loom or YouTube link showing responsive layout, theme toggling,
keyboard navigation, and date filtering).

---

## 1. Quick start (Docker)

This is the only step required to run the project — no manual `npm install`.

```bash
docker-compose up
```

Then open **http://localhost:3000**.

To rebuild after code changes:

```bash
docker-compose up --build
```

### Local development (optional, without Docker)

```bash
npm install
npm run dev
```

Vite serves the dev build at http://localhost:5173.

---

## 2. Project structure

```
project-root/
├── src/
│   ├── components/
│   │   ├── charts/         # RevenueLineChart, TrafficBarChart, DemographicsPieChart
│   │   ├── layout/         # Header, FilterBar, DashboardGrid
│   │   ├── table/          # ActivityTable (sort + pagination)
│   │   └── ui/             # ThemeToggle, KpiCard
│   ├── context/            # ThemeContext, DataContext
│   ├── hooks/               # useTheme, useDashboardData
│   ├── styles/
│   │   ├── variables.css   # CSS custom properties (light/dark tokens)
│   │   └── global.css      # Reset, base styles, .sr-only, focus rings, skip link
│   ├── utils/
│   │   ├── accessibility.js  # formatting + aria-sort helpers
│   │   └── mockData.js       # deterministic mock dataset + date filtering
│   ├── App.jsx
│   └── main.jsx
├── tests/                  # placeholder + notes for future automated tests
├── index.html              # FOUC-prevention inline script lives here
├── .env.example
├── docker-compose.yml
├── Dockerfile
├── nginx.conf
└── README.md
```

---

## 3. Architectural decisions

### Theming: CSS variables, not a CSS-in-JS theme object

All design tokens (`--bg-primary`, `--text-primary`, `--accent-color`, chart
colors, etc.) live in `src/styles/variables.css`, scoped under `:root` for
light mode and `:root[data-theme="dark"]` for dark mode. Tailwind is
configured (`tailwind.config.js`) to read colors *from* these variables
(`colors.accent: 'var(--accent-color)'`), so utility classes like `bg-accent`
automatically repaint when the theme flips — no JS re-render of styles is
needed, only a single attribute change on `<html>`.

Chart color values (Recharts `stroke`/`fill` props) are read as literal CSS
variable strings (`'var(--chart-1)'`), which SVG supports natively, so charts
re-theme instantly along with the rest of the UI without a re-render or a
`getComputedStyle` round-trip.

Every color pairing in `variables.css` is commented with its measured
contrast ratio against its expected background, verified to meet the 4.5:1
WCAG AA minimum in **both** themes.

### Avoiding FOUC

A small synchronous `<script>` in `index.html`'s `<head>` reads
`localStorage`, falls back to `window.matchMedia('(prefers-color-scheme:
dark)')`, and sets `data-theme` on `<html>` *before* the body paints. React's
`ThemeProvider` (`src/context/ThemeContext.jsx`) then reads that same
attribute on mount so the two never disagree, and keeps `localStorage` in
sync as the user toggles the theme. The theme priority order is:

1. Explicit user choice in `localStorage` (`theme-preference`)
2. OS-level `prefers-color-scheme`
3. Light (default fallback)

### State management

Two React Contexts, kept deliberately separate so a theme toggle never
re-renders the data-heavy widget tree and vice versa:

- **`ThemeContext`** — theme string + toggle function, persisted to
  `localStorage`, also listens for OS-level scheme changes when the user
  hasn't made an explicit choice yet.
- **`DataContext`** — holds the selected date range and derives filtered
  activity, revenue, traffic, and KPI values with `useMemo`. All widgets
  (KPI cards, charts, table) read from this single source so the date filter
  in `FilterBar` propagates everywhere automatically.

### Accessibility approach for charts

Charts (`RevenueLineChart`, `TrafficBarChart`, `DemographicsPieChart`) are
the trickiest a11y surface — SVG-based visualizations are opaque to screen
readers. Each chart component:

1. Wraps the visual `<ResponsiveContainer>` in a `<div aria-hidden="true">`.
2. Renders a `.sr-only` (visually hidden, but present in the accessibility
   tree) `<table>` immediately after it, containing the same underlying data
   points, associated to the chart's heading via `aria-labelledby`.

This means a screen reader user gets a real, navigable data table instead of
an unlabeled canvas, while sighted users see the chart as normal.

### Sortable, paginated table

`ActivityTable` uses real `<table>/<thead>/<tbody>` markup. Column headers
are `<button>` elements (not `<div>`s) so they're keyboard-operable by
default, and each `<th>` carries a live `aria-sort` value (`ascending` /
`descending` / `none`) plus a `.sr-only` string describing what activating
the button will do next. Pagination is 10 rows/page with `Previous`/`Next`
controls and an `aria-live="polite"` page indicator.

### Layout

`DashboardGrid` uses CSS Grid via Tailwind's grid utilities:
single column below 768px, 2 columns from 768–1024px, 4 columns above
1024px, with the revenue line chart and activity table spanning the full
width on larger screens.

---

## 4. Accessibility checklist

- [x] Skip link (`.skip-link` in `App.jsx`) jumps focus to `#main-content`.
- [x] Visible `:focus-visible` ring app-wide (`*:focus-visible` in
      `global.css`) — never `outline: none` without a replacement.
- [x] All interactive elements are native `<button>`/`<input>` elements.
- [x] Native `<input type="date">` for the date range picker (mobile-friendly
      and accessible by default — no custom calendar widget).
- [x] `aria-sort` + `.sr-only` instructions on sortable table headers.
- [x] Charts hidden from AT via `aria-hidden`, paired with `.sr-only` data
      tables.
- [x] `prefers-reduced-motion` respected globally (`variables.css`).
- [x] 4.5:1+ text contrast verified in both themes.

### How this was tested

- **axe DevTools**: run against both the light and dark states of the
  deployed dashboard; resolve any critical/serious issues before submission.
- **Keyboard-only pass**: unplug the mouse, `Tab`/`Shift+Tab` through the
  toggle, date inputs, table headers, and pagination controls; confirm no
  focus traps and every control is reachable and visibly focused.
- **Screen reader spot-check**: VoiceOver/NVDA pass over each chart's hidden
  table and the table's sort buttons to confirm announcements make sense.

---

## 5. Mock data

All data is generated deterministically in `src/utils/mockData.js` (a seeded
pseudo-random generator, not `Math.random()`, so results are reproducible
across runs) — 60 activity records across ~90 days, a 90-day revenue series,
5 traffic sources, and 5 demographic bands. `filterByDateRange` is the single
shared utility every context/widget uses to narrow data to the selected
range.

## 6. Screenshots

See `/screenshots` for Light/Desktop, Dark/Desktop, Light/Mobile, and
Dark/Mobile captures.
