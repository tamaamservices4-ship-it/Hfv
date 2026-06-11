import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import ClothingIllustration from '../illustrations/ClothingIllustration'
import SectionHeading from '../SectionHeading'
import { categories } from '../../data/categories'

export default function CategoryShowcase() {
  return (
    <section className="section-pad">
      <div className="container-px mx-auto">
        <SectionHeading
          eyebrow="Shop by Category"
          title="Find Their Next Favourite Fit"
          subtitle="From street-style hoodies to twirl-ready dresses — explore collections made for every kind of kid."
        />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              <Link
                to={`/shop/${cat.id}`}
                className="group relative flex flex-col items-center gap-3 rounded-3xl p-5 text-center transition-transform duration-300 hover:-translate-y-1.5"
                style={{ backgroundColor: `${cat.color}14` }}
              >
                <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white text-ink-900 opacity-0 transition group-hover:opacity-100">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
                <ClothingIllustration
                  type={cat.type}
                  color={cat.color}
                  className="h-20 w-20 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 sm:h-24 sm:w-24"
                />
                <div>
                  <h3 className="font-display text-sm font-bold text-ink-900 sm:text-base">{cat.name}</h3>
                  <p className="mt-0.5 hidden text-xs text-ink-400 sm:block">{cat.tagline}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
