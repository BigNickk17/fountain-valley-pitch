import { useEffect, useRef, type HTMLAttributes } from 'react'
import { useFinePointer, useReducedMotion } from '@/hooks/motion'

type Props = HTMLAttributes<HTMLElement> & { as?: 'li' | 'div' | 'article'; max?: number; glare?: boolean }

/** vanilla-tilt on mouse devices: the card leans toward the cursor and catches a little shine. */
export default function Tilt({ as: Tag = 'div', max = 10, glare = true, children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current as (HTMLElement & { vanillaTilt?: { destroy: () => void } }) | null
    if (!el || !fine || reduced) return
    // start tilting on the first hover, so it never fights a card's entrance animation
    let cancelled = false
    const start = () => {
      import('vanilla-tilt').then(({ default: VanillaTilt }) => {
        if (cancelled || el.vanillaTilt) return
        VanillaTilt.init(el, { max, speed: 500, scale: 1.03, glare, 'max-glare': 0.35, perspective: 900, gyroscope: false })
        el.dispatchEvent(new MouseEvent('mouseenter'))
      })
    }
    el.addEventListener('pointerenter', start, { once: true })
    return () => {
      cancelled = true
      el.removeEventListener('pointerenter', start)
      el.vanillaTilt?.destroy()
    }
  }, [fine, reduced, max, glare])

  return (
    <Tag ref={ref as never} {...rest} style={{ transformStyle: 'preserve-3d', ...rest.style }}>
      {children}
    </Tag>
  )
}
