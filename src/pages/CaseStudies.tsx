import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useFadeIn } from '../hooks/useFadeIn'

type Category = 'all' | 'strategy' | 'operations' | 'ma' | 'organisation'

interface CaseStudy {
  id: number
  category: Exclude<Category, 'all'>
  categoryLabel: string
  title: string
  outcome: string
  image: React.ReactNode
}

const ArrowRight = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
)

const caseStudies: CaseStudy[] = [
  {
    id: 1,
    category: 'strategy',
    categoryLabel: 'Strategy',
    title: 'Repositioning a European Industrial Conglomerate for Profitable Growth',
    outcome: 'A €4.2B group facing three consecutive years of margin compression engaged us to redesign its portfolio strategy and divisional growth agendas. Our work identified structural misalignment across five business units and produced a three-year roadmap that delivered an 18% improvement in group EBIT margin within 14 months.',
    image: (
      <svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="30" width="10" height="20" rx="1" fill="#BCBCB8" />
        <rect x="25" y="20" width="10" height="30" rx="1" fill="#BCBCB8" />
        <rect x="40" y="10" width="10" height="40" rx="1" fill="#BCBCB8" />
        <rect x="55" y="15" width="10" height="35" rx="1" fill="#BCBCB8" />
        <polyline points="15,28 30,18 45,8 60,13" strokeWidth="2" stroke="#AEAEAA" fill="none" />
      </svg>
    ),
  },
  {
    id: 2,
    category: 'ma',
    categoryLabel: 'M&A',
    title: 'Post-Merger Integration for a North American Technology Services Acquirer',
    outcome: 'Following a $680M acquisition, a technology services group retained Meridian to lead the integration workstream across people, processes, and technology platforms. We delivered a Day 1 operating model, managed 23 integration workstreams, and helped the combined entity achieve its synergy targets six months ahead of plan — capturing $47M in annual cost synergies.',
    image: (
      <svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="30" r="14" fill="none" stroke="#C8C8C2" strokeWidth="1.5" />
        <circle cx="60" cy="30" r="14" fill="none" stroke="#C8C8C2" strokeWidth="1.5" />
        <path d="M34 20 Q40 30 34 40" fill="none" stroke="#AEAEAA" strokeWidth="1.5" />
        <path d="M46 20 Q40 30 46 40" fill="none" stroke="#AEAEAA" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: 3,
    category: 'operations',
    categoryLabel: 'Operations',
    title: 'Supply Chain Redesign for a Global Consumer Goods Manufacturer',
    outcome: 'A consumer goods manufacturer with operations across 14 countries was carrying 28% more inventory than industry benchmarks while simultaneously experiencing service failures. We redesigned the supply chain network, implemented a sales and operations planning process, and reduced inventory by $120M while improving on-time-in-full delivery from 71% to 94%.',
    image: (
      <svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="30" r="18" fill="none" stroke="#C8C8C2" strokeWidth="1.5" />
        <circle cx="40" cy="30" r="10" fill="none" stroke="#BCBCB8" strokeWidth="1.5" />
        <circle cx="40" cy="30" r="3" fill="#AEAEAA" />
        <line x1="40" y1="12" x2="40" y2="18" stroke="#AEAEAA" strokeWidth="2" />
        <line x1="40" y1="42" x2="40" y2="48" stroke="#AEAEAA" strokeWidth="2" />
        <line x1="22" y1="30" x2="28" y2="30" stroke="#AEAEAA" strokeWidth="2" />
        <line x1="52" y1="30" x2="58" y2="30" stroke="#AEAEAA" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: 4,
    category: 'organisation',
    categoryLabel: 'Organisation',
    title: 'Operating Model Transformation for a Regional Financial Services Group',
    outcome: 'A regional financial services group with $3.1B in assets under management had grown through acquisition into a fragmented operating structure with 11 separate P&L entities and no shared services infrastructure. We redesigned the operating model, consolidated back-office functions, and reduced the management cost ratio by 340 basis points over 18 months.',
    image: (
      <svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
        <rect x="32" y="8" width="16" height="10" rx="1" fill="none" stroke="#C8C8C2" strokeWidth="1.5" />
        <rect x="8" y="42" width="16" height="10" rx="1" fill="none" stroke="#C8C8C2" strokeWidth="1.5" />
        <rect x="32" y="42" width="16" height="10" rx="1" fill="none" stroke="#C8C8C2" strokeWidth="1.5" />
        <rect x="56" y="42" width="16" height="10" rx="1" fill="none" stroke="#C8C8C2" strokeWidth="1.5" />
        <line x1="40" y1="18" x2="40" y2="32" stroke="#BCBCB8" strokeWidth="1.5" />
        <line x1="16" y1="32" x2="64" y2="32" stroke="#BCBCB8" strokeWidth="1.5" />
        <line x1="16" y1="32" x2="16" y2="42" stroke="#BCBCB8" strokeWidth="1.5" />
        <line x1="40" y1="32" x2="40" y2="42" stroke="#BCBCB8" strokeWidth="1.5" />
        <line x1="64" y1="32" x2="64" y2="42" stroke="#BCBCB8" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: 5,
    category: 'strategy',
    categoryLabel: 'Strategy',
    title: 'Market Entry Strategy for an Asia-Pacific Expansion in Healthcare Services',
    outcome: 'A leading US-based healthcare services provider engaged Meridian to build its Asia-Pacific market entry strategy across four priority markets. Our work identified Singapore and Australia as the optimal entry sequence, defined the partnership versus organic build framework, and produced a five-year financial model that secured board approval for a $180M capital allocation.',
    image: (
      <svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
        <polyline points="8,48 24,28 36,36 52,16 72,24" fill="none" stroke="#C8C8C2" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="8" cy="48" r="3" fill="#AEAEAA" />
        <circle cx="24" cy="28" r="3" fill="#AEAEAA" />
        <circle cx="36" cy="36" r="3" fill="#AEAEAA" />
        <circle cx="52" cy="16" r="3" fill="#AEAEAA" />
        <circle cx="72" cy="24" r="3" fill="#AEAEAA" />
      </svg>
    ),
  },
  {
    id: 6,
    category: 'ma',
    categoryLabel: 'M&A',
    title: 'Commercial Due Diligence on a €290M Private Equity Acquisition in Logistics',
    outcome: 'Acting for the acquiring private equity firm, we conducted commercial due diligence on a European logistics platform within a highly compressed five-week timeline. Our analysis identified a structural market share risk that reduced the proposed entry valuation by €35M, and provided the investment committee with a differentiated 100-day value creation plan.',
    image: (
      <svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 30 L40 10 L65 30 L65 50 L15 50 Z" fill="none" stroke="#C8C8C2" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="40" y1="10" x2="40" y2="50" stroke="#BCBCB8" strokeWidth="1" strokeDasharray="3,3" />
        <line x1="15" y1="30" x2="65" y2="30" stroke="#BCBCB8" strokeWidth="1" strokeDasharray="3,3" />
      </svg>
    ),
  },
]

const filters: { value: Category; label: string }[] = [
  { value: 'all',          label: 'All' },
  { value: 'strategy',     label: 'Strategy' },
  { value: 'operations',   label: 'Operations' },
  { value: 'ma',           label: 'M&A' },
  { value: 'organisation', label: 'Organisation' },
]

export default function CaseStudies() {
  const [activeFilter, setActiveFilter] = useState<Category>('all')
  useFadeIn()

  const visible = caseStudies.filter(
    c => activeFilter === 'all' || c.category === activeFilter
  )

  return (
    <main>
      {/* ===== PAGE HERO ===== */}
      <section className="page-hero" aria-label="Case studies overview">
        <div className="container">
          <p className="label page-hero__label">Client Work</p>
          <h1 className="page-hero__title">Results that speak for themselves.</h1>
          <p className="page-hero__desc">
            A selection of engagements across our practice areas. Client names and certain
            details have been anonymised at client request.
          </p>
        </div>
      </section>

      {/* ===== FILTER ===== */}
      <div className="container">
        <div className="case-filter" role="group" aria-label="Filter case studies by category">
          {filters.map(f => (
            <button
              key={f.value}
              className={`case-filter__btn${activeFilter === f.value ? ' active' : ''}`}
              onClick={() => setActiveFilter(f.value)}
              aria-pressed={activeFilter === f.value}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* ===== CARD GRID ===== */}
      <section className="case-studies-grid" aria-label="Case studies">
        <div className="container">
          <div className="case-studies__grid">
            {visible.map((c, i) => (
              <article
                key={c.id}
                className={`case-card fade-in visible${i % 2 === 1 ? ' fade-in-delay-1' : ''}`}
              >
                <div className="case-card__image" aria-hidden="true">
                  <div className="case-card__image-inner">
                    {c.image}
                  </div>
                </div>
                <div className="case-card__content">
                  <span className="case-card__tag">{c.categoryLabel}</span>
                  <h2 className="case-card__title">{c.title}</h2>
                  <p className="case-card__outcome">{c.outcome}</p>
                  <Link to="/contact" className="case-card__link" aria-label={`Read more about ${c.title}`}>
                    Read more <ArrowRight />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BAND ===== */}
      <section className="cta-band" aria-label="Contact call to action">
        <div className="container">
          <div className="cta-band__inner">
            <div>
              <h2 className="cta-band__title">Facing a similar challenge?</h2>
              <p className="cta-band__sub">
                We'd be glad to discuss how we've approached it elsewhere.
              </p>
            </div>
            <Link to="/contact" className="btn btn--light">Start a Conversation</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
