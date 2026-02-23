import { Link } from 'react-router-dom'
import { useFadeIn } from '../hooks/useFadeIn'

export default function Home() {
  useFadeIn()

  return (
    <main>
      {/* ===== HERO ===== */}
      <section className="hero" aria-label="Hero">
        <div className="container">
          <div className="hero__inner">
            <div className="hero__content">
              <p className="label hero__label">Management Consultancy</p>
              <h1 className="hero__headline">
                Clarity.<br />Strategy.<br />Results.
              </h1>
              <p className="hero__subline">
                We partner with leadership teams to solve their most consequential
                strategic and organisational challenges.
              </p>
              <div className="hero__actions">
                <Link to="/services" className="btn btn--primary">Our Services</Link>
                <Link to="/case-studies" className="btn btn--ghost">View Case Studies</Link>
              </div>
            </div>

            <div className="hero__visual" aria-hidden="true">
              <div className="hero__visual-grid">
                <div className="hero__visual-cell" />
                <div className="hero__visual-cell" />
                <div className="hero__visual-cell" />
              </div>
              <div className="hero__visual-stat">
                <div className="hero__visual-stat-number">94%</div>
                <div className="hero__visual-stat-label">Client satisfaction rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VALUE PROPS ===== */}
      <section className="value-props" aria-label="Our approach">
        <div className="container">
          <div className="value-props__grid">

            <div className="value-prop fade-in">
              <div className="value-prop__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="12" width="4" height="9" rx="1" />
                  <rect x="10" y="7" width="4" height="14" rx="1" />
                  <rect x="17" y="3" width="4" height="18" rx="1" />
                </svg>
              </div>
              <h3 className="value-prop__title">Rigorous Analysis</h3>
              <p className="value-prop__desc">
                Every engagement begins with deep diagnostic work. We build our recommendations
                on evidence, not assumption — grounding strategy in operational reality.
              </p>
            </div>

            <div className="value-prop fade-in fade-in-delay-1">
              <div className="value-prop__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 11l3 3L22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              </div>
              <h3 className="value-prop__title">Trusted Partnership</h3>
              <p className="value-prop__desc">
                We work alongside your team — not above it. Our consultants bring genuine
                expertise and hold themselves accountable to your outcomes, not our deliverables.
              </p>
            </div>

            <div className="value-prop fade-in fade-in-delay-2">
              <div className="value-prop__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
              </div>
              <h3 className="value-prop__title">Measurable Impact</h3>
              <p className="value-prop__desc">
                We define success in concrete terms before we start. Our engagements close with
                clear metrics, embedded capability, and momentum that lasts after we leave.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ===== FEATURED CASE STUDY ===== */}
      <section className="featured-case" aria-label="Featured case study">
        <div className="container">
          <div className="featured-case__inner fade-in">

            <div className="featured-case__image" aria-hidden="true">
              <span className="featured-case__image-tag">Strategy &amp; Transformation</span>
            </div>

            <div className="featured-case__content">
              <p className="label featured-case__label">Featured Case Study</p>
              <h2 className="featured-case__title">
                Repositioning a Global Industrial Group for Profitable Growth
              </h2>
              <p className="featured-case__desc">
                A €4.2B European industrial conglomerate engaged us to redesign its corporate
                portfolio strategy following three years of declining margins. We diagnosed
                structural misalignment across five business units and co-developed a three-year
                growth roadmap that returned the group to double-digit EBIT improvement.
              </p>

              <div className="featured-case__outcome">
                <div className="featured-case__metric">
                  <span className="featured-case__metric-value">+18%</span>
                  <span className="featured-case__metric-label">EBIT margin improvement</span>
                </div>
                <div className="featured-case__metric">
                  <span className="featured-case__metric-value">14mo</span>
                  <span className="featured-case__metric-label">Time to measurable impact</span>
                </div>
                <div className="featured-case__metric">
                  <span className="featured-case__metric-value">5</span>
                  <span className="featured-case__metric-label">Business units realigned</span>
                </div>
              </div>

              <Link to="/case-studies" className="btn btn--secondary">
                Read Case Studies
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ===== CLIENTS BAR ===== */}
      <section className="clients-bar" aria-label="Selected clients">
        <div className="container">
          <p className="label clients-bar__label">Trusted by leading organisations</p>
          <div className="clients-bar__logos" aria-hidden="true">

            <div className="clients-bar__logo">
              <svg viewBox="0 0 120 28" xmlns="http://www.w3.org/2000/svg">
                <text x="0" y="22" fontFamily="sans-serif" fontSize="18" fontWeight="700" letterSpacing="-0.5">NEXCOR</text>
              </svg>
            </div>
            <div className="clients-bar__logo">
              <svg viewBox="0 0 120 28" xmlns="http://www.w3.org/2000/svg">
                <text x="0" y="22" fontFamily="sans-serif" fontSize="18" fontWeight="300" letterSpacing="3">VANTIS</text>
              </svg>
            </div>
            <div className="clients-bar__logo">
              <svg viewBox="0 0 120 28" xmlns="http://www.w3.org/2000/svg">
                <text x="0" y="22" fontFamily="sans-serif" fontSize="18" fontWeight="700" letterSpacing="-0.5">Ardent</text>
              </svg>
            </div>
            <div className="clients-bar__logo">
              <svg viewBox="0 0 120 28" xmlns="http://www.w3.org/2000/svg">
                <text x="0" y="22" fontFamily="sans-serif" fontSize="16" fontWeight="400" letterSpacing="1.5">STRATUM</text>
              </svg>
            </div>
            <div className="clients-bar__logo">
              <svg viewBox="0 0 120 28" xmlns="http://www.w3.org/2000/svg">
                <text x="0" y="22" fontFamily="sans-serif" fontSize="18" fontWeight="600" letterSpacing="-0.5">Pelion</text>
              </svg>
            </div>
            <div className="clients-bar__logo">
              <svg viewBox="0 0 120 28" xmlns="http://www.w3.org/2000/svg">
                <text x="0" y="22" fontFamily="sans-serif" fontSize="14" fontWeight="400" letterSpacing="2">CRESTLINE</text>
              </svg>
            </div>

          </div>
        </div>
      </section>

      {/* ===== CTA BAND ===== */}
      <section className="cta-band" aria-label="Contact call to action">
        <div className="container">
          <div className="cta-band__inner">
            <div>
              <h2 className="cta-band__title">Let's talk.</h2>
              <p className="cta-band__sub">
                Tell us about your challenge. We'll tell you how we'd approach it.
              </p>
            </div>
            <Link to="/contact" className="btn btn--light">Start a Conversation</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
