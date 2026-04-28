import Badge from '../components/Badge'
import DetailTile from '../components/DetailTile'
import { interests } from '../data/interests'

function About() {
  return (
    <main className="container py-5">
      <div className="row g-4 align-items-start mb-4">
        <div className="col-lg-5">
          <div className="content-card profile-card overflow-hidden">
            <div className="profile-avatar">
              <img src="/pp-1.jpeg" alt="Tawsif Ahmed" />
            </div>
            <div className="card-body p-4">
              <p className="section-kicker mb-2">About Me</p>
              <h1 className="h3 mb-1">Tawsif Ahmed</h1>
              <p className="text-secondary mb-3">
                Full Stack WebDeveloper, Computer Science and Engineering
              </p>
              <p className="mb-4">North South University</p>
              <div className="d-flex flex-wrap gap-2">
                <Badge>Full-Stack</Badge>
                <Badge>Problem Solver</Badge>
                <Badge>Product Mindset</Badge>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-7">
          <div className="content-card h-100">
            <div className="card-body p-4 p-lg-5">
              <p className="section-kicker mb-2">Background</p>
              <h2 className="section-title h3 mb-3">
                I am building a career around software engineering, product impact, and strong fundamentals.
              </h2>
              <p className="mb-3 text-secondary">
                I focus on building reliable web applications, improving user experience, and writing clean, maintainable code.
              </p>
              <p className="mb-4 text-secondary">
                I care about performance, clarity, and solving real problems through thoughtful software design.
              </p>
              <div className="row g-3">
                <div className="col-sm-6">
                  <DetailTile
                    title="What I bring"
                    description="Logical reasoning, fast learning, and a strong focus on building quality software."
                  />
                </div>
                <div className="col-sm-6">
                  <DetailTile
                    title="How I work"
                    description="Structured planning, clean implementation, and reliable delivery."
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="content-card h-100">
            <div className="card-body p-4 p-lg-5">
              <p className="section-kicker mb-2">Interests</p>
              <h2 className="h3 mb-4">Areas that keep me motivated</h2>
              <div className="row g-3">
                {interests.map((interest) => (
                  <div key={interest.title} className="col-md-6">
                    <div className="interest-card h-100">
                      <h3 className="h5">{interest.title}</h3>
                      <p className="mb-0 text-secondary">{interest.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="content-card accent-card h-100">
            <div className="card-body p-4 p-lg-5">
              <p className="section-kicker mb-2">Guiding Principle</p>
              <h2 className="h3 mb-3">
                Strong fundamentals create confidence, and confidence creates better learning outcomes.
              </h2>
              <p className="mb-0 text-secondary">
                That principle shapes how I study, how I teach, and how I want to grow in academia over time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default About
