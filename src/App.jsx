import { useState } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) return
    
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSubmitted(true)
    setIsLoading(false)
    setEmail('')
  }

  return (
    <div className="app">
      <nav className="nav">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-text">AgenticAI</span>
          </div>
        </div>
      </nav>

      <main className="main">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              The Future of
              <br />
              <span className="gradient-text">Intelligent Automation</span>
            </h1>
            
            <p className="hero-description">
              We're building the next generation of AI agents that think, learn, and act autonomously. 
              Join us as we reshape how work gets done.
            </p>

            <div className="cta-section">
              {!isSubmitted ? (
                <form className="email-form" onSubmit={handleSubmit}>
                  <div className="input-group">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="email-input"
                      required
                    />
                    <button 
                      type="submit" 
                      className={`submit-btn ${isLoading ? 'loading' : ''}`}
                      disabled={isLoading}
                    >
                      {isLoading ? 'Joining...' : 'Join Waitlist'}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="success-message">
                  <div className="success-icon">✓</div>
                  <p>Thanks for your interest! We'll be in touch soon.</p>
                </div>
              )}
            </div>

            <div className="features-preview">
              <div className="feature-item">
                <div className="feature-icon">🧠</div>
                <span>Autonomous Decision Making</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">⚡</div>
                <span>Lightning Fast Execution</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🔒</div>
                <span>Enterprise Security</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="footer-container">
          <p className="footer-text">
            © 2024 AgenticAI. Building the future, one agent at a time.
          </p>
          <div className="footer-links">
            <a href="#privacy" className="footer-link">Privacy</a>
            <a href="#terms" className="footer-link">Terms</a>
            <a href="mailto:hello@agenticai.com" className="footer-link">Contact</a>
          </div>
        </div>
      </footer>

      {/* Animated background elements */}
      <div className="background-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>
    </div>
  )
}

export default App