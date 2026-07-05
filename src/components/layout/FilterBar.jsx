import { useDashboardData } from '../../hooks/useDashboardData';

export default function FilterBar() {
  const { dateRange, setDateRange } = useDashboardData();

  const handleStartChange = (e) => {
    setDateRange((prev) => ({ ...prev, start: e.target.value }));
  };

  const handleEndChange = (e) => {
    setDateRange((prev) => ({ ...prev, end: e.target.value }));
  };

  return (
    <section
      aria-label="Filter dashboard by date range"
      className="mb-6 flex flex-col gap-4 rounded-lg border border-border-c bg-bg-elevated p-4 sm:flex-row sm:items-end sm:gap-6"
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="filter-start-date" className="text-sm font-medium text-text-secondary">
          Start date
        </label>
        <input
          id="filter-start-date"
          type="date"
          value={dateRange.start}
          max={dateRange.end}
          onChange={handleStartChange}
          className="rounded-md border border-border-c bg-bg-primary px-3 py-2 text-text-primary"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="filter-end-date" className="text-sm font-medium text-text-secondary">
          End date
        </label>
        <input
          id="filter-end-date"
          type="date"
          value={dateRange.end}
          min={dateRange.start}
          onChange={handleEndChange}
          className="rounded-md border border-border-c bg-bg-primary px-3 py-2 text-text-primary"
        />
      </div>
      <p className="text-sm text-text-secondary sm:ml-auto" aria-live="polite">
        Showing data from {dateRange.start} to {dateRange.end}
      </p>
    </section>
  );
}
