import { useMemo, useState } from 'react';
import { useDashboardData } from '../../hooks/useDashboardData';
import { formatCurrency, formatDate, sortAnnouncement, ariaSortValue } from '../../utils/accessibility';

const COLUMNS = [
  { key: 'date', label: 'Date' },
  { key: 'user', label: 'User' },
  { key: 'action', label: 'Action' },
  { key: 'amount', label: 'Amount' },
  { key: 'status', label: 'Status' },
];

const ROWS_PER_PAGE = 10;

export default function ActivityTable() {
  const { activity } = useDashboardData();
  const [sortState, setSortState] = useState({ key: 'date', direction: 'descending' });
  const [page, setPage] = useState(0);

  const sorted = useMemo(() => {
    const copy = [...activity];
    copy.sort((a, b) => {
      const { key, direction } = sortState;
      let aVal = a[key];
      let bVal = b[key];
      if (key === 'date') {
        aVal = new Date(aVal).getTime();
        bVal = new Date(bVal).getTime();
      }
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }
      if (aVal < bVal) return direction === 'ascending' ? -1 : 1;
      if (aVal > bVal) return direction === 'ascending' ? 1 : -1;
      return 0;
    });
    return copy;
  }, [activity, sortState]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / ROWS_PER_PAGE));
  const currentPage = Math.min(page, totalPages - 1);
  const pageRows = sorted.slice(currentPage * ROWS_PER_PAGE, currentPage * ROWS_PER_PAGE + ROWS_PER_PAGE);

  const handleSort = (key) => {
    setSortState((prev) => {
      if (prev.key !== key) return { key, direction: 'ascending' };
      return { key, direction: prev.direction === 'ascending' ? 'descending' : 'ascending' };
    });
    setPage(0);
  };

  return (
    <section
      aria-labelledby="activity-table-title"
      className="rounded-lg border border-border-c bg-bg-elevated p-5 shadow-sm md:col-span-2 lg:col-span-4"
    >
      <h3 id="activity-table-title" className="mb-4 font-display text-lg font-semibold text-text-primary">
        Recent Activity
      </h3>

      <div className="overflow-x-auto">
        <table>
          <caption className="sr-only">
            Recent account activity, page {currentPage + 1} of {totalPages}
          </caption>
          <thead>
            <tr className="border-b border-border-c">
              {COLUMNS.map((col) => {
                const isActive = sortState.key === col.key;
                return (
                  <th
                    key={col.key}
                    scope="col"
                    aria-sort={ariaSortValue(col.key, sortState)}
                    className="px-3 py-2 text-left text-sm font-semibold text-text-secondary"
                  >
                    <button
                      type="button"
                      onClick={() => handleSort(col.key)}
                      className="inline-flex items-center gap-1 rounded font-semibold text-text-secondary hover:text-accent"
                    >
                      {col.label}
                      <span aria-hidden="true" className="text-xs">
                        {isActive ? (sortState.direction === 'ascending' ? '▲' : '▼') : '↕'}
                      </span>
                      <span className="sr-only">{sortAnnouncement(col.label, sortState.direction, isActive)}</span>
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row) => (
              <tr key={row.id} className="border-b border-border-c last:border-0">
                <td className="px-3 py-2 text-sm text-text-primary">{formatDate(row.date)}</td>
                <td className="px-3 py-2 text-sm text-text-primary">{row.user}</td>
                <td className="px-3 py-2 text-sm text-text-primary">{row.action}</td>
                <td className="px-3 py-2 text-sm text-text-primary">{formatCurrency(row.amount)}</td>
                <td className="px-3 py-2 text-sm">
                  <StatusBadge status={row.status} />
                </td>
              </tr>
            ))}
            {pageRows.length === 0 && (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-sm text-text-secondary">
                  No activity in the selected date range.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <nav
        aria-label="Activity table pagination"
        className="mt-4 flex items-center justify-between text-sm text-text-secondary"
      >
        <button
          type="button"
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={currentPage === 0}
          className="rounded-md border border-border-c px-3 py-1.5 font-medium text-text-primary disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        <span aria-live="polite">
          Page {currentPage + 1} of {totalPages}
        </span>
        <button
          type="button"
          onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
          disabled={currentPage >= totalPages - 1}
          className="rounded-md border border-border-c px-3 py-1.5 font-medium text-text-primary disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </nav>
    </section>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Completed: 'bg-success/15 text-success',
    Pending: 'bg-accent/15 text-accent',
    Failed: 'bg-danger/15 text-danger',
  };
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status] ?? ''}`}>
      {status}
    </span>
  );
}
