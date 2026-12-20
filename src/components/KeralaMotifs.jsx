import React from 'react'

/**
 * Traditional Kerala Hanging Temple Bell (Mani)
 */
export function TempleBellSVG({ className = 'w-10 h-20', delay = '0s' }) {
  return (
    <svg
      viewBox="0 0 64 130"
      className={`${className} animate-bell-sway`}
      style={{ animationDelay: delay }}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bellBrass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff8d6" />
          <stop offset="45%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#7a540b" />
        </linearGradient>
      </defs>
      {/* Hanging Chain */}
      <line x1="32" y1="0" x2="32" y2="42" stroke="#d4af37" strokeWidth="2.5" strokeDasharray="4 2" />
      <circle cx="32" cy="46" r="5" stroke="url(#bellBrass)" strokeWidth="2.2" fill="#2d040d" />
      {/* Bell Crown */}
      <path d="M26 51 C26 46 38 46 38 51 L41 58 L23 58 Z" fill="url(#bellBrass)" />
      {/* Bell Dome */}
      <path
        d="M22 58 C17 72 15 88 10 98 L54 98 C49 88 47 72 42 58 Z"
        fill="url(#bellBrass)"
        stroke="#fdf5d7"
        strokeWidth="0.9"
      />
      {/* Engraved Bands */}
      <path d="M18 74 Q32 78 46 74" stroke="#63450a" strokeWidth="1.4" />
      <path d="M13 91 Q32 95 51 91" stroke="#63450a" strokeWidth="1.6" />
      {/* Bell Rim */}
      <ellipse cx="32" cy="99" rx="22" ry="4" fill="#8a6412" stroke="#f6e29c" strokeWidth="0.8" />
      {/* Clapper */}
      <circle cx="32" cy="105" r="4" fill="#f6e29c" />
    </svg>
  )
}

/**
 * Kerala Mural Style Jasmine & Marigold Torana Garland
 */
export function JasmineGarlandSVG({ className = 'w-full h-16' }) {
  const buds = Array.from({ length: 17 })
  return (
    <svg viewBox="0 0 900 78" className={className} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="goldRope" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8a6412" />
          <stop offset="50%" stopColor="#f6e29c" />
          <stop offset="100%" stopColor="#8a6412" />
        </linearGradient>
      </defs>
      {/* Twin Swags */}
      <path
        d="M0,10 Q225,52 450,16 Q675,52 900,10"
        fill="none"
        stroke="url(#goldRope)"
        strokeWidth="2.4"
      />
      <path
        d="M0,16 Q225,62 450,24 Q675,62 900,16"
        fill="none"
        stroke="#cfa974"
        strokeWidth="1"
        opacity="0.55"
      />
      {buds.map((_, idx) => {
        const t = idx / (buds.length - 1)
        const x = 28 + t * 844
        const localPhase = (idx % 8) / 8
        const sag = Math.sin(localPhase * Math.PI) * 26
        const y = 16 + sag
        const isMarigold = idx % 4 === 0
        const isCenter = idx === 8

        return (
          <g key={idx} transform={`translate(${x}, ${isCenter ? 20 : y})`}>
            {/* Mango Leaf Pendant */}
            <path
              d="M0,6 C-6,18 -4,30 0,37 C4,30 6,18 0,6 Z"
              fill="#1e4d38"
              stroke="#d4af37"
              strokeWidth="0.6"
            />
            {/* Jasmine or Marigold Blossom */}
            <circle
              cx="0"
              cy="0"
              r={isCenter ? 10 : isMarigold ? 8.2 : 6.2}
              fill={isCenter ? '#f59e0b' : isMarigold ? '#eab308' : '#fffdf7'}
              stroke="#f6e29c"
              strokeWidth="1"
            />
            <circle
              cx="0"
              cy="0"
              r={isCenter ? 4 : 2.2}
              fill={isMarigold || isCenter ? '#b45309' : '#e2c99f'}
            />
          </g>
        )
      })}
    </svg>
  )
}

/**
 * Ornamental Lotus & Temple Spire Divider
 */
export function OrnamentalDivider({ className = 'my-6', tone = 'gold' }) {
  const isDarkInk = tone === 'maroon'
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span
        className={`h-px w-14 sm:w-28 ${
          isDarkInk
            ? 'bg-gradient-to-r from-transparent via-gold-600/60 to-maroon-700'
            : 'bg-gradient-to-r from-transparent via-gold-400/75 to-gold-300'
        }`}
      />
      <svg
        viewBox="0 0 64 28"
        className={`h-6 w-14 ${isDarkInk ? 'text-maroon-800' : 'text-gold-300'}`}
        fill="none"
      >
        <path
          d="M32 3 C36 10 38 16 32 23 C26 16 28 10 32 3 Z"
          fill="currentColor"
          opacity="0.9"
        />
        <path
          d="M32 23 C24 19 18 14 17 8 C23 11 28 16 32 23 Z"
          fill={isDarkInk ? '#b3891c' : '#d4af37'}
          opacity="0.75"
        />
        <path
          d="M32 23 C40 19 46 14 47 8 C41 11 36 16 32 23 Z"
          fill={isDarkInk ? '#b3891c' : '#d4af37'}
          opacity="0.75"
        />
        <circle cx="8" cy="14" r="2.2" fill={isDarkInk ? '#8a6412' : '#f6e29c'} />
        <circle cx="56" cy="14" r="2.2" fill={isDarkInk ? '#8a6412' : '#f6e29c'} />
      </svg>
      <span
        className={`h-px w-14 sm:w-28 ${
          isDarkInk
            ? 'bg-gradient-to-l from-transparent via-gold-600/60 to-maroon-700'
            : 'bg-gradient-to-l from-transparent via-gold-400/75 to-gold-300'
        }`}
      />
    </div>
  )
}

/**
 * Kerala Mural Ornamental Corner Filigree
 */
export function MuralCorners({ tone = 'gold' }) {
  const isDarkInk = tone === 'maroon'
  const positions = [
    'top-3 left-3',
    'top-3 right-3 -scale-x-100',
    'bottom-3 left-3 -scale-y-100',
    'bottom-3 right-3 scale-[-1]',
  ]

  return (
    <>
      {positions.map((pos, idx) => (
        <svg
          key={idx}
          viewBox="0 0 64 64"
          className={`pointer-events-none absolute ${pos} h-10 w-10 sm:h-12 sm:w-12 ${
            isDarkInk ? 'text-gold-600/70' : 'text-gold-300/60'
          }`}
          fill="none"
          aria-hidden="true"
        >
          <path d="M4 46 L4 10 Q4 4 10 4 L46 4" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M11 34 L11 14 Q11 11 14 11 L34 11"
            stroke={isDarkInk ? '#8a6412' : '#f6e29c'}
            strokeWidth="0.9"
            opacity="0.7"
          />
          <circle cx="14" cy="14" r="2.6" fill={isDarkInk ? '#785024' : '#d4af37'} />
          <path
            d="M18 18 Q26 18 28 11 Q21 13 18 18 Z"
            fill={isDarkInk ? '#b3891c' : '#d4af37'}
            opacity="0.65"
          />
        </svg>
      ))}
    </>
  )
}

/**
 * Traditional Kerala Ashtamangalyam / Nirapara Emblem Crest
 */
export function NiraparaCrestSVG({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="paraBrass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff8d6" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#8a6412" />
        </linearGradient>
      </defs>
      {/* Coconut Flower / Thengu Pookkula */}
      <path d="M40 14 Q32 24 27 38" stroke="#f6e29c" strokeWidth="1.6" />
      <path d="M40 14 Q40 24 40 38" stroke="#fff8d6" strokeWidth="1.8" />
      <path d="M40 14 Q48 24 53 38" stroke="#f6e29c" strokeWidth="1.6" />
      {[
        [34, 22],
        [46, 22],
        [30, 30],
        [40, 26],
        [50, 30],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.2" fill="#fdf5d7" />
      ))}
      {/* Paddy Heap */}
      <path d="M23 42 Q40 27 57 42 Z" fill="#e7c45e" stroke="#8a6412" strokeWidth="0.8" />
      {/* Brass Para Vessel */}
      <path
        d="M22 42 L58 42 L54 66 L26 66 Z"
        fill="url(#paraBrass)"
        stroke="#fff8d6"
        strokeWidth="0.9"
      />
      <line x1="23" y1="50" x2="57" y2="50" stroke="#63450a" strokeWidth="1.4" />
      <line x1="24.5" y1="58" x2="55.5" y2="58" stroke="#63450a" strokeWidth="1.4" />
      <ellipse cx="40" cy="67" rx="18" ry="3.2" fill="#8a6412" />
    </svg>
  )
}
