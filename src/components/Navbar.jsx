import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, Heart, ShoppingBag, Menu, ChevronDown, X } from 'lucide-react'
import Logo from './Logo'
import MobileMenu from './MobileMenu'
import ClothingIllustration from './illustrations/ClothingIllustration'
import { mainNav } from '../data/navigation'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeMega, setActiveMega] = useState(null)
  const { count, setIsCartOpen } = useCart()
  const { ids } = useWishlist()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchTerm.trim())}`)
      setSearchOpen(false)
      setSearchTerm('')
    }
  }

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'glass shadow-[0_8px_30px_-12px_rgba(26,27,46,0.18)]'
          : 'border-b border-transparent bg-cream/70 backdrop-blur-sm'
      }`}
    >
      <div className="container-px mx-auto flex h-20 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.mega && setActiveMega(item.label)}
              onMouseLeave={() => item.mega && setActiveMega(null)}
            >
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-1 rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
                    item.highlight
                      ? 'text-coral-500 hover:bg-coral-50'
                      : isActive
                      ? 'bg-white text-coral-500 shadow-sm'
                      : 'text-ink-700 hover:bg-white hover:text-coral-500'
                  }`
                }
              >
                {item.label}
                {item.mega && <ChevronDown className="h-3.5 w-3.5" />}
              </NavLink>

              <AnimatePresence>
                {item.mega && activeMega === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="absolute left-1/2 top-full z-50 w-[480px] -translate-x-1/2 pt-3"
                  >
                    <div className="grid grid-cols-2 gap-6 rounded-3xl card-premium p-6">
                      <div className="grid grid-cols-2 content-start gap-1">
                        {item.mega.links.map((link) => (
                          <Link
                            key={link.label}
                            to={link.path}
                            className="rounded-xl px-3 py-2 text-sm font-semibold text-ink-600 transition hover:bg-cream hover:text-coral-500"
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                      <div
                        className="flex flex-col items-center justify-center rounded-2xl p-5 text-center"
                        style={{ backgroundColor: `${item.mega.color}1A` }}
                      >
                        <ClothingIllustration type={item.mega.type} color={item.mega.color} className="h-24 w-24" />
                        <p className="mt-3 text-sm font-medium text-ink-500">{item.mega.blurb}</p>
                        <Link to={item.path} className="mt-3 text-sm font-bold text-coral-500 hover:underline">
                          Explore Collection →
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
                isActive ? 'bg-white text-coral-500 shadow-sm' : 'text-ink-700 hover:bg-white hover:text-coral-500'
              }`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
                isActive ? 'bg-white text-coral-500 shadow-sm' : 'text-ink-700 hover:bg-white hover:text-coral-500'
              }`
            }
          >
            Contact
          </NavLink>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <div className="relative">
            <button
              onClick={() => setSearchOpen((s) => !s)}
              aria-label="Search"
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink-700 transition hover:bg-white hover:text-coral-500"
            >
              {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
            </button>
            <AnimatePresence>
              {searchOpen && (
                <motion.form
                  onSubmit={handleSearchSubmit}
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 260, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="absolute right-0 top-full mt-2 overflow-hidden rounded-2xl bg-white shadow-soft"
                >
                  <input
                    autoFocus
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search for tees, dresses..."
                    className="w-[260px] bg-transparent px-4 py-3 text-sm outline-none placeholder:text-ink-300"
                  />
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative hidden h-10 w-10 items-center justify-center rounded-full text-ink-700 transition hover:bg-white hover:text-coral-500 sm:flex"
          >
            <Heart className="h-5 w-5" />
            {ids.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-coral-500 text-[10px] font-bold text-white">
                {ids.length}
              </span>
            )}
          </Link>

          <button
            onClick={() => setIsCartOpen(true)}
            aria-label="Cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink-700 transition hover:bg-white hover:text-coral-500"
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-coral-500 text-[10px] font-bold text-white"
              >
                {count}
              </motion.span>
            )}
          </button>

          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink-700 transition hover:bg-white lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>{mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}</AnimatePresence>
    </header>
  )
}
