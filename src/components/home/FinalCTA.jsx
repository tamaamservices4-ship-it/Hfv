import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import RevealOnScroll from '../RevealOnScroll'
import { Star } from '../illustrations/Decorative'

export default function FinalCTA() {
  return (
    <section className="section-pad">
      <div className="container-px mx-auto">
        <RevealOnScroll className="relative overflow-hidden rounded-[2.5rem] bg-ink-900 px-6 py-16 text-center sm:px-12">
          <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[length:32px_32px] opacity-[0.04]" />
          <Star className="absolute left-10 top-10 h-10 w-10 animate-spinSlow" />
          <Star className="absolute bottom-12 right-12 h-6 w-6 animate-wiggle" color="#FF4D6D" />
          <span className="chip bg-white/10 text-sunny-300">Join the Squad</span>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Ready to Upgrade Their Wardrobe?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-white/70">
            Thousands of parents across Pakistan trust FW Trend for fits that are bold, comfy, and built to last.
          </p>
          <Link to="/shop" className="btn-primary mt-8 inline-flex">
            Start Shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  )
}
