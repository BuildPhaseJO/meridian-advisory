import { Link } from 'react-router-dom'
import { useFadeIn } from '../hooks/useFadeIn'

const PersonIcon = () => (
  <svg viewBox="0 0 72 80" xmlns="http://www.w3.org/2000/svg">
    <circle cx="36" cy="22" r="14" />
    <path d="M4 72c0-17.7 14.3-32 32-32s32 14.3 32 32" />
  </svg>
)

export default function About() {
  useFadeIn()

  return (
    <main>
      {/* ===== PAGE HERO ===== */}
      <section className="page-hero" aria-label="About Meridian Advisory">
        <div className="container">
          <p className="label page-hero__label">Our Firm</p>
          <h1 className="page-hero__title">
            Independent thinking.<br />Unconditional commitment.
          </h1>
          <p className="page-hero__desc">
            Meridian Advisory was founded by practitioners who spent years inside the world's
            leading consultancies and decided to do things differently — smaller, sharper,
            and more accountable.
          </p>
        </div>
      </section>

      {/* ===== MISSION / APPROACH ===== */}
      <section className="mission" aria-label="Mission and approach">
        <div className="container">
          <div className="mission__inner">

            <div className="mission__text fade-in">
              <p className="label">Our Philosophy</p>
              <h2>Strategy without implementation is just advice.</h2>
              <p>
                We founded Meridian on a simple conviction: the most valuable thing a
                consultancy can do is close the gap between insight and execution. Too many
                engagements end with a polished slide deck and an unanswered question — now what?
              </p>
              <p>
                Our teams work in four to eight week diagnostic sprints before any recommendation
                is made. We believe the quality of the question determines the quality of the
                answer, and that organisations rarely fail from lack of strategy — they fail from
                lack of coherence between strategy and daily decision-making.
              </p>
              <p>
                Every Meridian engagement is led by a senior partner, not delegated to junior
                staff. The person who sells the work does the work. This keeps us honest, sharp,
                and genuinely accountable to the outcomes we promise.
              </p>
            </div>

            <div className="mission__pullquote fade-in fade-in-delay-1">
              <blockquote>
                "The mark of a great advisory firm isn't the quality of its first presentation
                — it's the quality of its clients' decisions five years after the engagement ends."
              </blockquote>
              <cite>— Elena Marchetti, Founding Partner</cite>
            </div>

          </div>
        </div>
      </section>

      {/* ===== TEAM ===== */}
      <section className="team" aria-label="Our team">
        <div className="container">
          <div className="section-header fade-in">
            <p className="label section-header__label">The Team</p>
            <h2 className="section-header__title">
              Senior practitioners.<br />Every engagement.
            </h2>
            <p className="section-header__desc">
              Our partners average 18 years of industry and advisory experience across four continents.
            </p>
          </div>

          <div className="team__grid">

            <div className="team-card fade-in">
              <div className="team-card__photo" aria-hidden="true">
                <div className="team-card__photo-placeholder">
                  <PersonIcon />
                </div>
              </div>
              <div className="team-card__content">
                <h3 className="team-card__name">Elena Marchetti</h3>
                <p className="team-card__title">Founding Partner &amp; CEO</p>
                <p className="team-card__bio">
                  Elena built the corporate strategy practice at a global Tier 1 firm before
                  founding Meridian in 2014. She specialises in portfolio strategy and enterprise
                  transformation for industrial and consumer businesses.
                </p>
              </div>
            </div>

            <div className="team-card fade-in fade-in-delay-1">
              <div className="team-card__photo" aria-hidden="true">
                <div className="team-card__photo-placeholder">
                  <PersonIcon />
                </div>
              </div>
              <div className="team-card__content">
                <h3 className="team-card__name">James Okafor</h3>
                <p className="team-card__title">Partner, M&amp;A Advisory</p>
                <p className="team-card__bio">
                  James brings 20 years of M&A advisory experience spanning 60+ transactions
                  across Europe, North America, and Sub-Saharan Africa. He leads Meridian's
                  deal strategy and post-merger integration practice.
                </p>
              </div>
            </div>

            <div className="team-card fade-in fade-in-delay-2">
              <div className="team-card__photo" aria-hidden="true">
                <div className="team-card__photo-placeholder">
                  <PersonIcon />
                </div>
              </div>
              <div className="team-card__content">
                <h3 className="team-card__name">Priya Nair</h3>
                <p className="team-card__title">Partner, Organisation &amp; Performance</p>
                <p className="team-card__bio">
                  Priya is a specialist in organisational design and operating model
                  transformation. Prior to Meridian she held senior leadership roles at two
                  Fortune 500 companies and a leading strategy consultancy.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===== VALUES ===== */}
      <section className="values" aria-label="Our values">
        <div className="container">
          <div className="section-header fade-in">
            <p className="label section-header__label">What We Stand For</p>
            <h2 className="section-header__title">
              Four principles that govern every engagement.
            </h2>
          </div>

          <ol className="values__list">
            {[
              {
                n: '01',
                title: 'Evidence before opinion.',
                desc: 'We do not arrive with pre-formed answers. Every recommendation we make is grounded in primary research, financial analysis, and direct engagement with the people who run your operations. Consultants who tell you what you want to hear are doing you a disservice.',
              },
              {
                n: '02',
                title: 'Intellectual honesty, always.',
                desc: 'We will tell you what we believe, not what is convenient. If the data contradicts the hypothesis, we say so. If the strategy is sound but the organisation isn\'t ready to execute it, we say that too. Our reputation depends on your success — not on our being agreed with.',
              },
              {
                n: '03',
                title: 'Capability transfer, not dependency.',
                desc: 'A successful engagement leaves your team more capable than it was before we arrived. We embed thinking frameworks, build analytical muscle, and coach decision-making — so that when we leave, the work continues at the same standard.',
              },
              {
                n: '04',
                title: 'Selectivity as a form of respect.',
                desc: 'We take on a limited number of engagements at any one time. This is a deliberate choice. We would rather decline a mandate than dilute our attention. If we tell you we can help, we mean it — and we have the bandwidth to prove it.',
              },
            ].map(v => (
              <li key={v.n} className="value-item fade-in">
                <span className="value-item__number">{v.n}</span>
                <div className="value-item__content">
                  <h3 className="value-item__title">{v.title}</h3>
                  <p className="value-item__desc">{v.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== CTA BAND ===== */}
      <section className="cta-band" aria-label="Contact call to action">
        <div className="container">
          <div className="cta-band__inner">
            <div>
              <h2 className="cta-band__title">Work with us.</h2>
              <p className="cta-band__sub">
                Engagements begin with a no-obligation conversation about your challenge.
              </p>
            </div>
            <Link to="/contact" className="btn btn--light">Get in Touch</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
