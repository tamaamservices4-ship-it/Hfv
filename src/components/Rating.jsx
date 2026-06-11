import { Star } from 'lucide-react'

export default function Rating({ value = 0, count, size = 'sm', className = '' }) {
  const sizeClass = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`${sizeClass} ${
              i < Math.round(value) ? 'fill-sunny-400 text-sunny-400' : 'fill-ink-100 text-ink-100'
            }`}
          />
        ))}
      </div>
      {count !== undefined && <span className="text-xs font-medium text-ink-400">({count})</span>}
    </div>
  )
}
