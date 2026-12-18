import { useEffect, useRef } from 'react'

export default function Section({ id, title, children }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const items = section.querySelectorAll(
      ':scope > h2, .card, .skill-group, .about, .resume-actions, .contact-card'
    )

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-revealed'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    )

    items.forEach((item, index) => {
      item.classList.add('reveal-on-scroll')
      item.style.setProperty('--reveal-delay', `${Math.min(index * 85, 340)}ms`)
      observer.observe(item)
    })

    return () => observer.disconnect()
  }, [id])

  return (
    <section ref={sectionRef} id={id} className="page">
      <h2>{title}</h2>
      {children}
    </section>
  )
}
