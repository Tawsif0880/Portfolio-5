function Card({ children, className = '' }) {
  return <div className={`card border-0 shadow-sm ${className}`}>{children}</div>
}

export default Card
