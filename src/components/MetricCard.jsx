export function MetricCard({ label, value, hint, tone = 'default' }) {
  return <article className={`metric-card metric-${tone}`}><span className="metric-label">{label}</span><strong>{value}</strong><span className="metric-hint">{hint}</span></article>;
}
