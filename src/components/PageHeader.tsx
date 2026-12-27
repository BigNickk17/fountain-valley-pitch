import type { ReactNode } from 'react'

/** Green-tile title band at the top of inner pages (clears the fixed header). */
export default function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="tile-wall px-6 pt-36 pb-16 text-white sm:pt-40">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-heading text-5xl font-semibold sm:text-6xl">{title}</h1>
        {children && <div className="mt-4 max-w-2xl text-lg text-white/90 sm:text-xl">{children}</div>}
      </div>
    </section>
  )
}
