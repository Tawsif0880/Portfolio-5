import ContactForm from '../components/forms/ContactForm'
import { contactInfo } from '../data/contact'

function Contact() {
  return (
    <main className="container py-5">
      <div className="hero-surface rounded-5 p-4 p-lg-5 shadow-sm mb-4">
        <p className="section-kicker mb-2">Contact</p>
        <h1 className="display-6 fw-bold mb-3">
          Open to academic collaboration, teaching support, and professional conversation.
        </h1>
        <p className="text-secondary mb-0">
          If you would like to discuss coursework support, collaboration opportunities, or academic projects, feel free to reach out.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="content-card h-100">
            <div className="card-body p-4">
              <p className="section-kicker mb-2">Direct Details</p>
              <h2 className="h3 mb-4">Contact Information</h2>
              <div className="contact-list">
                {contactInfo.map((item) => (
                  <div key={item.label} className="contact-item">
                    <span className="contact-label"></span>
                    {item.href ? (
                      <a href={item.href}>{item.value}</a>
                    ) : (
                      <span>{item.value}</span>
                    )}
                  </div>
                ))}
              </div>
              <div className="info-strip mt-4 mb-0">
                Available for academic collaboration and teaching assistant opportunities.
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-7">
          <div className="content-card contact-form-card">
            <div className="card-body p-4 p-lg-5">
              <p className="section-kicker mb-2">Message</p>
              <h2 className="h3 mb-3">Send a Message</h2>
              <p className="text-secondary mb-4">
                This form uses React state to validate inputs and show instant feedback.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Contact
