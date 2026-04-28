import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/buttons/Button'
import Hero from '../components/Hero'
import InfoCard from '../components/cards/InfoCard'
import MetricCard from '../components/cards/MetricCard'
import DetailTile from '../components/DetailTile'
import Badge from '../components/Badge'
import { homeCards } from '../data/homeCards'
import { homeStats } from '../data/homeStats'
import { highlights } from '../data/highlights'
import { skills } from '../data/skills'

const focusMessages = [
  'Shipping clean, reliable features with careful attention to detail.',
  'Balancing frontend craft with strong backend fundamentals.',
  'Improving product usability through thoughtful UI decisions.',
]

function Home() {
  const [focusIndex, setFocusIndex] = useState(0)
  const [showHighlights, setShowHighlights] = useState(true)
  const navigate = useNavigate()

  const handleNextFocus = () => {
    setFocusIndex((prev) => (prev + 1) % focusMessages.length)
  }

  return (
    <>
      <header className="container py-5">
        <Hero
          kicker="Software Engineering | CSE, North South University"
          title="Software engineering portfolio built on strong fundamentals and practical delivery."
          description="I am Tawsif Ahmed, an undergraduate CSE student focused on building reliable web applications, clean architecture, and user-friendly experiences."
        >
          <div className="d-flex flex-wrap gap-3 mb-4">
            <Button variant="brand" onClick={() => navigate('/projects')}>
              View Projects
            </Button>
            <a
              className="btn button-outline"
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Open Resume
            </a>
          </div>
          <div className="row g-3">
            {homeStats.map((stat) => (
              <div key={stat.label} className="col-6 col-lg-3">
                <MetricCard value={stat.value} label={stat.label} />
              </div>
            ))}
            <div className="col-12">
              <div className="info-strip">
                Known for dependable delivery, clean implementation, and clear communication.
              </div>
            </div>
          </div>
        </Hero>
      </header>

      <main className="container">
        <section className="section-gap">
          <div className="row g-4">
            {homeCards.map((card) => (
              <div key={card.kicker} className="col-md-4">
                <InfoCard {...card} />
              </div>
            ))}
          </div>
        </section>

        <section className="section-gap">
          <div className="row g-4 align-items-stretch">
            <div className="col-lg-8">
              <div className="content-card h-100">
                <div className="card-body p-4 p-lg-5">
                  <p className="section-kicker mb-2">Profile Summary</p>
                  <h2 className="section-title h3 mb-3">
                    Clear communicator, fast learner, and academically driven problem solver.
                  </h2>
                  <p className="text-secondary mb-4">
                    My work is shaped by two priorities: making complex material understandable and continuously strengthening my own technical foundations.
                  </p>
                  <div className="row g-3">
                    <div className="col-sm-6">
                      <DetailTile
                        title="Tools"
                        description="Google Classroom, Canvas, MS Office"
                      />
                    </div>
                    <div className="col-sm-6">
                      <DetailTile
                        title="Soft Skills"
                        description="Communication, time management, team collaboration"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="section-kicker mb-2">Dynamic Focus</p>
                    <p className="mb-3 text-secondary">{focusMessages[focusIndex]}</p>
                    <Button variant="ghost" onClick={handleNextFocus}>
                      Update Focus
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="content-card accent-card h-100">
                <div className="card-body p-4">
                  <p className="section-kicker mb-2">Academic Interest</p>
                  <h2 className="h3 mb-3">
                    Computer architecture and the interaction between hardware and software.
                  </h2>
                  <p className="mb-3 text-secondary">
                    I am especially interested in the foundational systems that shape performance, reliability, and deeper conceptual understanding.
                  </p>
                  <div className="d-flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <Badge key={skill}>{skill}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-gap">
          <div className="content-card">
            <div className="card-body p-4 p-lg-5">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
                <div>
                  <p className="section-kicker mb-2">Highlights</p>
                  <h2 className="h3 mb-0">Snapshots from projects and academic work</h2>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setShowHighlights((prev) => !prev)}
                >
                  {showHighlights ? 'Hide' : 'Show'} Highlights
                </Button>
              </div>
              {showHighlights ? (
                <div className="row g-3">
                  {highlights.map((item) => (
                    <div key={item.title} className="col-md-4">
                      <div className="content-card h-100">
                        <div className="card-body p-4">
                          <h3 className="h5 mb-2">{item.title}</h3>
                          <p className="text-secondary mb-0">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-secondary mb-0">Highlights are hidden. Use the toggle to view them again.</p>
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default Home
