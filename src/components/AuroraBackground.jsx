/**
 * Soft animated aurora blobs for section backgrounds.
 * Purely decorative & GPU-friendly (transform/opacity only).
 */
export default function AuroraBackground({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-coral-300/40 blur-3xl animate-aurora" />
      <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-indigo-300/40 blur-3xl animate-aurora-slow" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-sunny-300/40 blur-3xl animate-aurora" style={{ animationDelay: '-6s' }} />
      <div className="absolute -right-16 bottom-10 h-72 w-72 rounded-full bg-mint-300/30 blur-3xl animate-aurora-slow" style={{ animationDelay: '-10s' }} />
    </div>
  )
}
