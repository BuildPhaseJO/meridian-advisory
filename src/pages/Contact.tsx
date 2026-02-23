import { useState } from 'react'
import { useFadeIn } from '../hooks/useFadeIn'

interface FormData {
  name: string
  company: string
  email: string
  phone: string
  interest: string
  message: string
}

interface FormErrors {
  name?: string
  company?: string
  email?: string
  interest?: string
  message?: string
}

const initialData: FormData = {
  name: '', company: '', email: '', phone: '', interest: '', message: '',
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (data.name.trim().length < 2)
    errors.name = 'Please enter your full name.'
  if (data.company.trim().length < 2)
    errors.company = 'Please enter your company name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    errors.email = 'Please enter a valid email address.'
  if (!data.interest)
    errors.interest = 'Please select an area of interest.'
  if (data.message.trim().length < 20)
    errors.message = 'Please write a message of at least 20 characters.'
  return errors
}

export default function Contact() {
  const [formData, setFormData]   = useState<FormData>(initialData)
  const [errors, setErrors]       = useState<FormErrors>({})
  const [touched, setTouched]     = useState<Partial<Record<keyof FormData, boolean>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess]     = useState(false)

  useFadeIn()

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Re-validate on change if field was already touched with error
    if (touched[name as keyof FormData]) {
      const next = { ...formData, [name]: value }
      const errs = validate(next)
      setErrors(prev => ({ ...prev, [name]: errs[name as keyof FormErrors] }))
    }
  }

  function handleBlur(e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    const errs = validate(formData)
    setErrors(prev => ({ ...prev, [name]: errs[name as keyof FormErrors] }))
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const errs = validate(formData)
    setErrors(errs)
    // Mark all fields touched
    setTouched({ name: true, company: true, email: true, interest: true, message: true })

    if (Object.keys(errs).length > 0) {
      // Scroll to first error
      const firstField = document.querySelector<HTMLElement>('.form-group input.error, .form-group select.error, .form-group textarea.error')
      firstField?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    setSubmitting(true)
    // Simulate async submit
    setTimeout(() => {
      setFormData(initialData)
      setTouched({})
      setErrors({})
      setSubmitting(false)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 7000)
    }, 1400)
  }

  const fieldClass = (field: keyof FormErrors) =>
    errors[field] && touched[field] ? 'error' : ''

  return (
    <main>
      {/* ===== PAGE HERO ===== */}
      <section className="page-hero" aria-label="Contact page hero">
        <div className="container">
          <p className="label page-hero__label">Get in Touch</p>
          <h1 className="page-hero__title">
            Every engagement begins with a conversation.
          </h1>
          <p className="page-hero__desc">
            Tell us about your situation. We'll respond within one business day.
          </p>
        </div>
      </section>

      {/* ===== CONTACT SPLIT ===== */}
      <section className="contact-section" aria-label="Contact information and form">
        <div className="container">
          <div className="contact-section__inner">

            {/* Contact info */}
            <aside className="contact-info fade-in" aria-label="Contact details">
              <div>
                <h2 className="contact-info__title">We'd like to hear from you.</h2>
                <p className="contact-info__intro">
                  Whether you have a defined project brief or are still formulating the question,
                  we are glad to talk. Introductory conversations are always no-obligation.
                </p>
              </div>

              <div className="contact-info__divider" aria-hidden="true" />

              <div className="contact-info__block">
                <p className="contact-info__label">New Business</p>
                <a href="mailto:hello@meridianadvisory.com" className="contact-info__link">
                  hello@meridianadvisory.com
                </a>
              </div>

              <div className="contact-info__block">
                <p className="contact-info__label">Main Office</p>
                <a href="tel:+12125550100" className="contact-info__link">
                  +1 (212) 555-0100
                </a>
              </div>

              <div className="contact-info__block">
                <p className="contact-info__label">Address</p>
                <p className="contact-info__text">
                  Meridian Advisory Group<br />
                  350 Fifth Avenue, Suite 4100<br />
                  New York, NY 10118<br />
                  United States
                </p>
              </div>

              <div className="contact-info__block">
                <p className="contact-info__label">Office Hours</p>
                <p className="contact-info__text">
                  Monday – Friday<br />
                  8:30 am – 6:00 pm ET
                </p>
              </div>

              <div className="contact-info__block">
                <p className="contact-info__label">Also in</p>
                <p className="contact-info__text">
                  London &nbsp;·&nbsp; Singapore &nbsp;·&nbsp; Zürich
                </p>
              </div>
            </aside>

            {/* Form */}
            <div className="contact-form fade-in fade-in-delay-1">
              <h2 className="form-title">Send us a message</h2>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">

                  {/* Name */}
                  <div className="form-group">
                    <label htmlFor="name">
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Jane Smith"
                      autoComplete="name"
                      aria-required="true"
                      aria-describedby="nameError"
                      className={fieldClass('name')}
                    />
                    <span className="form-error" id="nameError" role="alert">
                      {touched.name ? errors.name : ''}
                    </span>
                  </div>

                  {/* Company */}
                  <div className="form-group">
                    <label htmlFor="company">
                      Company <span aria-hidden="true">*</span>
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Acme Corporation"
                      autoComplete="organization"
                      aria-required="true"
                      aria-describedby="companyError"
                      className={fieldClass('company')}
                    />
                    <span className="form-error" id="companyError" role="alert">
                      {touched.company ? errors.company : ''}
                    </span>
                  </div>

                  {/* Email */}
                  <div className="form-group">
                    <label htmlFor="email">
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="jane@acme.com"
                      autoComplete="email"
                      aria-required="true"
                      aria-describedby="emailError"
                      className={fieldClass('email')}
                    />
                    <span className="form-error" id="emailError" role="alert">
                      {touched.email ? errors.email : ''}
                    </span>
                  </div>

                  {/* Phone (optional) */}
                  <div className="form-group">
                    <label htmlFor="phone">
                      Phone{' '}
                      <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>
                        (optional)
                      </span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (212) 555-0100"
                      autoComplete="tel"
                    />
                  </div>

                  {/* Area of interest */}
                  <div className="form-group form-group--full">
                    <label htmlFor="interest">
                      Area of Interest <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-required="true"
                      aria-describedby="interestError"
                      className={fieldClass('interest')}
                    >
                      <option value="">Select a service area…</option>
                      <option value="strategy">Strategy &amp; Transformation</option>
                      <option value="org-design">Organisational Design</option>
                      <option value="ma">M&amp;A Advisory</option>
                      <option value="operating-model">Operating Model Design</option>
                      <option value="operations">Operational Performance</option>
                      <option value="leadership">Executive Leadership &amp; Governance</option>
                      <option value="other">Other / Not sure yet</option>
                    </select>
                    <span className="form-error" id="interestError" role="alert">
                      {touched.interest ? errors.interest : ''}
                    </span>
                  </div>

                  {/* Message */}
                  <div className="form-group form-group--full">
                    <label htmlFor="message">
                      How can we help? <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      rows={6}
                      placeholder="Briefly describe your situation or challenge. The more context you provide, the more useful our initial response will be."
                      aria-required="true"
                      aria-describedby="messageError"
                      className={fieldClass('message')}
                    />
                    <span className="form-error" id="messageError" role="alert">
                      {touched.message ? errors.message : ''}
                    </span>
                  </div>

                </div>

                <div className="form-submit">
                  <button
                    type="submit"
                    className="btn btn--primary"
                    disabled={submitting}
                  >
                    {submitting ? 'Sending…' : 'Send Message'}
                  </button>
                </div>

                {success && (
                  <div className="form-success" role="status" aria-live="polite">
                    ✓&nbsp; Thank you — we've received your message and will be in touch
                    within one business day.
                  </div>
                )}
              </form>
            </div>

          </div>
        </div>
      </section>
    </main>
  )
}
