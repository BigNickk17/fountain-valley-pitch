import { useEffect, useState, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Recalculate trigger positions once late-loading fonts and images have settled the layout.
if (typeof window !== 'undefined') {
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true })
}

const QUERY = '(prefers-reduced-motion: reduce)'

export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(QUERY).matches,
  )
  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

/** True on devices with a mouse or trackpad (tilt and hover effects only make sense there). */
export function useFinePointer() {
  const [fine] = useState(() => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  return fine
}

/** Runs `onEnter` once when the element first scrolls into view. */
export function useOnceInView<T extends Element>(ref: RefObject<T | null>, onEnter: () => void | (() => void), threshold = 0.25) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let cleanup: void | (() => void)
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect()
          cleanup = onEnter()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      if (typeof cleanup === 'function') cleanup()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
