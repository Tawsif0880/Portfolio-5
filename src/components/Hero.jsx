function Hero({ kicker, title, description, children }) {
  return (
    <div className="hero-surface hero-panel rounded-5 p-4 p-lg-5 shadow-lg">
      {kicker ? <p className="section-kicker mb-2">{kicker}</p> : null}
      <h1 className="display-6 fw-bold mb-3">{title}</h1>
      <p className="text-secondary mb-4">{description}</p>
      {children}
    </div>
  )
}

export default Hero
