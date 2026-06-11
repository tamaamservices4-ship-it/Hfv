import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import SectionHeading from '../SectionHeading'
import Rating from '../Rating'
import { testimonials } from '../../data/testimonials'

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5500)
    return () => clearInterval(id)
  }, [])

  const t = testimonials[index]

  return (
    <section className="section-pad relative overflow-hidden bg-indigo-500 text-white">
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
      <div className="container-px relative mx-auto">
        <SectionHeading
          light
          eyebrow="Loved By Parents"
          title="What Families Are Saying"
          subtitle="Real reviews from real trendsetters (and their grown-ups)."
        />
        <div className="mx-auto mt-12 max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl bg-white/10 p-8 text-center backdrop-blur sm:p-10"
            >
              <Quote className="mx-auto h-8 w-8 text-sunny-400" />
              <p className="mt-4 text-lg leading-relaxed">{t.text}</p>
              <Rating value={t.rating} size="md" className="mt-4 justify-center" />
              <p className="mt-3 font-display font-bold">
                {t.name} <span className="font-normal text-white/60">· {t.location}</span>
              </p>
              <p className="text-sm text-white/50">Purchased: {t.product}</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              onClick={() => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-sunny-400' : 'w-2 bg-white/30'}`}
                />
              ))}
            </div>
            <button
              onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
