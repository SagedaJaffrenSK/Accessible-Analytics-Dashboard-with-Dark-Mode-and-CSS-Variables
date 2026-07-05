import KpiCard from '../ui/KpiCard';
import RevenueLineChart from '../charts/RevenueLineChart';
import TrafficBarChart from '../charts/TrafficBarChart';
import DemographicsPieChart from '../charts/DemographicsPieChart';
import ActivityTable from '../table/ActivityTable';
import { useDashboardData } from '../../hooks/useDashboardData';
import { formatCurrency } from '../../utils/accessibility';

export default function DashboardGrid() {
  const { kpis } = useDashboardData();

  return (
    <div className="dashboard-grid grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      <KpiCard title="Total Revenue" value={formatCurrency(kpis.totalRevenue)} delta="8.2% vs prior period" deltaDirection="up" />
      <KpiCard title="Completed Orders" value={kpis.completedOrders.toLocaleString()} delta="3.1% vs prior period" deltaDirection="up" />
      <KpiCard title="Active Users" value={kpis.activeUsers.toLocaleString()} delta="1.4% vs prior period" deltaDirection="down" />
      <KpiCard title="Avg. Order Value" value={formatCurrency(kpis.avgOrderValue || 0)} delta="4.6% vs prior period" deltaDirection="up" />

      <div className="md:col-span-2 lg:col-span-4">
        <RevenueLineChart />
      </div>

      <div className="md:col-span-1 lg:col-span-2">
        <TrafficBarChart />
      </div>
      <div className="md:col-span-1 lg:col-span-2">
        <DemographicsPieChart />
      </div>

      <ActivityTable />
    </div>
  );
}
