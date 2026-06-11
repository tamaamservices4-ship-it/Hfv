const STROKE = '#1A1B2E'

function Shadow() {
  return <ellipse cx="100" cy="179" rx="58" ry="9" fill="#1A1B2E" opacity="0.08" />
}

function Tshirt({ color }) {
  return (
    <>
      <Shadow />
      <path
        d="M70 38 L46 50 L24 78 L46 100 L62 86 L58 168 L142 168 L138 86 L154 100 L176 78 L154 50 L130 38 Q100 58 70 38 Z"
        fill={color}
        stroke={STROKE}
        strokeWidth="5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path d="M82 41 Q100 60 118 41" fill="none" stroke={STROKE} strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="106" r="17" fill="#fff" fillOpacity="0.55" />
      <path
        d="M92 106 l6 6 l11 -13"
        stroke={STROKE}
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.6"
      />
    </>
  )
}

function Hoodie({ color }) {
  return (
    <>
      <Shadow />
      <path d="M52 64 L26 88 L46 112 L64 94 Z" fill={color} stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
      <path d="M148 64 L174 88 L154 112 L136 94 Z" fill={color} stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
      <path
        d="M64 58 L58 70 L54 168 L146 168 L142 70 L136 58 Q100 82 64 58 Z"
        fill={color}
        stroke={STROKE}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M64 58 Q100 26 136 58 Q120 48 100 48 Q80 48 64 58 Z"
        fill={color}
        stroke={STROKE}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <rect x="76" y="122" width="48" height="28" rx="8" fill="#fff" fillOpacity="0.35" stroke={STROKE} strokeWidth="4" />
      <line x1="90" y1="72" x2="86" y2="104" stroke={STROKE} strokeWidth="4" strokeLinecap="round" />
      <line x1="110" y1="72" x2="114" y2="104" stroke={STROKE} strokeWidth="4" strokeLinecap="round" />
      <circle cx="86" cy="107" r="4" fill={STROKE} />
      <circle cx="114" cy="107" r="4" fill={STROKE} />
    </>
  )
}

function Jacket({ color }) {
  return (
    <>
      <Shadow />
      <path d="M50 58 L24 84 L44 108 L62 92 Z" fill={color} stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
      <path d="M150 58 L176 84 L156 108 L138 92 Z" fill={color} stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
      <path
        d="M62 50 L100 64 L138 50 L146 64 L142 168 L58 168 L54 64 Z"
        fill={color}
        stroke={STROKE}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M84 50 L100 72 L116 50" fill="none" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <line x1="100" y1="72" x2="100" y2="165" stroke={STROKE} strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
      <rect x="64" y="120" width="28" height="7" rx="3.5" fill={STROKE} opacity="0.45" />
      <rect x="108" y="120" width="28" height="7" rx="3.5" fill={STROKE} opacity="0.45" />
    </>
  )
}

function Jeans({ color }) {
  return (
    <>
      <Shadow />
      <path
        d="M50 34 L150 34 L156 102 L130 168 L106 168 L100 112 L94 168 L70 168 L44 102 Z"
        fill={color}
        stroke={STROKE}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <rect x="50" y="34" width="100" height="16" rx="4" fill="#fff" fillOpacity="0.3" stroke={STROKE} strokeWidth="4" />
      <path d="M58 56 L80 56 L78 74 L60 74 Z" fill="none" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
      <path d="M142 56 L120 56 L122 74 L140 74 Z" fill="none" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
      <line x1="100" y1="50" x2="100" y2="112" stroke={STROKE} strokeWidth="3" strokeDasharray="2 6" opacity="0.5" />
    </>
  )
}

function Dress({ color }) {
  return (
    <>
      <Shadow />
      <path d="M62 50 L40 66 L52 86 L70 72 Z" fill={color} stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
      <path d="M138 50 L160 66 L148 86 L130 72 Z" fill={color} stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
      <path
        d="M72 44 L128 44 L134 92 L160 168 L40 168 L66 92 Z"
        fill={color}
        stroke={STROKE}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M86 44 Q100 60 114 44" fill="none" stroke={STROKE} strokeWidth="5" strokeLinecap="round" />
      <line x1="80" y1="94" x2="62" y2="166" stroke={STROKE} strokeWidth="3" opacity="0.3" />
      <line x1="100" y1="94" x2="100" y2="166" stroke={STROKE} strokeWidth="3" opacity="0.3" />
      <line x1="120" y1="94" x2="138" y2="166" stroke={STROKE} strokeWidth="3" opacity="0.3" />
      <circle cx="100" cy="92" r="10" fill="#fff" fillOpacity="0.6" stroke={STROKE} strokeWidth="3" />
    </>
  )
}

function Skirt({ color }) {
  return (
    <>
      <Shadow />
      <path d="M64 50 L136 50 L160 160 L40 160 Z" fill={color} stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
      <rect x="64" y="40" width="72" height="18" rx="6" fill="#fff" fillOpacity="0.3" stroke={STROKE} strokeWidth="4" />
      <line x1="76" y1="58" x2="62" y2="158" stroke={STROKE} strokeWidth="3" opacity="0.3" />
      <line x1="100" y1="58" x2="100" y2="158" stroke={STROKE} strokeWidth="3" opacity="0.3" />
      <line x1="124" y1="58" x2="138" y2="158" stroke={STROKE} strokeWidth="3" opacity="0.3" />
    </>
  )
}

function Sneakers({ color }) {
  return (
    <>
      <Shadow />
      <path
        d="M30 150 Q30 130 55 128 L150 120 Q172 120 174 142 Q176 158 158 160 L40 162 Q28 162 30 150 Z"
        fill="#fff"
        stroke={STROKE}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M40 130 Q44 90 80 84 L120 84 Q150 88 156 122 L150 130 L52 136 Z"
        fill={color}
        stroke={STROKE}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <line x1="78" y1="98" x2="110" y2="106" stroke={STROKE} strokeWidth="4" strokeLinecap="round" />
      <line x1="78" y1="110" x2="114" y2="118" stroke={STROKE} strokeWidth="4" strokeLinecap="round" />
      <line x1="78" y1="122" x2="118" y2="130" stroke={STROKE} strokeWidth="4" strokeLinecap="round" />
      <path d="M40 148 Q90 158 168 146" fill="none" stroke={STROKE} strokeWidth="4" opacity="0.2" />
    </>
  )
}

function Cap({ color }) {
  return (
    <>
      <Shadow />
      <path d="M36 116 Q40 54 100 50 Q160 54 164 116 Z" fill={color} stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
      <path
        d="M36 116 Q100 136 164 116 L173 130 Q100 154 27 130 Z"
        fill={color}
        stroke={STROKE}
        strokeWidth="5"
        strokeLinejoin="round"
        opacity="0.85"
      />
      <circle cx="100" cy="50" r="7" fill="#fff" fillOpacity="0.75" stroke={STROKE} strokeWidth="3" />
      <path d="M68 72 Q100 60 132 72" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="5" strokeLinecap="round" />
    </>
  )
}

function Bag({ color }) {
  return (
    <>
      <Shadow />
      <path d="M50 64 Q100 32 150 64" fill="none" stroke={STROKE} strokeWidth="6" strokeLinecap="round" />
      <rect x="40" y="72" width="120" height="92" rx="16" fill={color} stroke={STROKE} strokeWidth="5" />
      <path
        d="M40 94 Q100 114 160 94 L160 112 Q100 132 40 112 Z"
        fill="#fff"
        fillOpacity="0.3"
        stroke={STROKE}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="100" cy="103" r="6" fill={STROKE} />
    </>
  )
}

function Shorts({ color }) {
  return (
    <>
      <Shadow />
      <path
        d="M52 40 L148 40 L154 102 L116 152 L100 112 L84 152 L46 102 Z"
        fill={color}
        stroke={STROKE}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <rect x="52" y="40" width="96" height="16" rx="4" fill="#fff" fillOpacity="0.3" stroke={STROKE} strokeWidth="4" />
      <path d="M60 60 L82 60 L80 76 L62 76 Z" fill="none" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
      <path d="M140 60 L118 60 L120 76 L138 76 Z" fill="none" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
    </>
  )
}

const ILLUSTRATIONS = {
  tshirt: Tshirt,
  hoodie: Hoodie,
  jacket: Jacket,
  jeans: Jeans,
  dress: Dress,
  skirt: Skirt,
  sneakers: Sneakers,
  cap: Cap,
  bag: Bag,
  shorts: Shorts,
}

export default function ClothingIllustration({ type = 'tshirt', color = '#5B5FEF', className = '' }) {
  const Component = ILLUSTRATIONS[type] || Tshirt
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-hidden="true">
      <Component color={color} />
    </svg>
  )
}

export const CLOTHING_TYPES = Object.keys(ILLUSTRATIONS)
