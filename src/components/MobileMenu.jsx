import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { X, ChevronDown, Heart, Phone } from 'lucide-react'
import { mainNav } from '../data/navigation'
import Logo from './Logo'

export default function MobileMenu({ onClose }) {
  const [openItem, setOpenItem] = useState(null)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-ink-900/40 backdrop-blur-sm lg:hidden"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 280 }}
        className="absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-cream p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-8 flex flex-1 flex-col overflow-y-auto">
          {mainNav.map((item) => (
            <div key={item.label} className="border-b border-ink-900/5">
              <div className="flex items-center justify-between">
                <NavLink
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex-1 py-3.5 font-display text-lg font-bold ${
                      item.highlight ? 'text-coral-500' : isActive ? 'text-coral-500' : 'text-ink-800'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
                {item.mega && (
                  <button
                    onClick={() => setOpenItem(openItem === item.label ? null : item.label)}
                    className="p-3.5"
                    aria-label={`Toggle ${item.label} submenu`}
                  >
                    <ChevronDown className={`h-4 w-4 transition-transform ${openItem === item.label ? 'rotate-180' : ''}`} />
                  </button>
                )}
              </div>
              {item.mega && openItem === item.label && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="grid grid-cols-2 gap-1 overflow-hidden pb-3"
                >
                  {item.mega.links.map((link) => (
                    <Link
                      key={link.label}
                      to={link.path}
                      onClick={onClose}
                      className="rounded-lg px-3 py-2 text-sm font-medium text-ink-500 transition hover:bg-white hover:text-coral-500"
                    >
                      {link.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </div>
          ))}
          <Link to="/about" onClick={onClose} className="border-b border-ink-900/5 py-3.5 font-display text-lg font-bold text-ink-800">
            About Us
          </Link>
          <Link to="/contact" onClick={onClose} className="border-b border-ink-900/5 py-3.5 font-display text-lg font-bold text-ink-800">
            Contact
          </Link>
          <Link to="/wishlist" onClick={onClose} className="flex items-center gap-2 py-3.5 font-display text-lg font-bold text-ink-800">
            <Heart className="h-5 w-5" /> Wishlist
          </Link>
        </nav>

        <a
          href="tel:+923001234567"
          className="mt-4 flex items-center justify-center gap-2 rounded-full bg-ink-900 py-3.5 font-display font-bold text-white transition hover:bg-coral-500"
        >
          <Phone className="h-4 w-4" /> Call to Order: 0300 1234567
        </a>
      </motion.div>
    </motion.div>
  )
}
