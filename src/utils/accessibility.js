// Small helpers that keep accessibility logic out of components.

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatDate(isoString) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(isoString));
}

/**
 * Builds the visually-hidden screen-reader instruction for a sortable
 * column header, e.g. "sorted ascending, activate to sort descending".
 */
export function sortAnnouncement(columnLabel, currentDirection, isActiveColumn) {
  if (!isActiveColumn) {
    return `${columnLabel}, not sorted, activate to sort ascending`;
  }
  const next = currentDirection === 'ascending' ? 'descending' : 'ascending';
  return `${columnLabel}, sorted ${currentDirection}, activate to sort ${next}`;
}

/** Maps our internal sort state to a valid aria-sort value. */
export function ariaSortValue(columnKey, sortState) {
  if (sortState.key !== columnKey) return 'none';
  return sortState.direction === 'ascending' ? 'ascending' : 'descending';
}
