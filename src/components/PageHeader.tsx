import { lazy, Suspense, useState, type ReactNode } from 'react'
import SplitText from '@/components/SplitText'
import { useReducedMotion } from '@/hooks/motion'

const ToppingScene = lazy(() => import('@/components/ToppingScene'))

/** Green-tile title band at the top of inner pages (clears the fixed header). Optional 3D toppings behind it. */
export default function PageHeader({ title, children, toppings = false }: { title: string; children?: ReactNode; toppings?: boolean }) {
  const reduced = useReducedMotion()
  const [wide] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches)
  const show3d = toppings && wide && !reduced

  return (
    <section className={`tile-wall relative overflow-hidden px-6 pt-36 pb-16 text-white sm:pt-40 ${show3d ? 'md:min-h-[420px]' : ''}`}>
      {show3d && (
        <Suspense fallback={null}>
          <ToppingScene className="absolute inset-0" />
        </Suspense>
      )}
      <div className="pointer-events-none relative mx-auto max-w-6xl">
        <SplitText
          text={title}
          tag="h1"
          trigger="load"
          effect="pop"
          splitType="chars"
          delay={35}
          textAlign="left"
          className="font-heading text-5xl font-semibold drop-shadow-[0_3px_0_rgba(0,0,0,0.15)] sm:text-6xl"
        />
        {children && <div className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 mt-4 max-w-2xl text-lg text-white/90 duration-700 sm:text-xl">{children}</div>}
      </div>
    </section>
  )
}
