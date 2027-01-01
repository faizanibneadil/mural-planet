'use client'

import { useEffect } from 'react'

const selector = '.reveal,.reveal-zoom,.reveal-left,.reveal-right,.reveal-fade'

/** Scroll reveals for browsers without CSS scroll-driven animations (see the motion part of globals.css). */
export function RevealFallback() {
  useEffect(() => {
    if (CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) return
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    if (!motion.matches) return

    const root = document.documentElement
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.setAttribute('data-in', '')
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    )
    const scan = () => document.querySelectorAll(`:is(${selector}):not([data-in])`).forEach((el) => io.observe(el))
    // Page changes and the project filter add elements after the first scan
    const mo = new MutationObserver(scan)
    const stop = () => {
      root.classList.remove('mp-io')
      io.disconnect()
      mo.disconnect()
      motion.removeEventListener('change', stop)
    }

    root.classList.add('mp-io')
    scan()
    mo.observe(document.body, { childList: true, subtree: true })
    motion.addEventListener('change', stop)
    return stop
  }, [])
  return null
}
