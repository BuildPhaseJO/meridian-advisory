import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              Meridian<span> Advisory</span>
            </Link>
            <p className="footer__tagline">
              Independent management consulting for complex strategic challenges.
              Clarity, precision, results.
            </p>
          </div>

          <div>
            <p className="footer__nav-title">Navigate</p>
            <ul className="footer__nav-links">
              <li><Link to="/"         className="footer__nav-link">Home</Link></li>
              <li><Link to="/about"    className="footer__nav-link">About</Link></li>
              <li><Link to="/services" className="footer__nav-link">Services</Link></li>
            </ul>
          </div>

          <div>
            <p className="footer__nav-title">Work</p>
            <ul className="footer__nav-links">
              <li><Link to="/case-studies" className="footer__nav-link">Case Studies</Link></li>
              <li><Link to="/contact"      className="footer__nav-link">Contact</Link></li>
            </ul>
          </div>

          <div>
            <p className="footer__nav-title">Contact</p>
            <ul className="footer__nav-links">
              <li>
                <a href="mailto:hello@meridianadvisory.com" className="footer__nav-link">
                  hello@meridianadvisory.com
                </a>
              </li>
              <li>
                <a href="tel:+12125550100" className="footer__nav-link">
                  +1 (212) 555-0100
                </a>
              </li>
              <li className="footer__nav-link" style={{ marginTop: 8, cursor: 'default' }}>
                350 Fifth Avenue, Suite 4100<br />
                New York, NY 10118
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; 2026 Meridian Advisory Group. All rights reserved.
          </p>
          <div className="footer__legal">
            <a href="#" className="footer__legal-link">Privacy Policy</a>
            <a href="#" className="footer__legal-link">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
