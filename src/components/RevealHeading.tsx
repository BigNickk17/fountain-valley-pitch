import SplitText, { type SplitTextEffect } from '@/components/SplitText'

/** Section heading that animates in when scrolled into view. Each section picks its own effect. */
export default function RevealHeading({ text, effect = 'rise', className = '', split = 'words' }: { text: string; effect?: SplitTextEffect; className?: string; split?: 'chars' | 'words' }) {
  return (
    <SplitText
      text={text}
      tag="h2"
      trigger="view"
      effect={effect}
      splitType={split}
      mask={effect === 'rise'}
      delay={split === 'chars' ? 25 : 70}
      duration={0.8}
      threshold={0.3}
      textAlign="left"
      className={`font-heading text-4xl font-semibold sm:text-5xl ${className}`}
    />
  )
}
