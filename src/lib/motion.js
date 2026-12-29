import { useEffect, useSyncExternalStore } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, useGSAP)
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger, useGSAP }

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))

/** Maps scroll progress to an index position that rests on every item before moving on. */
export function dwell(progress, count) {
  const raw = clamp(progress) * (count - 1)
  const base = Math.min(Math.floor(raw), count - 2)
  const t = clamp((raw - base - 0.22) / 0.56)
  return base + t * t * (3 - 2 * t)
}

export function useMedia(query) {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', notify)
      return () => mq.removeEventListener('change', notify)
    },
    () => window.matchMedia(query).matches,
  )
}

let lenis = null

export function useSmoothScroll(enabled) {
  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh())
    if (!enabled) return
    lenis = new Lenis({ lerp: 0.11 })
    const raf = (t) => lenis.raf(t * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenis = null
    }
  }, [enabled])
}

/** Scroll to a section selector or a pixel offset. */
export function scrollTo(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : null
  if (lenis) lenis.scrollTo(el ?? target, { duration: 1.3, force: true })
  else window.scrollTo({ top: el ? el.getBoundingClientRect().top + window.scrollY : target })
  el?.focus({ preventScroll: true })
}

export function pauseScroll(paused) {
  if (paused) lenis?.stop()
  else lenis?.start()
}

/** onClick for in-page links */
export const onAnchor = (after) => (e) => {
  e.preventDefault()
  after?.()
  scrollTo(e.currentTarget.getAttribute('href'))
}
