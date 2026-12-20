import React from 'react'

/**
 * Traditional Kerala Brass Nilavilakku with flickering golden flames and ambient lamp halo.
 */
export function NilavilakkuSVG({ className = 'w-14 h-20', glow = true }) {
  return (
    <svg viewBox="0 0 90 135" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="nilavilakkuBrass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff8d6" />
          <stop offset="38%" stopColor="#e7c45e" />
          <stop offset="72%" stopColor="#b3891c" />
          <stop offset="100%" stopColor="#6e4d0b" />
        </linearGradient>
        <radialGradient id="nilavilakkuHalo" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#fff9cc" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#ffb703" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fb5607" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient Lamp Flame Glow */}
      {glow && (
        <>
          <circle cx="22" cy="38" r="18" fill="url(#nilavilakkuHalo)" opacity="0.72" />
          <circle cx="68" cy="38" r="18" fill="url(#nilavilakkuHalo)" opacity="0.72" />
          <circle cx="45" cy="40" r="14" fill="url(#nilavilakkuHalo)" opacity="0.4" />
        </>
      )}

      {/* Left, Center & Right Wick Flames */}
      <path
        d="M22,23 C26,31 26,39 22,43 C18,39 18,31 22,23 Z"
        fill="#ffd452"
        className="animate-flame"
      />
      <path
        d="M22,29 C24,34 24,39 22,42 C20,39 20,34 22,29 Z"
        fill="#fffbe0"
      />
      <path
        d="M68,23 C72,31 72,39 68,43 C64,39 64,31 68,23 Z"
        fill="#ffd452"
        className="animate-flame"
      />
      <path
        d="M68,29 C70,34 70,39 68,42 C66,39 66,34 68,29 Z"
        fill="#fffbe0"
      />

      {/* Top Kalash Spire (Thazhikakkudam) */}
      <path d="M45,11 L50,41 L40,41 Z" fill="url(#nilavilakkuBrass)" />
      <circle cx="45" cy="10" r="3" fill="#fff8d6" />
      <ellipse cx="45" cy="24" rx="4.5" ry="2" fill="#f6e29c" />

      {/* Oil Bowl (Chirathu) */}
      <path
        d="M15,43 Q45,58 75,43 Q67,52 45,52 Q23,52 15,43 Z"
        fill="url(#nilavilakkuBrass)"
        stroke="#fff8d6"
        strokeWidth="0.75"
      />
      <path
        d="M26,51 Q45,58 64,51 L56,57 Q45,60 34,57 Z"
        fill="#9e7414"
      />

      {/* Carved Stem & Decorative Rings */}
      <rect x="41.5" y="54" width="7" height="52" rx="2.5" fill="url(#nilavilakkuBrass)" />
      <ellipse cx="45" cy="66" rx="8.5" ry="2.8" fill="#f6e29c" />
      <ellipse cx="45" cy="80" rx="7.5" ry="2.5" fill="#e7c45e" />
      <ellipse cx="45" cy="94" rx="9" ry="3" fill="#f6e29c" />

      {/* Tiered Pedestal Base */}
      <path
        d="M29,106 L61,106 L67,118 L23,118 Z"
        fill="url(#nilavilakkuBrass)"
        stroke="#fff8d6"
        strokeWidth="0.75"
      />
      <rect x="18" y="118" width="54" height="6" rx="3" fill="#8a6412" stroke="#e7c45e" strokeWidth="0.6" />
    </svg>
  )
}

export default NilavilakkuSVG
