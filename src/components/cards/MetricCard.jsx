function MetricCard({ value, label }) {
  return (
    <div className="metric-card h-100">
      <span className="metric-value">{value}</span>
      <span className="metric-label">{label}</span>
    </div>
  )
}

export default MetricCard
