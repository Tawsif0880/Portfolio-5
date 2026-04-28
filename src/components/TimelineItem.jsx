function TimelineItem({ period, degree, institution, details }) {
  return (
    <div className="timeline-item">
      <span className="timeline-period">{period}</span>
      <h3 className="h5 mb-1">{degree}</h3>
      <p className="mb-1 fw-semibold">{institution}</p>
      <p className="text-secondary mb-0">{details}</p>
    </div>
  )
}

export default TimelineItem
