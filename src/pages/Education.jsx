import Hero from '../components/Hero'
import InfoCard from '../components/cards/InfoCard'
import TimelineItem from '../components/TimelineItem'
import { educationTimeline } from '../data/education'

function Education() {
  return (
    <main className="container py-5">
      <Hero
        kicker="Education"
        title="Academic progress shaped by consistent performance and steady growth."
        description="My education reflects disciplined study habits, strong exam performance, and a focused commitment to computer science."
      />

      <section className="section-gap mt-4">
        <div className="row g-4">
          <div className="col-lg-4">
            <InfoCard
              kicker="Snapshot"
              title="Academic consistency across school and university."
              description="From SSC and HSC results to ongoing undergraduate work, the pattern has been strong performance and disciplined progression."
            />
          </div>
          <div className="col-lg-8">
            <div className="content-card h-100">
              <div className="card-body p-4 p-lg-5">
                <p className="section-kicker mb-3">Timeline</p>
                <div className="timeline-stack">
                  {educationTimeline.map((item) => (
                    <TimelineItem key={item.period} {...item} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-gap">
        <div className="row g-4">
          <div className="col-md-6 col-lg-4">
            <InfoCard
              kicker="Performance"
              title="Strong results across major milestones."
              description="Academic records reflect consistency rather than isolated success, which is important for long-term teaching and research growth."
            />
          </div>
          <div className="col-md-6 col-lg-4">
            <div className="content-card accent-card h-100">
              <div className="card-body p-4">
                <p className="section-kicker mb-2">Focus</p>
                <h2 className="h4 mb-3">Technical depth with classroom readiness.</h2>
                <p className="mb-0 text-secondary">
                  My academic work supports deeper specialization and the communication skills required for effective teaching.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-12 col-lg-4">
            <InfoCard
              kicker="Progress"
              title="Moving steadily toward a faculty-focused future."
              description="Each stage of my education has reinforced the goal of contributing meaningfully to higher education in computer science."
            />
          </div>
        </div>
      </section>
    </main>
  )
}

export default Education
