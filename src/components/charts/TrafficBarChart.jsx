import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useDashboardData } from '../../hooks/useDashboardData';

export default function TrafficBarChart() {
  const { traffic } = useDashboardData();

  return (
    <div className="rounded-lg border border-border-c bg-bg-elevated p-5 shadow-sm">
      <h3 id="traffic-title" className="mb-4 font-display text-lg font-semibold text-text-primary">
        Traffic Sources
      </h3>

      <div aria-hidden="true" style={{ width: '100%', height: 280 }}>
        <ResponsiveContainer>
          <BarChart data={traffic} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis dataKey="source" stroke="var(--text-secondary)" tick={{ fontSize: 11 }} interval={0} angle={-15} textAnchor="end" height={60} />
            <YAxis stroke="var(--text-secondary)" tick={{ fontSize: 12 }} width={50} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
              }}
            />
            <Bar dataKey="visits" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <table className="sr-only" aria-labelledby="traffic-title">
        <caption>Site visits by traffic source</caption>
        <thead>
          <tr>
            <th scope="col">Source</th>
            <th scope="col">Visits</th>
          </tr>
        </thead>
        <tbody>
          {traffic.map((row) => (
            <tr key={row.source}>
              <td>{row.source}</td>
              <td>{row.visits.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
