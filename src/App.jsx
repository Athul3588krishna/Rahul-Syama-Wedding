import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PrintedCardExperience from './components/PrintedCardExperience'
import BackgroundMusic from './components/BackgroundMusic'
import FlowerParticles from './components/FlowerParticles'
import { WEDDING_CONFIG } from './config/weddingConfig'

const BrideAndGroom = lazy(() => import('./components/BrideAndGroom'))
const WeddingCountdown = lazy(() => import('./components/WeddingCountdown'))
const WeddingVenue = lazy(() => import('./components/WeddingVenue'))
const ClosingSection = lazy(() => import('./components/ClosingSection'))

export default function App() {
  const [cardOpen, setCardOpen] = useState(false)
  const [musicTrigger, setMusicTrigger] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Lock page scrolling while the printed card is still closed
  useEffect(() => {
    document.documentElement.style.overflow = cardOpen ? '' : 'hidden'
    document.body.style.overflow = cardOpen ? '' : 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [cardOpen])

  const handleOpenCard = useCallback(() => {
    setCardOpen(true)
    if (!musicTrigger) {
      try {
        const bell = new Audio(`${import.meta.env.BASE_URL}assets/audio/temple-bell.wav`)
        bell.volume = 0.34
        bell.play().catch(() => {})
      } catch {
        // Graceful fallback if audio is unavailable
      }
      setMusicTrigger(true)
    }
  }, [musicTrigger])

  const handleCloseCard = useCallback(() => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
    setCardOpen(false)
  }, [reducedMotion])

  return (
    <div
      className={`kailasa-stage relative text-aqua-50 ${
        cardOpen ? 'min-h-screen' : 'h-screen overflow-hidden'
      }`}
    >
      <FlowerParticles
        petalCount={8}
        goldCount={14}
        reducedMotion={reducedMotion}
        className="fixed inset-0 z-10"
      />

      <main className="relative z-20">
        {/* Exact 1:1 Interactive Replica of the Printed Pull-Out Wedding Card */}
        <PrintedCardExperience
          config={WEDDING_CONFIG}
          isOpen={cardOpen}
          onOpen={handleOpenCard}
          onClose={handleCloseCard}
          reducedMotion={reducedMotion}
        />

        {/* Photos, Countdown, Venue & Closing appear ONLY after the card is opened */}
        <AnimatePresence>
          {cardOpen && (
            <motion.div
              key="invitation-sections"
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{
                duration: reducedMotion ? 0.2 : 0.75,
                delay: reducedMotion ? 0 : 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Suspense fallback={null}>
                <BrideAndGroom config={WEDDING_CONFIG} reducedMotion={reducedMotion} />
                <WeddingCountdown config={WEDDING_CONFIG} reducedMotion={reducedMotion} />
                <WeddingVenue config={WEDDING_CONFIG} reducedMotion={reducedMotion} />
                <ClosingSection config={WEDDING_CONFIG} reducedMotion={reducedMotion} />
              </Suspense>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <BackgroundMusic startTrigger={musicTrigger} />
    </div>
  )
}
