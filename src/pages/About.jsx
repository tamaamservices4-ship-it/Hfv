import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Heart, ShieldCheck, Truck, Sparkles } from 'lucide-react'
import RevealOnScroll from '../components/RevealOnScroll'
import SectionHeading from '../components/SectionHeading'
import AnimatedCounter from '../components/AnimatedCounter'
import ClothingIllustration from '../components/illustrations/ClothingIllustration'
import { Star } from '../components/illustrations/Decorative'

const values = [
  {
    icon: Heart,
    title: 'Comfort First',
    desc: 'Every fabric is chosen for softness and stretch — built for kids who never sit still.',
    color: '#FF4D6D',
  },
  {
    icon: Sparkles,
    title: 'Always On-Trend',
    desc: 'Fresh drops every week, inspired by what\'s trending across Pakistan and beyond.',
    color: '#5B5FEF',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Checked',
    desc: 'Every order is hand-checked before it leaves our warehouse — no exceptions.',
    color: '#1FCBA3',
  },
  {
    icon: Truck,
    title: 'Reliable Delivery',
    desc: 'Cash on delivery, nationwide, with tracking sent straight to your phone.',
    color: '#FFB627',
  },
]

const timeline = [
  { year: '2021', title: 'FW Trend is Born', desc: 'Started in Lahore with a small capsule of boys\' graphic tees and a big dream.' },
  { year: '2022', title: 'Girls\' Collection Launches', desc: 'Expanded into dresses, skirts and hoodies — doubling our happy customers.' },
  { year: '2023', title: '10,000+ Orders Delivered', desc: 'Reached families in 50+ cities across Pakistan with COD nationwide.' },
  { year: '2024', title: 'Footwear & Accessories', desc: 'Launched sneakers, caps and bags to complete every outfit.' },
  { year: 'Today', title: 'Pakistan\'s Go-To Kidswear Brand', desc: 'New drops weekly, loved by parents and kids who love to stand out.' },
]

const team = [
  { name: 'Sana Tariq', role: 'Founder & Creative Director', color: '#FF4D6D' },
  { name: 'Bilal Ahmed', role: 'Head of Design', color: '#5B5FEF' },
  { name: 'Hina Malik', role: 'Customer Happiness Lead', color: '#FFC845' },
  { name: 'Usman Sheikh', role: 'Operations Manager', color: '#1FCBA3' },
]

const stats = [
  { value: 10000, suffix: '+', label: 'Orders Delivered' },
  { value: 50, suffix: '+', label: 'Cities Reached' },
  { value: 250, suffix: '+', label: 'Styles Designed' },
  { value: 4.8, suffix: '/5', label: 'Customer Rating', decimals: 1 },
]

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-coral-100 opacity-70 blur-3xl" />
          <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-indigo-100 opacity-60 blur-3xl" />
        </div>
        <div className="container-px relative mx-auto grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <RevealOnScroll>
            <span className="chip bg-white text-coral-500 shadow-sm">Our Story</span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-ink-900 sm:text-5xl lg:text-6xl">
              Built for kids who love to <span className="text-gradient">stand out.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base text-ink-400 sm:text-lg">
              FW Trend started with a simple idea: kids&apos; clothes should be just as bold, comfy and trend-led as
              what the grown-ups wear. From our first drop of graphic tees to a full wardrobe of western wear, we&apos;re
              on a mission to help every kid in Pakistan dress with confidence.
            </p>
            <Link to="/shop" className="btn-primary mt-8 inline-flex">
              Explore Our Collection <ArrowRight className="h-4 w-4" />
            </Link>
          </RevealOnScroll>
          <RevealOnScroll delay={0.15} className="relative mx-auto h-72 w-72 sm:h-96 sm:w-96">
            <div className="absolute inset-6 rounded-[3rem] bg-gradient-to-br from-indigo-200 via-coral-100 to-sunny-100" />
            <motion.div
              animate={{ rotate: [0, 6, 0, -6, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-12 flex items-center justify-center"
            >
              <ClothingIllustration type="dress" color="#FF4D6D" className="h-full w-full drop-shadow-xl" />
            </motion.div>
            <Star className="absolute -top-2 right-6 h-8 w-8 animate-spinSlow" />
            <Star className="absolute bottom-6 left-0 h-6 w-6 animate-wiggle" color="#5B5FEF" />
          </RevealOnScroll>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12">
        <div className="container-px mx-auto grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((s) => (
            <RevealOnScroll key={s.label} className="text-center">
              <p className="font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">
                <AnimatedCounter value={s.value} suffix={s.suffix} decimals={s.decimals || 0} />
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wide text-ink-400">{s.label}</p>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section-pad">
        <div className="container-px mx-auto">
          <SectionHeading
            eyebrow="What Drives Us"
            title="More Than Just Clothes"
            subtitle="Everything we make is designed around four simple promises."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-3xl bg-white p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: `${v.color}1A`, color: v.color }}>
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-ink-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-400">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-pad bg-white">
        <div className="container-px mx-auto">
          <SectionHeading eyebrow="Our Journey" title="From Small Drop to Big Dream" />
          <div className="relative mx-auto mt-14 max-w-2xl">
            <div className="absolute left-4 top-0 h-full w-0.5 bg-ink-100 sm:left-1/2" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5 }}
                  className={`relative flex flex-col gap-2 pl-12 sm:w-1/2 sm:pl-0 sm:pr-10 ${
                    i % 2 === 0 ? 'sm:ml-0 sm:items-end sm:text-right' : 'sm:ml-auto sm:pl-10 sm:pr-0 sm:items-start sm:text-left'
                  }`}
                >
                  <span className="absolute left-2.5 top-1.5 h-3.5 w-3.5 rounded-full border-4 border-cream bg-coral-500 sm:left-1/2 sm:-translate-x-1/2" />
                  <span className="chip bg-coral-100 text-coral-600">{item.year}</span>
                  <h3 className="font-display text-xl font-extrabold text-ink-900">{item.title}</h3>
                  <p className="text-sm text-ink-400">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-pad">
        <div className="container-px mx-auto">
          <SectionHeading eyebrow="The Squad" title="The People Behind FW Trend" subtitle="A small team obsessed with making kids (and parents) smile." />
          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-center"
              >
                <div
                  className="mx-auto flex h-24 w-24 items-center justify-center rounded-full font-display text-2xl font-extrabold text-white shadow-soft sm:h-28 sm:w-28"
                  style={{ background: `linear-gradient(135deg, ${member.color}, #1A1B2E)` }}
                >
                  {member.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <h3 className="mt-4 font-display font-bold text-ink-900">{member.name}</h3>
                <p className="text-xs font-semibold text-ink-400">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
