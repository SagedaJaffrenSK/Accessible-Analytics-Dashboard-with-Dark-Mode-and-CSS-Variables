export default function KpiCard({ title, value, delta, deltaDirection = 'up' }) {
  const deltaColor = deltaDirection === 'up' ? 'text-success' : 'text-danger';
  const deltaSymbol = deltaDirection === 'up' ? '▲' : '▼';

  return (
    <article className="rounded-lg border border-border-c bg-bg-elevated p-5 shadow-sm">
      <h3 className="text-sm font-medium text-text-secondary">{title}</h3>
      <p className="mt-2 font-display text-3xl font-semibold text-text-primary">{value}</p>
      {delta && (
        <p className={`mt-1 text-sm font-medium ${deltaColor}`}>
          <span aria-hidden="true">{deltaSymbol} </span>
          {delta}
          <span className="sr-only">{deltaDirection === 'up' ? 'increase' : 'decrease'}</span>
        </p>
      )}
    </article>
  );
}
