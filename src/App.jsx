import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import TempleOpening from './components/TempleOpening'
import HeroInvitation from './components/HeroInvitation'
import BackgroundMusic from './components/BackgroundMusic'
import FlowerParticles from './components/FlowerParticles'
import { WEDDING_CONFIG } from './config/weddingConfig'

const BrideAndGroom = lazy(() => import('./components/BrideAndGroom'))
const WeddingCountdown = lazy(() => import('./components/WeddingCountdown'))
const CeremonyDetails = lazy(() => import('./components/CeremonyDetails'))
const WeddingVenue = lazy(() => import('./components/WeddingVenue'))
const ClosingSection = lazy(() => import('./components/ClosingSection'))

export default function App() {
  const [introComplete, setIntroComplete] = useState(false)
  const [musicTrigger, setMusicTrigger] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const handleUserEnter = useCallback(() => {
    try {
      const bell = new Audio('/assets/audio/temple-bell.wav')
      bell.volume = 0.42
      bell.play().catch(() => {})
    } catch {
      // Graceful fallback if audio is unavailable
    }
    setMusicTrigger(true)
  }, [])

  const handleEnterComplete = useCallback(() => {
    setIntroComplete(true)
  }, [])

  return (
    <div className="royal-silk-canvas relative min-h-screen text-maroon-900">
      {/* Cinematic Opening Temple Entrance */}
      {!introComplete && (
        <TempleOpening
          onUserEnter={handleUserEnter}
          onEnterComplete={handleEnterComplete}
          reducedMotion={reducedMotion}
        />
      )}

      {/* Pure Wedding Invitation Letter */}
      <div
        className={`relative z-20 transition-opacity duration-700 ${
          introComplete ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <FlowerParticles
          petalCount={14}
          goldCount={20}
          reducedMotion={reducedMotion}
          className="fixed inset-0 z-10"
        />

        <main className="relative z-20">
          <HeroInvitation
            config={WEDDING_CONFIG}
            isRevealed={introComplete}
            reducedMotion={reducedMotion}
          />

          <Suspense fallback={null}>
            <BrideAndGroom config={WEDDING_CONFIG} reducedMotion={reducedMotion} />
            <WeddingCountdown config={WEDDING_CONFIG} reducedMotion={reducedMotion} />
            <CeremonyDetails config={WEDDING_CONFIG} reducedMotion={reducedMotion} />
            <WeddingVenue config={WEDDING_CONFIG} reducedMotion={reducedMotion} />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <ClosingSection config={WEDDING_CONFIG} reducedMotion={reducedMotion} />
        </Suspense>
      </div>

      {/* Subtle Music Play / Pause Control */}
      <BackgroundMusic startTrigger={musicTrigger} />
    </div>
  )
}
