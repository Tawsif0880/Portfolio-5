import Card from './Card'

function InfoCard({ kicker, title, description }) {
  return (
    <Card className="content-card h-100">
      <div className="card-body p-4">
        <p className="section-kicker mb-2">{kicker}</p>
        <h2 className="h4 mb-3">{title}</h2>
        <p className="mb-0 text-secondary">{description}</p>
      </div>
    </Card>
  )
}

export default InfoCard
