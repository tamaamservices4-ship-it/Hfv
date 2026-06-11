import RevealOnScroll from './RevealOnScroll'

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) {
  const alignClass = align === 'left' ? 'items-start text-left' : 'items-center text-center'

  return (
    <RevealOnScroll className={`flex flex-col gap-4 ${alignClass}`}>
      {eyebrow && (
        <span
          className={`chip ${
            light ? 'bg-white/10 text-sunny-300' : 'bg-coral-100 text-coral-600'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`max-w-2xl font-display text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl ${
          light ? 'text-white' : 'text-ink-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`max-w-xl text-base leading-relaxed sm:text-lg ${light ? 'text-ink-100/80' : 'text-ink-400'}`}>
          {subtitle}
        </p>
      )}
    </RevealOnScroll>
  )
}
