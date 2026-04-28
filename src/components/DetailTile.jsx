function DetailTile({ title, description }) {
  return (
    <div className="detail-tile h-100">
      <strong>{title}</strong>
      <span>{description}</span>
    </div>
  )
}

export default DetailTile
