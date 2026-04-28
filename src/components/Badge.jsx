function Badge({ children, className = '' }) {
  return <span className={`badge-soft ${className}`}>{children}</span>
}

export default Badge
