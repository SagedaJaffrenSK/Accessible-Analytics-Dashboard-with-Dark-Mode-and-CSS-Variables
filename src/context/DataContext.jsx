import { createContext, useMemo, useState } from 'react';
import {
  activityData,
  revenueData,
  trafficData,
  demographicsData,
  filterByDateRange,
} from '../utils/mockData';

export const DataContext = createContext(null);

// Default range covers the full mock dataset (last 90 days ending 2024-06-30).
const DEFAULT_START = '2024-04-02';
const DEFAULT_END = '2024-06-30';

export function DataProvider({ children }) {
  const [dateRange, setDateRange] = useState({ start: DEFAULT_START, end: DEFAULT_END });

  const filteredActivity = useMemo(
    () => filterByDateRange(activityData, 'date', dateRange.start, dateRange.end),
    [dateRange]
  );

  const filteredRevenue = useMemo(
    () => filterByDateRange(revenueData, 'date', dateRange.start, dateRange.end),
    [dateRange]
  );

  // Traffic + demographics are treated as period snapshots; scale lightly with
  // range length so the KPI/chart values visibly respond to filtering too.
  const rangeLengthDays = useMemo(() => {
    const start = new Date(dateRange.start).getTime();
    const end = new Date(dateRange.end).getTime();
    return Math.max(1, Math.round((end - start) / (24 * 60 * 60 * 1000)) + 1);
  }, [dateRange]);

  const scaleFactor = Math.min(1, rangeLengthDays / 90);

  const filteredTraffic = useMemo(
    () => trafficData.map((t) => ({ ...t, visits: Math.round(t.visits * scaleFactor) })),
    [scaleFactor]
  );

  const kpis = useMemo(() => {
    const totalRevenue = filteredRevenue.reduce((sum, r) => sum + r.revenue, 0);
    const completedOrders = filteredActivity.filter((a) => a.status === 'Completed').length;
    const activeUsers = new Set(filteredActivity.map((a) => a.user)).size;
    const avgOrderValue =
      filteredActivity.length > 0
        ? filteredActivity.reduce((sum, a) => sum + a.amount, 0) / filteredActivity.length
        : 0;

    return { totalRevenue, completedOrders, activeUsers, avgOrderValue };
  }, [filteredActivity, filteredRevenue]);

  const value = useMemo(
    () => ({
      dateRange,
      setDateRange,
      activity: filteredActivity,
      revenue: filteredRevenue,
      traffic: filteredTraffic,
      demographics: demographicsData,
      kpis,
    }),
    [dateRange, filteredActivity, filteredRevenue, filteredTraffic, kpis]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
