import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, ChevronDown, MessageCircle, CheckCircle2 } from 'lucide-react'
import RevealOnScroll from '../components/RevealOnScroll'
import SectionHeading from '../components/SectionHeading'
import ClothingIllustration from '../components/illustrations/ClothingIllustration'
import { Star, Squiggle } from '../components/illustrations/Decorative'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Our Store',
    lines: ['12-B Mall Road, Gulberg III', 'Lahore, Punjab, Pakistan'],
    color: '#FF4D6D',
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['0300 1234567', 'Mon - Sat, 10AM - 8PM'],
    color: '#5B5FEF',
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['hello@fwtrends.pk', 'support@fwtrends.pk'],
    color: '#1FCBA3',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Mon - Sat: 10AM - 8PM', 'Sunday: 12PM - 6PM'],
    color: '#FFB627',
  },
]

const faqs = [
  {
    q: 'Do you offer Cash on Delivery?',
    a: 'Yes! Cash on Delivery (COD) is available nationwide on every order, with no extra charge. You only pay when your package arrives at your door.',
  },
  {
    q: 'What is your return & exchange policy?',
    a: 'We offer easy 7-day returns and exchanges on unworn items with tags attached. Just message us on WhatsApp or use the contact form and our team will arrange a pickup.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Most orders are delivered within 5-7 business days, depending on your city. Major cities like Lahore, Karachi and Islamabad are usually quicker.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'Right now we deliver across Pakistan only. We are working on international shipping — follow us on Instagram for updates!',
  },
  {
    q: 'How do I find the right size?',
    a: 'Each product page includes a size guide with age and measurement ranges. If you are between sizes for a growing kid, we recommend sizing up for extra room.',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    setErrors((er) => ({ ...er, [field]: undefined }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Required'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Enter a valid email'
    if (!form.message.trim()) newErrors.message = 'Required'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSent(true)
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setSent(false), 4000)
    }, 900)
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-100 opacity-70 blur-3xl" />
          <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-coral-100 opacity-60 blur-3xl" />
        </div>
        <div className="container-px relative mx-auto grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <RevealOnScroll>
            <span className="chip bg-white text-coral-500 shadow-sm">Get In Touch</span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-ink-900 sm:text-5xl lg:text-6xl">
              We&apos;d love to <span className="text-gradient">hear from you.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base text-ink-400 sm:text-lg">
              Got a question about an order, sizing, or just want to say hi? Our team is friendly, fast and always
              happy to help. Reach out via WhatsApp, phone, or the form below.
            </p>
            <a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-8 inline-flex"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </RevealOnScroll>
          <RevealOnScroll delay={0.15} className="relative mx-auto h-72 w-72 sm:h-96 sm:w-96">
            <div className="absolute inset-6 rounded-[3rem] bg-gradient-to-br from-coral-100 via-sunny-100 to-indigo-100" />
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-12 flex items-center justify-center"
            >
              <ClothingIllustration type="bag" color="#5B5FEF" className="h-full w-full drop-shadow-xl" />
            </motion.div>
            <Star className="absolute -top-2 right-6 h-8 w-8 animate-spinSlow" />
            <Star className="absolute bottom-8 left-0 h-6 w-6 animate-wiggle" color="#FF4D6D" />
            <Squiggle className="absolute -bottom-4 right-4 h-8 w-24" color="#1FCBA3" />
          </RevealOnScroll>
        </div>
      </section>

      {/* Contact info cards */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-px mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactInfo.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-3xl bg-cream p-6"
            >
              <span
                className="flex h-12 w-12 items-center justify-center rounded-2xl"
                style={{ backgroundColor: `${item.color}1A`, color: item.color }}
              >
                <item.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-lg font-extrabold text-ink-900">{item.title}</h3>
              {item.lines.map((line) => (
                <p key={line} className="mt-1 text-sm leading-relaxed text-ink-400">
                  {line}
                </p>
              ))}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Form + Map */}
      <section className="section-pad">
        <div className="container-px mx-auto grid gap-8 lg:grid-cols-2">
          <RevealOnScroll className="rounded-3xl bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-ink-900">Send Us a Message</h2>
            <p className="mt-1 text-sm text-ink-400">We usually reply within a few hours.</p>
            <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Your Name" error={errors.name} className="sm:col-span-2">
                <input
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="e.g. Ayesha Rana"
                  className={inputClass(errors.name)}
                />
              </Field>
              <Field label="Email Address" error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="you@example.com"
                  className={inputClass(errors.email)}
                />
              </Field>
              <Field label="Subject (optional)">
                <input
                  value={form.subject}
                  onChange={handleChange('subject')}
                  placeholder="Order, sizing, etc."
                  className={inputClass()}
                />
              </Field>
              <Field label="Message" error={errors.message} className="sm:col-span-2">
                <textarea
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="How can we help?"
                  rows={5}
                  className={inputClass(errors.message)}
                />
              </Field>
              <div className="sm:col-span-2">
                <motion.button whileTap={{ scale: 0.98 }} type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-70">
                  {submitting ? 'Sending...' : 'Send Message'} <Send className="h-4 w-4" />
                </motion.button>
                <AnimatePresence>
                  {sent && (
                    <motion.p
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-mint-50 px-3 py-2.5 text-sm font-bold text-mint-700"
                    >
                      <CheckCircle2 className="h-4 w-4" /> Thanks! Your message has been sent.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1} className="flex flex-col gap-6">
            <div className="relative flex-1 overflow-hidden rounded-3xl bg-ink-900 p-8">
              <div className="absolute inset-0 bg-grid-pattern bg-[length:28px_28px] opacity-20" />
              <div className="relative flex h-full min-h-[220px] flex-col items-center justify-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-coral-500 text-white">
                  <MapPin className="h-7 w-7" />
                </span>
                <h3 className="mt-4 font-display text-xl font-extrabold text-white">FW Trend Flagship Store</h3>
                <p className="mt-2 max-w-xs text-sm text-ink-200">
                  12-B Mall Road, Gulberg III, Lahore, Punjab, Pakistan
                </p>
                <Star className="absolute -top-2 right-8 h-7 w-7 animate-spinSlow" />
                <Star className="absolute bottom-4 left-8 h-5 w-5 animate-wiggle" color="#5B5FEF" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-300">Customer Care</p>
                <p className="mt-1 font-display text-lg font-extrabold text-ink-900">0300 1234567</p>
              </div>
              <div className="rounded-3xl bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-300">Order Support</p>
                <p className="mt-1 font-display text-lg font-extrabold text-ink-900">hello@fwtrends.pk</p>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-white">
        <div className="container-px mx-auto">
          <SectionHeading
            eyebrow="Need to Know"
            title="Frequently Asked Questions"
            subtitle="Quick answers to the things parents ask us most."
          />
          <div className="mx-auto mt-12 max-w-2xl space-y-3">
            {faqs.map((item, i) => {
              const open = openFaq === i
              return (
                <div key={item.q} className="overflow-hidden rounded-2xl bg-cream">
                  <button
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display font-bold text-ink-900">{item.q}</span>
                    <ChevronDown className={`h-5 w-5 shrink-0 text-coral-500 transition-transform ${open ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm leading-relaxed text-ink-400">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

function Field({ label, error, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-bold text-ink-900">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-semibold text-coral-500">{error}</span>}
    </label>
  )
}

function inputClass(error) {
  return `w-full rounded-xl border-2 bg-cream px-4 py-2.5 text-sm text-ink-900 outline-none transition placeholder:text-ink-300 focus:border-coral-500 ${
    error ? 'border-coral-300' : 'border-transparent'
  }`
}
