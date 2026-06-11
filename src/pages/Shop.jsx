import { useEffect, useMemo, useState } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { SlidersHorizontal, X, ChevronDown, PackageSearch } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import RevealOnScroll from '../components/RevealOnScroll'
import ClothingIllustration from '../components/illustrations/ClothingIllustration'
import { products, getProductsByCategory } from '../data/products'
import { categories, getCategoryById } from '../data/categories'

const sortOptions = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'rating', label: 'Top Rated' },
]

const priceRanges = [
  { id: 'all', label: 'All Prices', test: () => true },
  { id: 'under-1500', label: 'Under Rs 1,500', test: (p) => p.price < 1500 },
  { id: '1500-2500', label: 'Rs 1,500 - 2,500', test: (p) => p.price >= 1500 && p.price <= 2500 },
  { id: '2500-3500', label: 'Rs 2,500 - 3,500', test: (p) => p.price > 2500 && p.price <= 3500 },
  { id: 'above-3500', label: 'Above Rs 3,500', test: (p) => p.price > 3500 },
]

const typeLabels = {
  tshirt: 'T-Shirts & Tops',
  hoodie: 'Hoodies & Sweats',
  jacket: 'Jackets',
  jeans: 'Jeans & Joggers',
  dress: 'Dresses',
  skirt: 'Skirts',
  sneakers: 'Sneakers',
  cap: 'Caps & Hats',
  bag: 'Bags',
  shorts: 'Shorts',
}

export default function Shop() {
  const { category } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeType = searchParams.get('type') || ''
  const searchTerm = searchParams.get('search') || ''

  const [sort, setSort] = useState('featured')
  const [priceRange, setPriceRange] = useState('all')
  const [sortOpen, setSortOpen] = useState(false)
  const [filtersOpen, setFiltersOpen] = useState(false)

  useEffect(() => {
    setPriceRange('all')
    setSort('featured')
  }, [category, activeType, searchTerm])

  const categoryId = category || 'all'
  const activeCategory = getCategoryById(categoryId)

  const baseList = useMemo(() => getProductsByCategory(categoryId), [categoryId])

  const availableTypes = useMemo(() => {
    const types = new Set(baseList.map((p) => p.type))
    return Array.from(types)
  }, [baseList])

  const filtered = useMemo(() => {
    let list = baseList
    if (activeType) list = list.filter((p) => p.type === activeType)
    if (searchTerm) {
      const q = searchTerm.toLowerCase()
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)) || p.category.includes(q),
      )
    }
    const range = priceRanges.find((r) => r.id === priceRange)
    if (range) list = list.filter(range.test)

    const sorted = [...list]
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew))
        break
      default:
        break
    }
    return sorted
  }, [baseList, activeType, searchTerm, priceRange, sort])

  const heading = searchTerm
    ? `Search results for "${searchTerm}"`
    : activeCategory
    ? activeCategory.name
    : 'All Products'

  const subheading = searchTerm
    ? `${filtered.length} item${filtered.length === 1 ? '' : 's'} found`
    : activeCategory
    ? activeCategory.tagline
    : 'Every fit, fresh fabric, and bold print — all in one place.'

  const setType = (type) => {
    const next = new URLSearchParams(searchParams)
    if (type) next.set('type', type)
    else next.delete('type')
    setSearchParams(next)
  }

  const clearFilters = () => {
    setPriceRange('all')
    setSort('featured')
    const next = new URLSearchParams(searchParams)
    next.delete('type')
    next.delete('search')
    setSearchParams(next)
  }

  return (
    <div className="container-px mx-auto py-10 sm:py-14">
      {/* Header */}
      <RevealOnScroll className="mb-8 flex flex-col items-start gap-3 sm:mb-10">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-300">
          <Link to="/" className="hover:text-coral-500">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-coral-500">Shop</Link>
          {activeCategory && (
            <>
              <span>/</span>
              <span className="text-ink-600">{activeCategory.name}</span>
            </>
          )}
        </div>
        <h1 className="font-display text-3xl font-extrabold text-ink-900 sm:text-4xl lg:text-5xl">{heading}</h1>
        <p className="text-ink-400">{subheading}</p>
      </RevealOnScroll>

      {/* Category pills */}
      <div className="mb-8 flex flex-wrap gap-2">
        <Link
          to="/shop"
          className={`rounded-full px-4 py-2 text-sm font-bold transition ${
            categoryId === 'all' ? 'bg-ink-900 text-white' : 'bg-white text-ink-500 hover:text-coral-500'
          }`}
        >
          All
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/shop/${cat.id}`}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              categoryId === cat.id ? 'bg-ink-900 text-white' : 'bg-white text-ink-500 hover:text-coral-500'
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside className="hidden lg:block">
          <FilterPanel
            availableTypes={availableTypes}
            activeType={activeType}
            setType={setType}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            onClear={clearFilters}
          />
        </aside>

        {/* Products */}
        <div>
          <div className="mb-6 flex items-center justify-between gap-3">
            <button
              onClick={() => setFiltersOpen(true)}
              className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-ink-700 shadow-sm lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" /> Filters
            </button>
            <p className="hidden text-sm font-medium text-ink-400 sm:block">
              {filtered.length} item{filtered.length === 1 ? '' : 's'}
            </p>
            <div className="relative ml-auto">
              <button
                onClick={() => setSortOpen((s) => !s)}
                className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-ink-700 shadow-sm"
              >
                Sort: {sortOptions.find((s) => s.id === sort)?.label}
                <ChevronDown className={`h-4 w-4 transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {sortOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 top-full z-20 mt-2 w-52 overflow-hidden rounded-2xl bg-white p-1.5 shadow-soft"
                  >
                    {sortOptions.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => {
                          setSort(opt.id)
                          setSortOpen(false)
                        }}
                        className={`block w-full rounded-xl px-3 py-2 text-left text-sm font-semibold transition ${
                          sort === opt.id ? 'bg-coral-50 text-coral-500' : 'text-ink-600 hover:bg-cream'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-3xl bg-white py-20 text-center">
              <PackageSearch className="h-14 w-14 text-ink-200" />
              <p className="font-display text-xl font-bold text-ink-900">No products found</p>
              <p className="max-w-sm text-sm text-ink-400">
                Try adjusting your filters or browse our full collection for something they&apos;ll love.
              </p>
              <button onClick={clearFilters} className="btn-primary">
                Clear Filters
              </button>
            </div>
          ) : (
            <motion.div
              key={`${categoryId}-${activeType}-${priceRange}-${sort}-${searchTerm}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 xl:grid-cols-4"
            >
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[70] bg-ink-900/40 backdrop-blur-sm lg:hidden"
              onClick={() => setFiltersOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed left-0 top-0 z-[80] h-full w-[85%] max-w-xs overflow-y-auto bg-cream p-6 lg:hidden"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-xl font-extrabold">Filters</h2>
                <button onClick={() => setFiltersOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <FilterPanel
                availableTypes={availableTypes}
                activeType={activeType}
                setType={setType}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                onClear={clearFilters}
              />
              <button onClick={() => setFiltersOpen(false)} className="btn-primary mt-6 w-full">
                Show {filtered.length} Results
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

function FilterPanel({ availableTypes, activeType, setType, priceRange, setPriceRange, onClear }) {
  return (
    <div className="space-y-8">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink-900">Type</h3>
          {activeType && (
            <button onClick={() => setType('')} className="text-xs font-bold text-coral-500">
              Clear
            </button>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          {availableTypes.map((type) => (
            <button
              key={type}
              onClick={() => setType(activeType === type ? '' : type)}
              className={`flex items-center gap-3 rounded-xl px-2.5 py-2 text-left text-sm font-semibold transition ${
                activeType === type ? 'bg-coral-50 text-coral-500' : 'text-ink-600 hover:bg-white'
              }`}
            >
              <ClothingIllustration type={type} color={activeType === type ? '#FF4D6D' : '#9A9DB5'} className="h-7 w-7" />
              {typeLabels[type] || type}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-ink-900">Price</h3>
        <div className="flex flex-col gap-1.5">
          {priceRanges.map((range) => (
            <button
              key={range.id}
              onClick={() => setPriceRange(range.id)}
              className={`rounded-xl px-3 py-2 text-left text-sm font-semibold transition ${
                priceRange === range.id ? 'bg-coral-50 text-coral-500' : 'text-ink-600 hover:bg-white'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      <button onClick={onClear} className="btn-secondary w-full">
        Reset All Filters
      </button>
    </div>
  )
}
