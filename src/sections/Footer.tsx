import { business } from '@/data/business'

export default function Footer() {
  return (
    <footer className="bg-ink px-6 py-12 text-center text-white/80">
      <p className="font-heading text-2xl font-semibold text-white">{business.name}</p>
      <p className="mt-2">
        {business.address.line1}, {business.address.line2} ·{' '}
        <a href={business.phoneHref} className="underline-offset-4 hover:underline">{business.phone}</a>
      </p>
      <p className="mx-auto mt-8 max-w-xl rounded-full bg-white/10 px-4 py-2 text-sm">
        Concept design prepared for {business.name} — demo only, not the official website.
      </p>
    </footer>
  )
}
