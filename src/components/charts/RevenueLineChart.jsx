import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useDashboardData } from '../../hooks/useDashboardData';
import { formatCurrency, formatDate } from '../../utils/accessibility';

export default function RevenueLineChart() {
  const { revenue } = useDashboardData();

  // Sample down for a readable SR table (weekly points) while the visual
  // chart still shows every day.
  const sampled = revenue.filter((_, i) => i % 7 === 0 || i === revenue.length - 1);

  return (
    <div className="widget-line-chart rounded-lg border border-border-c bg-bg-elevated p-5 shadow-sm">
      <h3 id="revenue-title" className="mb-4 font-display text-lg font-semibold text-text-primary">
        Revenue Over Time
      </h3>

      <div aria-hidden="true" style={{ width: '100%', height: 280 }}>
        <ResponsiveContainer>
          <LineChart data={revenue} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis
              dataKey="date"
              stroke="var(--text-secondary)"
              tick={{ fontSize: 12 }}
              tickFormatter={(d) => d.slice(5)}
              minTickGap={30}
            />
            <YAxis stroke="var(--text-secondary)" tick={{ fontSize: 12 }} width={60} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
              }}
              formatter={(value) => [formatCurrency(value), 'Revenue']}
            />
            <Line type="monotone" dataKey="revenue" stroke="var(--chart-1)" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <table className="sr-only" aria-labelledby="revenue-title">
        <caption>Weekly revenue totals shown in the chart above</caption>
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Revenue</th>
          </tr>
        </thead>
        <tbody>
          {sampled.map((point) => (
            <tr key={point.date}>
              <td>{formatDate(point.date)}</td>
              <td>{formatCurrency(point.revenue)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
