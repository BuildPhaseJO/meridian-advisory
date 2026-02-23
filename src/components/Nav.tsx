import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { to: '/about',        label: 'About' },
  { to: '/services',     label: 'Services' },
  { to: '/case-studies', label: 'Case Studies' },
  { to: '/contact',      label: 'Contact' },
]

export default function Nav() {
  const [isOpen, setIsOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname }            = useLocation()

  // Shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile nav on route change
  useEffect(() => {
    setIsOpen(false)
    document.body.style.overflow = ''
  }, [pathname])

  // Escape key closes menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) closeMenu()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen])

  function toggleMenu() {
    setIsOpen(v => {
      document.body.style.overflow = !v ? 'hidden' : ''
      return !v
    })
  }

  function closeMenu() {
    setIsOpen(false)
    document.body.style.overflow = ''
  }

  function isActive(to: string) {
    if (to === '/') return pathname === '/'
    return pathname === to
  }

  return (
    <>
      <nav
        className={`nav${scrolled ? ' scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container">
          <div className="nav__inner">
            <Link to="/" className="nav__logo">
              Meridian<span> Advisory</span>
            </Link>

            <div className="nav__links" role="list">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`nav__link${isActive(link.to) ? ' active' : ''}`}
                  role="listitem"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <button
              className={`nav__hamburger${isOpen ? ' open' : ''}`}
              onClick={toggleMenu}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`nav__mobile${isOpen ? ' open' : ''}`}
        role="dialog"
        aria-label="Mobile navigation"
        aria-modal={isOpen}
      >
        <div className="container">
          <nav className="nav__mobile-links">
            <Link
              to="/"
              className={`nav__mobile-link${pathname === '/' ? ' active' : ''}`}
              onClick={closeMenu}
            >
              Home
            </Link>
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`nav__mobile-link${isActive(link.to) ? ' active' : ''}`}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link to="/contact" className="btn btn--primary nav__mobile-cta" onClick={closeMenu}>
            Get in Touch
          </Link>
        </div>
      </div>
    </>
  )
}
