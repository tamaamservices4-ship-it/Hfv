import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Truck,
  RotateCcw,
  Wallet,
  ShieldCheck,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Check,
} from 'lucide-react'
import Logo from './Logo'
import { footerNav } from '../data/navigation'

const trustItems = [
  { icon: Truck, title: 'Fast Delivery', desc: '5-7 days, nationwide' },
  { icon: Wallet, title: 'Cash on Delivery', desc: 'Pay when it arrives' },
  { icon: RotateCcw, title: '7-Day Returns', desc: 'Easy & hassle-free' },
  { icon: ShieldCheck, title: 'Quality Checked', desc: 'Loved by 10,000+ parents' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 3500)
  }

  return (
    <footer className="bg-ink-900 text-cream">
      {/* Trust strip */}
      <div className="border-b border-white/10">
        <div className="container-px mx-auto grid grid-cols-2 gap-6 py-10 sm:grid-cols-4">
          {trustItems.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-sunny-400">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-white sm:text-base">{title}</p>
                <p className="text-xs text-ink-200/70">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="container-px mx-auto flex flex-col items-center gap-6 py-12 text-center lg:flex-row lg:justify-between lg:text-left">
          <div>
            <h3 className="font-display text-2xl font-extrabold sm:text-3xl">Join the Trend Squad</h3>
            <p className="mt-2 max-w-md text-sm text-ink-200/70">
              Get first dibs on new drops, sale alerts, and style tips — straight to your inbox.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="flex w-full max-w-md items-center gap-2 rounded-full bg-white/5 p-1.5 pl-5">
            <Mail className="h-4 w-4 shrink-0 text-ink-300" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-transparent py-2 text-sm text-white placeholder:text-ink-300 focus:outline-none"
            />
            <motion.button
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="flex shrink-0 items-center gap-1.5 rounded-full bg-coral-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-coral-600"
            >
              {submitted ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
              {submitted ? 'Subscribed' : 'Subscribe'}
            </motion.button>
          </form>
        </div>
      </div>

      {/* Main grid */}
      <div className="container-px mx-auto grid grid-cols-2 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="col-span-2 lg:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-200/70">
            FW Trend brings bold, comfy, trend-led western wear to kids across Pakistan — because confidence should
            start young.
          </p>
          <div className="mt-5 flex items-center gap-3">
            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white transition hover:bg-coral-500"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterColumn title="Shop" links={footerNav.shop} />
        <FooterColumn title="Help" links={footerNav.help} />
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-sunny-400">Get in Touch</h4>
          <ul className="mt-4 space-y-3 text-sm text-ink-200/70">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-coral-400" />
              <span>Shop 14, Liberty Market, Gulberg, Lahore, Pakistan</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-coral-400" />
              <a href="tel:+923001234567" className="hover:text-white">0300 1234567</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-coral-400" />
              <a href="mailto:hello@fwtrends.pk" className="hover:text-white">hello@fwtrends.pk</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-px mx-auto flex flex-col items-center justify-between gap-3 py-6 text-xs text-ink-200/60 sm:flex-row">
          <p>© {new Date().getFullYear()} FW Trend. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/contact" className="hover:text-white">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-white">Terms of Service</Link>
            <span className="rounded-full bg-white/5 px-3 py-1 font-semibold text-mint-400">COD Available</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h4 className="font-display text-sm font-bold uppercase tracking-wider text-sunny-400">{title}</h4>
      <ul className="mt-4 space-y-2.5 text-sm text-ink-200/70">
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.path} className="transition hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
