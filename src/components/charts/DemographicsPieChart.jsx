import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useDashboardData } from '../../hooks/useDashboardData';

const COLORS = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--accent-color-strong)'];

export default function DemographicsPieChart() {
  const { demographics } = useDashboardData();
  const total = demographics.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="rounded-lg border border-border-c bg-bg-elevated p-5 shadow-sm">
      <h3 id="demographics-title" className="mb-4 font-display text-lg font-semibold text-text-primary">
        Audience Demographics
      </h3>

      <div aria-hidden="true" style={{ width: '100%', height: 280 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={demographics}
              dataKey="value"
              nameKey="group"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
            >
              {demographics.map((entry, index) => (
                <Cell key={entry.group} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend wrapperStyle={{ color: 'var(--text-secondary)', fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
              }}
              formatter={(value) => [`${value}%`, 'Share']}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <table className="sr-only" aria-labelledby="demographics-title">
        <caption>Audience share by age group, totaling {total}%</caption>
        <thead>
          <tr>
            <th scope="col">Age group</th>
            <th scope="col">Share</th>
          </tr>
        </thead>
        <tbody>
          {demographics.map((row) => (
            <tr key={row.group}>
              <td>{row.group}</td>
              <td>{row.value}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
