// Hand-drawn style sweets with little faces, so the sample site needs no photos.
// For a real client, swap these for photos of their own food.

const plum = '#4a2c3a'

function Face({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="-6" cy="-1" r="2.4" fill={plum} />
      <circle cx="6" cy="-1" r="2.4" fill={plum} />
      <circle cx="-5.2" cy="-1.8" r="0.8" fill="#fff" />
      <circle cx="6.8" cy="-1.8" r="0.8" fill="#fff" />
      <path d="M-3 3 Q0 6 3 3" stroke={plum} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <ellipse cx="-10" cy="4" rx="3" ry="1.8" fill="#ff9bb8" opacity="0.8" />
      <ellipse cx="10" cy="4" rx="3" ry="1.8" fill="#ff9bb8" opacity="0.8" />
    </g>
  )
}

function Plate({ cy = 98 }) {
  return <ellipse cx="60" cy={cy} rx="44" ry="8" fill="#000" opacity="0.06" />
}

export function Ladoo({ size = 120 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <Plate />
      <circle cx="60" cy="62" r="34" fill="#ffc35c" stroke={plum} strokeWidth="2.5" />
      <circle cx="47" cy="48" r="7" fill="#ffe1a3" />
      {[[70, 44], [80, 58], [42, 72], [76, 78], [56, 84], [36, 58]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2" fill="#e89a2c" />
      ))}
      <Face x={60} y={66} />
    </svg>
  )
}

export function Katli({ size = 120 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <Plate />
      <polygon points="60,24 98,62 60,100 22,62" fill="#fff6e6" stroke={plum} strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="60,34 88,62 60,90 32,62" fill="#ffffff" opacity="0.7" />
      <path d="M44 46 L52 38" stroke="#d9d4e8" strokeWidth="3" strokeLinecap="round" />
      <Face x={60} y={64} />
    </svg>
  )
}

export function Jamun({ size = 120 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <path d="M16 58 Q60 118 104 58 Z" fill="#ffd9e4" stroke={plum} strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="60" cy="58" rx="44" ry="7" fill="#ffe9a8" stroke={plum} strokeWidth="2.5" />
      <circle cx="44" cy="56" r="13" fill="#c97a55" stroke={plum} strokeWidth="2.5" />
      <circle cx="74" cy="54" r="15" fill="#b96a48" stroke={plum} strokeWidth="2.5" />
      <circle cx="70" cy="48" r="3" fill="#e9a383" />
      <Face x={74} y={56} s={0.8} />
      <path d="M90 30 q4 -6 8 0 q-4 6 -8 0" fill="#ff8fb1" />
    </svg>
  )
}

export function Samosa({ size = 120 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <Plate />
      <path d="M60 22 Q64 22 66 26 L98 90 Q100 96 94 96 L26 96 Q20 96 22 90 L54 26 Q56 22 60 22 Z"
        fill="#f9c784" stroke={plum} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M40 70 q6 4 12 0 M64 82 q6 4 12 0" stroke="#e29b48" strokeWidth="2" fill="none" strokeLinecap="round" />
      <Face x={60} y={72} />
      <circle cx="100" cy="40" r="7" fill="#a8dcae" stroke={plum} strokeWidth="2" />
    </svg>
  )
}

export function Spiral({ size = 120 }) {
  // jalebi
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <Plate cy={100} />
      <path
        d="M60 60 m0 -6 a6 6 0 1 1 -6 6 a12 12 0 1 1 12 12 a18 18 0 1 1 -18 -18 a24 24 0 1 1 24 24 a30 30 0 1 1 -30 -30"
        fill="none" stroke={plum} strokeWidth="11" strokeLinecap="round"
      />
      <path
        d="M60 60 m0 -6 a6 6 0 1 1 -6 6 a12 12 0 1 1 12 12 a18 18 0 1 1 -18 -18 a24 24 0 1 1 24 24 a30 30 0 1 1 -30 -30"
        fill="none" stroke="#ffb35c" strokeWidth="6.5" strokeLinecap="round"
      />
    </svg>
  )
}

// Little decorations
export function Sparkle({ size = 22, color = '#ffd25c', className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1 C13 8 16 11 23 12 C16 13 13 16 12 23 C11 16 8 13 1 12 C8 11 11 8 12 1 Z" fill={color} />
    </svg>
  )
}

export function Heart({ size = 20, color = '#ff8fb1', className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21 C5 16 2 12 2 8 a5 5 0 0 1 10 -1 a5 5 0 0 1 10 1 c0 4 -3 8 -10 13 Z" fill={color} />
    </svg>
  )
}

export function Wave({ color = '#fff', flip = false }) {
  return (
    <svg className="wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"
      style={flip ? { transform: 'scaleY(-1)' } : undefined}>
      <path d="M0 30 Q60 0 120 30 T240 30 T360 30 T480 30 T600 30 T720 30 T840 30 T960 30 T1080 30 T1200 30 T1320 30 T1440 30 V60 H0 Z" fill={color} />
    </svg>
  )
}

export const artFor = { ladoo: Ladoo, katli: Katli, jamun: Jamun, samosa: Samosa, spiral: Spiral }
