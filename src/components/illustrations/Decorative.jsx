export function Star({ className = '', color = '#FFC845' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
      <path
        d="M20 0 C20 10 22 16 32 18 L40 20 L32 22 C22 24 20 30 20 40 C20 30 18 24 8 22 L0 20 L8 18 C18 16 20 10 20 0 Z"
        fill={color}
      />
    </svg>
  )
}

export function Squiggle({ className = '', color = '#5B5FEF' }) {
  return (
    <svg viewBox="0 0 200 40" className={className} fill="none" aria-hidden="true">
      <path
        d="M2 30 C 30 5, 55 5, 80 25 C 105 45, 130 45, 155 22 C 168 10, 180 8, 198 18"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

export function Dots({ className = '', color = '#FF4D6D' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 5 }).map((__, col) => (
          <circle key={`${row}-${col}`} cx={10 + col * 20} cy={10 + row * 20} r="3" fill={color} opacity={0.5} />
        )),
      )}
    </svg>
  )
}

export function Blob({ className = '', color = '#FFE1E4' }) {
  return (
    <div
      className={`animate-blob ${className}`}
      style={{ background: color }}
      aria-hidden="true"
    />
  )
}

export function Heart({ className = '', color = '#FF4D6D' }) {
  return (
    <svg viewBox="0 0 32 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M16 27 C16 27 1 17.5 1 8.5 C1 3.8 4.6 1 8.6 1 C11.6 1 14.3 2.8 16 5.4 C17.7 2.8 20.4 1 23.4 1 C27.4 1 31 3.8 31 8.5 C31 17.5 16 27 16 27 Z"
        fill={color}
      />
    </svg>
  )
}

export function Bolt({ className = '', color = '#1FCBA3' }) {
  return (
    <svg viewBox="0 0 24 32" className={className} fill="none" aria-hidden="true">
      <path d="M14 0 L0 18 H10 L8 32 L24 12 H13 Z" fill={color} />
    </svg>
  )
}
