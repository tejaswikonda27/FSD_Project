import { Link } from 'react-router-dom'
import './home.css'

export default function Home() {
  return (
    <div className="home-container">

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">
          <span className="hero-tag">YOUR VOICE MATTERS</span>

          <h1>
            Every Opinion <br />
            <span>Makes a Difference.</span>
          </h1>

          <p>
            Help us improve by sharing your experiences,
            thoughts and suggestions. Your feedback
            helps us create something better.
          </p>

          <div className="hero-buttons">
            <Link to="/submit" className="primary-btn">
              Give Feedback →
            </Link>

            <Link to="/feedback" className="secondary-btn">
              View Feedback
            </Link>
          </div>
        </div>

        <div className="hero-card">
          <div className="feedback-icon">✦</div>
          <h2>Your Voice</h2>
          <p>Can create a positive change.</p>
          <div className="stars">★★★★★</div>
          <span>We value your feedback!</span>
        </div>

      </section>

      {/* Features Section */}
      <section className="features">

        <h2>How It Works</h2>
        <p className="section-subtitle">
          Making your feedback count in three simple steps.
        </p>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">✍️</div>
            <h3>Share Your Experience</h3>
            <p>
              Tell us about your experience and
              share your valuable suggestions.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>Rate Your Experience</h3>
            <p>
              Give ratings and let us know
              how satisfied you are.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Track Feedback</h3>
            <p>
              Explore previously submitted
              feedback and opinions.
            </p>
          </div>

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bottom-cta">
        <h2>Have Something to Share?</h2>
        <p>Your feedback can make things better.</p>

        <Link to="/submit" className="primary-btn">
          Submit Your Feedback →
        </Link>
      </section>

    </div>
  )
}