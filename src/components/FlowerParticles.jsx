import React, { useMemo } from 'react'

/**
 * Whisper-Light Floating Gold Foil Sparkles & Soft Ice-Blue/White Petals
 */
export function FlowerParticles({
  petalCount = 8,
  goldCount = 14,
  reducedMotion = false,
  className = 'fixed inset-0 z-10',
}) {
  const petals = useMemo(() => {
    if (reducedMotion) return []
    return Array.from({ length: petalCount }).map((_, i) => ({
      id: i,
      left: `${(i * 11.4 + 4) % 95}%`,
      delay: `${((i * 1.7) % 11).toFixed(2)}s`,
      duration: `${(14 + (i % 4) * 3).toFixed(1)}s`,
      size: 7 + (i % 3) * 2.5,
      variant: i % 3 === 0 ? 'aqua' : 'white',
    }))
  }, [petalCount, reducedMotion])

  const sparkles = useMemo(() => {
    if (reducedMotion) return []
    return Array.from({ length: goldCount }).map((_, i) => ({
      id: i,
      left: `${(i * 9.8 + 6) % 92}%`,
      top: `${(i * 13.7 + 7) % 88}%`,
      size: 2 + (i % 3) * 1.2,
      delay: `${((i * 0.75) % 5).toFixed(2)}s`,
      duration: `${(3.8 + (i % 4) * 1.2).toFixed(1)}s`,
    }))
  }, [goldCount, reducedMotion])

  if (reducedMotion) return null

  return (
    <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      {sparkles.map((s) => (
        <span
          key={`s-${s.id}`}
          className="animate-mist-sparkle absolute rounded-full"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: s.delay,
            animationDuration: s.duration,
            background: 'radial-gradient(circle, #fff2c2 0%, #e5bc54 65%, transparent 100%)',
            boxShadow: '0 0 8px rgba(246, 216, 129, 0.7)',
          }}
        />
      ))}

      {petals.map((p) => (
        <span
          key={`p-${p.id}`}
          className="animate-petal absolute -top-8"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 1.45}px`,
            animationDelay: p.delay,
            animationDuration: p.duration,
            background:
              p.variant === 'aqua'
                ? 'radial-gradient(circle at 35% 30%, #f1f9fc, #a9d5e4 88%)'
                : 'radial-gradient(circle at 35% 30%, #ffffff, #d9eef5 92%)',
            boxShadow: '0 2px 6px rgba(11, 41, 56, 0.14)',
            borderRadius: '72% 28% 68% 32% / 64% 38% 62% 36%',
          }}
        />
      ))}
    </div>
  )
}

export default FlowerParticles
