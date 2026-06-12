import { motion } from 'framer-motion'

export default function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-2">
          {['#FF4D6D', '#FFC845', '#5B5FEF'].map((c, i) => (
            <motion.span
              key={c}
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: c }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.12 }}
            />
          ))}
        </div>
        <p className="font-display text-sm font-bold text-ink-400">Loading…</p>
      </div>
    </div>
  )
}
