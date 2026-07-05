# Tests

This folder is a placeholder for future automated tests (e.g. Vitest +
React Testing Library for component behavior, and axe-core for
accessibility regression checks).

Suggested first tests to add:
- `ActivityTable.test.jsx` — sorting toggles `aria-sort` correctly and
  pagination shows the right row count per page.
- `ThemeContext.test.jsx` — toggling theme updates `localStorage` and the
  `data-theme` attribute on `<html>`.
- `a11y.test.jsx` — run `axe` against the rendered `<App />` and assert
  zero critical/serious violations.
