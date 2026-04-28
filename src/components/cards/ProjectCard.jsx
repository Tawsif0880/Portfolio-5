import Card from './Card'

function ProjectCard({
  type,
  title,
  description,
  tags = [],
  featured = false,
  onDelete,
}) {
  return (
    <Card className={`content-card h-100 ${featured ? 'feature-panel' : ''}`}>
      <div className="card-body p-4">
        <div className="project-card-header">
          <p className="section-kicker mb-2">{type}</p>
          {onDelete ? (
            <button
              type="button"
              className="icon-button"
              aria-label={`Delete ${title}`}
              onClick={onDelete}
            >
              X
            </button>
          ) : null}
        </div>
        <h3 className="h5 mb-3">{title}</h3>
        <p className="text-secondary mb-3">{description}</p>
        {tags.length > 0 ? (
          <div className="d-flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="badge-soft">
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </Card>
  )
}

export default ProjectCard
