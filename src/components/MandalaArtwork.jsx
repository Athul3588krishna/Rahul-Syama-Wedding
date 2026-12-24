import React from 'react'

/**
 * Intricate Midnight Peacock-Navy Linework Mandala
 * Inspired directly by the lace-like die-cut mandalas on the printed wedding card.
 */
export function PeacockMandalaSVG({
  className = 'h-96 w-96',
  strokeColor = '#0b2938',
  accentColor = '#16516b',
  spin = false,
}) {
  const outerScallops = Array.from({ length: 24 }, (_, i) => i * 15)
  const midPetals = Array.from({ length: 16 }, (_, i) => i * 22.5)
  const innerPetals = Array.from({ length: 12 }, (_, i) => i * 30)
  const coreDots = Array.from({ length: 20 }, (_, i) => i * 18)

  return (
    <svg
      viewBox="0 0 400 400"
      className={`${className} ${spin ? 'animate-mandala-turn' : ''}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Outermost Beaded Ring */}
      <circle cx="200" cy="200" r="192" stroke={strokeColor} strokeWidth="0.9" strokeDasharray="2 4" opacity="0.65" />

      {/* 24 Outer Lace Scallop Petals (Matching Card Die-Cut Silhouette) */}
      {outerScallops.map((deg) => (
        <g key={`o-${deg}`} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 10 C212 24 218 42 200 62 C182 42 188 24 200 10 Z"
            stroke={strokeColor}
            strokeWidth="1.5"
            fill="rgba(255,255,255,0.22)"
          />
          <path
            d="M200 20 C207 31 210 42 200 54 C190 42 193 31 200 20 Z"
            stroke={strokeColor}
            strokeWidth="1"
          />
          <path
            d="M200 30 C203.5 37 204 43 200 49 C196 43 196.5 37 200 30 Z"
            fill={accentColor}
            opacity="0.85"
          />
          <circle cx="200" cy="14" r="1.8" fill={strokeColor} />
        </g>
      ))}

      {/* Concentric Delicate Borders */}
      <circle cx="200" cy="200" r="142" stroke={strokeColor} strokeWidth="1.6" />
      <circle cx="200" cy="200" r="136" stroke={strokeColor} strokeWidth="0.9" />
      <circle cx="200" cy="200" r="131" stroke={strokeColor} strokeWidth="1.2" strokeDasharray="3 3" />

      {/* 24 Fine Intermediate Teardrop Arches */}
      {outerScallops.map((deg) => (
        <g key={`t-${deg}`} transform={`rotate(${deg + 7.5} 200 200)`}>
          <path
            d="M200 68 C210 82 212 96 200 108 C188 96 190 82 200 68 Z"
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <line x1="200" y1="74" x2="200" y2="100" stroke={strokeColor} strokeWidth="0.9" />
        </g>
      ))}

      {/* 16 Middle Lotus Paisley Petals */}
      <circle cx="200" cy="200" r="95" stroke={strokeColor} strokeWidth="1.6" />
      <circle cx="200" cy="200" r="90" stroke={accentColor} strokeWidth="1" />
      {midPetals.map((deg) => (
        <g key={`m-${deg}`} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 105 C215 119 218 134 200 148 C182 134 185 119 200 105 Z"
            stroke={strokeColor}
            strokeWidth="1.4"
          />
          <path
            d="M200 113 C208 122 210 132 200 141 C190 132 192 122 200 113 Z"
            stroke={strokeColor}
            strokeWidth="0.95"
            fill={strokeColor}
            fillOpacity="0.14"
          />
          <circle cx="200" cy="128" r="2.6" fill={strokeColor} />
        </g>
      ))}

      {/* Inner Lace Rings */}
      <circle cx="200" cy="200" r="56" stroke={strokeColor} strokeWidth="1.5" />
      <circle cx="200" cy="200" r="51" stroke={strokeColor} strokeWidth="0.85" strokeDasharray="2 2.5" />

      {/* 12 Inner Crown Petals */}
      {innerPetals.map((deg) => (
        <g key={`i-${deg}`} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 148 C209 160 209 170 200 179 C191 170 191 160 200 148 Z"
            stroke={strokeColor}
            strokeWidth="1.2"
            fill={accentColor}
            fillOpacity="0.22"
          />
        </g>
      ))}

      {/* Center Core Rosette */}
      <circle cx="200" cy="200" r="24" stroke={strokeColor} strokeWidth="1.5" />
      {coreDots.map((deg) => (
        <circle
          key={`c-${deg}`}
          cx="200"
          cy="179"
          r="1.4"
          fill={strokeColor}
          transform={`rotate(${deg} 200 200)`}
        />
      ))}
      <circle cx="200" cy="200" r="14" stroke={strokeColor} strokeWidth="1.1" />
      <circle cx="200" cy="200" r="5" fill={strokeColor} />
    </svg>
  )
}

/**
 * Tiny Minimalist Ganesha Silhouette Mark (top of printed invitation card)
 */
export function MiniGaneshaMark({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 64 64" className={`${className} text-peacock-900`} fill="none" aria-hidden="true">
      {/* Crown */}
      <path d="M26 15 L32 6 L38 15 Z" fill="currentColor" />
      <path d="M24 17 Q32 14 40 17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      {/* Ears & Forehead */}
      <path
        d="M23 23 C14 21 12 31 18 35 C21 37 24 34 25 31"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M41 23 C50 21 52 31 46 35 C43 37 40 34 39 31"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Trunk Curve */}
      <path
        d="M27 25 Q32 22 36 27 Q39 34 34 40 Q30 44 26 42 Q23 40 25 37"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Tilak */}
      <path d="M32 21 L32 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Lotus Base */}
      <path d="M18 49 Q32 45 46 49 Q39 55 32 55 Q25 55 18 49 Z" fill="currentColor" opacity="0.88" />
    </svg>
  )
}
