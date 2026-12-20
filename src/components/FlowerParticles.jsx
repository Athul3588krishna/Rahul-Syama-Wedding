import React, { useMemo } from 'react'

/**
 * Floating jasmine petals (Mullapoo), marigold accents, and soft glowing golden particles.
 */
export function FlowerParticles({
  petalCount = 16,
  goldCount = 24,
  reducedMotion = false,
  className = 'fixed inset-0 z-10',
}) {
  const petals = useMemo(() => {
    if (reducedMotion) return []
    return Array.from({ length: petalCount }).map((_, i) => ({
      id: i,
      left: `${(i * 6.8 + 3) % 96}%`,
      delay: `${((i * 1.35) % 10).toFixed(2)}s`,
      duration: `${(11 + (i % 5) * 2.4).toFixed(1)}s`,
      size: 9 + (i % 4) * 3,
      variant: i % 5 === 0 ? 'marigold' : i % 3 === 0 ? 'ivory' : 'jasmine',
    }))
  }, [petalCount, reducedMotion])

  const goldMotes = useMemo(() => {
    if (reducedMotion) return []
    return Array.from({ length: goldCount }).map((_, i) => ({
      id: i,
      left: `${(i * 9.7 + 5) % 94}%`,
      top: `${(i * 13.1 + 7) % 90}%`,
      size: 2 + (i % 3) * 1.4,
      delay: `${((i * 0.7) % 5).toFixed(2)}s`,
      duration: `${(3.2 + (i % 4) * 1.1).toFixed(1)}s`,
    }))
  }, [goldCount, reducedMotion])

  if (reducedMotion) return null

  return (
    <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      {/* Glowing Golden Particles */}
      {goldMotes.map((m) => (
        <span
          key={`g-${m.id}`}
          className="animate-gold-particle absolute rounded-full"
          style={{
            left: m.left,
            top: m.top,
            width: `${m.size}px`,
            height: `${m.size}px`,
            animationDelay: m.delay,
            animationDuration: m.duration,
            background: 'radial-gradient(circle, #fff8d6 0%, #e7c45e 65%, transparent 100%)',
            boxShadow: '0 0 10px rgba(231, 196, 94, 0.75)',
          }}
        />
      ))}

      {/* Floating Jasmine & Marigold Petals */}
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
              p.variant === 'marigold'
                ? 'radial-gradient(circle at 35% 30%, #fde047, #d97706)'
                : p.variant === 'ivory'
                  ? 'radial-gradient(circle at 35% 30%, #fffdf7, #ead6ae)'
                  : 'radial-gradient(circle at 35% 30%, #ffffff, #f6e29c 85%)',
            boxShadow:
              p.variant === 'marigold'
                ? '0 0 8px rgba(245, 158, 11, 0.35)'
                : '0 0 8px rgba(255, 250, 235, 0.42)',
            borderRadius: '72% 28% 68% 32% / 64% 38% 62% 36%',
          }}
        />
      ))}
    </div>
  )
}

export default FlowerParticles
