import { Instagram } from 'lucide-react'
import { motion } from 'framer-motion'
import ClothingIllustration from '../illustrations/ClothingIllustration'
import SectionHeading from '../SectionHeading'

const tiles = [
  { type: 'tshirt', color: '#FF4D6D' },
  { type: 'dress', color: '#5B5FEF' },
  { type: 'sneakers', color: '#FFC845' },
  { type: 'hoodie', color: '#1FCBA3' },
  { type: 'cap', color: '#FF4D6D' },
  { type: 'jacket', color: '#5B5FEF' },
]

export default function InstagramGallery() {
  return (
    <section className="section-pad bg-white">
      <div className="container-px mx-auto">
        <SectionHeading
          eyebrow="@fwtrend.pk"
          title="Tag Us For a Feature"
          subtitle="Share your kid's FW Trend fit for a chance to be featured on our page."
        />
        <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {tiles.map((tile, i) => (
            <motion.a
              key={i}
              href="#"
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="group relative aspect-square overflow-hidden rounded-2xl"
              style={{ backgroundColor: `${tile.color}1A` }}
            >
              <ClothingIllustration
                type={tile.type}
                color={tile.color}
                className="h-full w-full p-5 transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-ink-900/0 transition-colors duration-300 group-hover:bg-ink-900/40">
                <Instagram className="h-6 w-6 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
