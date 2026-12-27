import { business } from '@/data/business'

export default function Footer() {
  return (
    <footer className="bg-ink px-6 py-12 text-white/85">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-heading text-2xl font-semibold text-white">{business.name}</p>
          <p className="mt-2">
            {business.address.line1}
            <br />
            {business.address.line2}
          </p>
          <a href={business.phoneHref} className="mt-1 inline-block font-bold text-white underline-offset-4 hover:underline">
            {business.phone}
          </a>
        </div>
        <p className="max-w-sm text-sm text-white/70">
          A concept design prepared for {business.name}. This is a demo, not the shop’s official website.
        </p>
      </div>
    </footer>
  )
}
