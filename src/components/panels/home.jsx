import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import PROJECTS from '../../data/projects'

// Home page shows the first 3 projects — order PROJECTS by importance.
const featuredProjects = PROJECTS.slice(0, 3)

export default function Home({ onNavigate }) {
  const navigate = useNavigate()

  /* ── Avatar Animation State ── */
  const avatarFrames = [
    { src: '/avatar/type1.png', duration: 150 },
    { src: '/avatar/type2.png', duration: 150 },
    { src: '/avatar/type1.png', duration: 150 },
    { src: '/avatar/type2.png', duration: 150 },
    { src: '/avatar/type1.png', duration: 150 },
    { src: '/avatar/type2.png', duration: 150 },
    { src: '/avatar/type1.png', duration: 150 },
    { src: '/avatar/type2.png', duration: 150 },
    { src: '/avatar/type1.png', duration: 150 },
    { src: '/avatar/type2.png', duration: 150 },
    { src: '/avatar/type1.png', duration: 150 },
    { src: '/avatar/type2.png', duration: 150 },
    { src: '/avatar/type1.png', duration: 150 },
    { src: '/avatar/type2.png', duration: 150 },
    { src: '/avatar/type1.png', duration: 150 },
    { src: '/avatar/type2.png', duration: 150 },
    { src: '/avatar/type1.png', duration: 150 },
    { src: '/avatar/type2.png', duration: 150 },
    { src: '/avatar/type3.png', duration: 1800 },
  ]
  const [frameIndex, setFrameIndex] = useState(0)

  useEffect(() => {
    const { duration } = avatarFrames[frameIndex]
    const t = setTimeout(() => {
      setFrameIndex(prev => (prev + 1) % avatarFrames.length)
    }, duration)
    return () => clearTimeout(t)
  }, [frameIndex])

  return (
    <section className="panel active" id="panel-home">

      {/* ── Hero ── */}
      <div className="home-hero">

        {/* Left — name, bio, CTAs */}
        <div className="hero-left p-anim">
          <p className="hero-eyebrow">
            NUS · Data Science &amp; Analytics · Singapore
          </p>

          <h1 className="hero-name">
            Hi, I'm Joel.
          </h1>

          <p className="hero-desc">
            Final-year Data Science undergrad at NUS, minor in Quantitative Finance, graduating Dec 2026. <br />
            My interests lie in building ML pipelines that replace manual workflows, predictive modelling, anomaly detection, and applied AI for real-world operations.
          </p>

          <div className="hero-cta-row">
            <button
              className="btn-solid"
              onClick={() => onNavigate('projects')}
            >
              View my work →
            </button>
            <button
              className="btn-outline"
              onClick={() => onNavigate('contact')}
            >
              Get in touch
            </button>
          </div>
        </div>

        {/* Right — Animated avatar illustration */}
        <div className="hero-right p-anim">
          <img
            src={avatarFrames[frameIndex].src}
            alt="Joel working at his desk"
            className="hero-avatar"
            draggable="false"
          />
        </div>

      </div>

      {/* ── Selected Work ── */}
      <div className="work-section p-anim">
        <div className="work-header">
          <p className="hero-recent-label">selected work</p>
          <button
            className="hero-see-all"
            onClick={() => onNavigate('projects')}
          >
            All projects →
          </button>
        </div>

        <div className="work-grid">
          {featuredProjects.map(p => (
            <button
              key={p.slug}
              className="work-card"
              onClick={() => navigate(`/projects/${p.slug}`)}
            >
              <div className="work-card-meta">
                <span>{p.badgeLabel}</span>
                <span>{p.year}</span>
              </div>
              <h3 className="work-card-name">{p.name}</h3>
              <p className="work-card-tagline">{p.tagline}</p>
              <span className="work-card-cta">Read more →</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}