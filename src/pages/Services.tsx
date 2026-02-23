import { Link } from 'react-router-dom'
import { useFadeIn } from '../hooks/useFadeIn'

const ArrowRight = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
)

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
    name: 'Strategy & Transformation',
    desc: 'We help leadership teams make the fundamental choices that determine long-run competitive position. From corporate portfolio strategy to business unit growth agendas, our work is grounded in industry structure analysis, financial modelling, and a clear-eyed view of organisational capability.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <rect x="9" y="2" width="6" height="4" rx="1" />
        <rect x="2" y="18" width="6" height="4" rx="1" />
        <rect x="9" y="18" width="6" height="4" rx="1" />
        <rect x="16" y="18" width="6" height="4" rx="1" />
        <line x1="12" y1="6" x2="12" y2="12" />
        <line x1="5" y1="12" x2="19" y2="12" />
        <line x1="5" y1="12" x2="5" y2="18" />
        <line x1="12" y1="12" x2="12" y2="18" />
        <line x1="19" y1="12" x2="19" y2="18" />
      </svg>
    ),
    name: 'Organisational Design',
    desc: 'Structure follows strategy — but most organisations evolve their structure reactively, layering complexity on top of historical decisions. We design organisations from first principles: clarifying mandates, accountability, governance, and the flows of information and capital that drive execution.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <circle cx="18" cy="5" r="3" />
        <circle cx="18" cy="19" r="3" />
        <circle cx="6" cy="12" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
    ),
    name: 'M&A Advisory',
    desc: 'From acquisition strategy and target screening to deal thesis validation, commercial due diligence, and Day 1 integration planning — we support the full transaction lifecycle. We bring independent rigour to the critical decisions that are often made under time and information pressure.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    name: 'Operating Model Design',
    desc: 'The operating model is the bridge between strategy and execution. We help organisations redesign how work flows, how decisions are made, and how functions are structured and resourced — ensuring the model amplifies strategy rather than constraining it.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
    name: 'Operational Performance',
    desc: 'We work with operations and finance leadership to identify and capture concrete performance improvements — cost reduction, margin expansion, working capital optimisation, and productivity uplift — without sacrificing quality or service levels. Sustainable improvement, not one-time cost extraction.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    name: 'Executive Leadership & Governance',
    desc: 'We advise boards and C-suite teams on leadership effectiveness, succession planning, and board governance design. In a period of rapid change, the quality of leadership decisions is the most significant determinant of organisational resilience and value creation.',
  },
]

const steps = [
  {
    n: '01',
    name: 'Diagnose',
    desc: 'We invest significant time upfront to understand your situation with precision — interviews, data analysis, benchmarking, and external perspective — before forming any hypothesis about solutions.',
  },
  {
    n: '02',
    name: 'Design',
    desc: 'Working collaboratively with your leadership team, we develop strategic options, test them against hard data, and build consensus around the highest-confidence path forward.',
  },
  {
    n: '03',
    name: 'Implement',
    desc: 'We do not write implementation plans and step back. We embed with your teams to drive the change, remove blockers, and maintain pace — adjusting the approach as real-world evidence accumulates.',
  },
  {
    n: '04',
    name: 'Sustain',
    desc: 'We measure outcomes against the objectives agreed at the start, build in-house capability to continue the work, and offer ongoing advisory support as your situation evolves.',
  },
]

export default function Services() {
  useFadeIn()

  return (
    <main>
      {/* ===== PAGE HERO ===== */}
      <section className="page-hero" aria-label="Services overview">
        <div className="container">
          <p className="label page-hero__label">What We Do</p>
          <h1 className="page-hero__title">
            Six practice areas.<br />One integrated method.
          </h1>
          <p className="page-hero__desc">
            Our services are designed to address the strategic, organisational, and operational
            challenges that have the most consequence for long-term enterprise value.
          </p>
        </div>
      </section>

      {/* ===== SERVICE CARDS ===== */}
      <section className="services-grid" aria-label="Our services">
        <div className="container">
          <div className="services-grid__inner">
            {services.map((s, i) => (
              <article
                key={s.name}
                className={`service-card fade-in${i % 2 === 1 ? ' fade-in-delay-1' : ''}`}
              >
                <div className="service-card__icon" aria-hidden="true">
                  {s.icon}
                </div>
                <h2 className="service-card__name">{s.name}</h2>
                <p className="service-card__desc">{s.desc}</p>
                <Link
                  to="/contact"
                  className="service-card__link"
                  aria-label={`Learn more about ${s.name}`}
                >
                  Learn more <ArrowRight />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="process" aria-label="Our process">
        <div className="container">
          <div className="section-header fade-in">
            <p className="label section-header__label">How We Work</p>
            <h2 className="section-header__title">A disciplined four-phase method.</h2>
            <p className="section-header__desc">
              Every engagement follows the same rigorous structure, adapted to your context
              and timeline.
            </p>
          </div>

          <div className="process__steps">
            {steps.map((s, i) => (
              <div
                key={s.n}
                className={`process-step fade-in${i > 0 ? ` fade-in-delay-${i}` : ''}`}
              >
                <div className="process-step__number" aria-label={`Step ${s.n}`}>{s.n}</div>
                <h3 className="process-step__name">{s.name}</h3>
                <p className="process-step__desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BAND ===== */}
      <section className="cta-band" aria-label="Contact call to action">
        <div className="container">
          <div className="cta-band__inner">
            <div>
              <h2 className="cta-band__title">Ready to get started?</h2>
              <p className="cta-band__sub">Tell us your challenge. We respond within 24 hours.</p>
            </div>
            <Link to="/contact" className="btn btn--light">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
