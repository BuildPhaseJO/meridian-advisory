import { useEffect } from 'react'

export function useFadeIn() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.fade-in')

    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('visible'))
      return
    }

    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.08 }
    )

    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}
