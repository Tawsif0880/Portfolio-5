import { useState } from 'react'
import Hero from '../components/Hero'
import ProjectCard from '../components/cards/ProjectCard'
import Button from '../components/buttons/Button'
import { projects as baseProjects, projectSeed } from '../data/projects'

function Projects() {
  const [projects, setProjects] = useState(baseProjects)
  const [formValues, setFormValues] = useState({
    title: '',
    type: 'Web Application',
    description: '',
    tags: '',
  })
  const [formError, setFormError] = useState('')

  const handleChange = (field) => (event) => {
    setFormValues((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleAdd = (event) => {
    event.preventDefault()
    const trimmedTitle = formValues.title.trim()
    const trimmedDescription = formValues.description.trim()

    if (!trimmedTitle || !trimmedDescription) {
      setFormError('Title and description are required.')
      return
    }

    const tags = formValues.tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)

    const id = `custom-${Date.now()}`
    setProjects((prev) => [
      {
        ...projectSeed,
        id,
        title: trimmedTitle,
        type: formValues.type,
        description: trimmedDescription,
        tags: tags.length ? tags : projectSeed.tags,
      },
      ...prev,
    ])
    setFormValues({ title: '', type: 'Web Application', description: '', tags: '' })
    setFormError('')
  }

  const handleRemoveAll = () => {
    setProjects(baseProjects)
  }

  const handleDelete = (id) => {
    setProjects((prev) => prev.filter((project) => project.id !== id))
  }

  return (
    <main className="container py-5">
      <Hero
        kicker="Projects"
        title="Selected work across software systems and web applications."
        description="Projects that highlight engineering fundamentals, reliability, and user-focused delivery."
      >
        <span className="badge-soft">Total: {projects.length}</span>
      </Hero>

      <section className="section-gap mt-4">
        <div className="content-card">
          <div className="card-body p-4 p-lg-5">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
              <div>
                <p className="section-kicker mb-2">Add Project</p>
                <h2 className="h4 mb-0">Create a new project entry</h2>
              </div>
              <Button variant="outline" onClick={handleRemoveAll}>
                Reset List
              </Button>
            </div>
            <form className="row g-3" onSubmit={handleAdd}>
              <div className="col-md-6">
                <label className="form-label" htmlFor="projectTitle">
                  Project Title
                </label>
                <input
                  id="projectTitle"
                  className="form-control"
                  type="text"
                  value={formValues.title}
                  onChange={handleChange('title')}
                  placeholder="Project name"
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="projectType">
                  Project Type
                </label>
                <select
                  id="projectType"
                  className="form-control"
                  value={formValues.type}
                  onChange={handleChange('type')}
                >
                  <option>Web Application</option>
                  <option>Systems Project</option>
                  <option>OOP Project</option>
                  <option>Data Tool</option>
                </select>
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="projectDescription">
                  Description
                </label>
                <textarea
                  id="projectDescription"
                  className="form-control"
                  value={formValues.description}
                  onChange={handleChange('description')}
                  rows={4}
                  placeholder="What problem did it solve and what stack did you use?"
                  required
                />
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="projectTags">
                  Tags (comma separated)
                </label>
                <input
                  id="projectTags"
                  className="form-control"
                  type="text"
                  value={formValues.tags}
                  onChange={handleChange('tags')}
                  placeholder="React, SQL, UI"
                />
              </div>
              {formError ? (
                <div className="col-12">
                  <div className="alert-banner">{formError}</div>
                </div>
              ) : null}
              <div className="col-12 d-flex flex-wrap gap-2">
                <Button type="submit" variant="brand">
                  Add Project
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    setFormValues({
                      title: '',
                      type: 'Web Application',
                      description: '',
                      tags: '',
                    })
                  }
                >
                  Clear Form
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="section-gap mt-4">
        <div className="row g-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className={project.featured ? 'col-lg-6' : 'col-md-6'}
            >
              <ProjectCard {...project} onDelete={() => handleDelete(project.id)} />
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Projects
