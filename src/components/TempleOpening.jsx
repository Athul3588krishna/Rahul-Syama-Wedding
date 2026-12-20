import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import FlowerParticles from './FlowerParticles'
import NilavilakkuSVG from './Nilavilakku'
import { JasmineGarlandSVG, TempleBellSVG } from './KeralaMotifs'

function SlidingTempleGate({ side, isOpening, reducedMotion }) {
  const isLeft = side === 'left'
  const rows = [0, 1, 2, 3, 4]

  return (
    <motion.div
      initial={{ x: '0%' }}
      animate={isOpening ? { x: isLeft ? '-102%' : '102%' } : { x: '0%' }}
      transition={{
        duration: reducedMotion ? 0.28 : 1.85,
        delay: reducedMotion ? 0 : 0.22,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative h-full w-1/2 overflow-hidden border-y-2 border-gold-400/75 shadow-[0_0_55px_rgba(0,0,0,0.85)] ${
        isLeft ? 'border-r-2 border-r-gold-300' : 'border-l-2 border-l-gold-300'
      }`}
    >
      {/* Carved Teakwood & Deep Maroon Temple Door Base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(160deg, #4b1d10 0%, #2d090d 45%, #1c0307 78%, #3c140c 100%)',
        }}
      />

      {/* Vertical Brass Vilakkumadam Wood Ribbing */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(212, 175, 55, 0.1) 0px, rgba(212, 175, 55, 0.1) 2px, transparent 2px, transparent 36px)',
        }}
      />

      {/* Outer Ornamental Brass Door Trim */}
      <div className="pointer-events-none absolute inset-3 border border-gold-400/55 sm:inset-5" />
      <div className="pointer-events-none absolute inset-5 border border-gold-200/20 sm:inset-8" />

      {/* Traditional Kerala Vilakkumadam Glowing Brass Lamp Niches */}
      <div
        className={`relative z-10 flex h-full flex-col justify-evenly px-6 py-16 sm:px-14 ${
          isLeft ? 'items-start' : 'items-end'
        }`}
      >
        {rows.map((r) => (
          <div key={r} className="hidden items-center gap-3 sm:flex">
            {[0, 1, 2].map((col) => (
              <div
                key={col}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-gold-300/50 bg-maroon-950/80 shadow-[0_0_12px_rgba(231,196,94,0.28)]"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-t from-amber-500 via-gold-200 to-white shadow-[0_0_8px_#ffd452]" />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Central Brass Temple Lock Plate Near Seam */}
      <div
        className={`pointer-events-none absolute top-1/2 z-20 -translate-y-1/2 ${
          isLeft ? 'right-3 sm:right-6' : 'left-3 sm:left-6'
        }`}
      >
        <div className="flex flex-col items-center">
          <div className="h-5 w-5 rounded-full border-2 border-gold-100 bg-gradient-to-br from-gold-100 via-gold-400 to-gold-600 shadow-lg sm:h-7 sm:w-7" />
          <div className="-mt-2 h-8 w-8 rounded-full border-[3px] border-gold-200 shadow-xl sm:h-10 sm:w-10" />
        </div>
      </div>

      {/* Golden Threshold Seam Edge */}
      <div
        className={`pointer-events-none absolute inset-y-0 w-2.5 bg-gradient-to-b from-gold-600 via-gold-100 to-gold-600 ${
          isLeft ? 'right-0' : 'left-0'
        }`}
      />
    </motion.div>
  )
}

export default function TempleOpening({ onEnterComplete, onUserEnter, reducedMotion = false }) {
  const [isOpening, setIsOpening] = useState(false)
  const enterTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (enterTimerRef.current) clearTimeout(enterTimerRef.current)
    }
  }, [])

  const handleEnter = () => {
    if (isOpening) return
    setIsOpening(true)

    if (onUserEnter) {
      onUserEnter()
    }

    const totalDelay = reducedMotion ? 320 : 2150
    enterTimerRef.current = setTimeout(() => {
      onEnterComplete()
    }, totalDelay)
  }

  return (
    <motion.section
      initial={{ opacity: 1 }}
      animate={isOpening ? { opacity: 0 } : { opacity: 1 }}
      transition={{
        duration: reducedMotion ? 0.25 : 0.65,
        delay: reducedMotion ? 0.05 : 1.55,
        ease: 'easeInOut',
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-maroon-950"
      aria-label="Kerala Temple Entrance"
    >
      {/* Warm Sunlit Temple Sanctum Revealed Behind Doors */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/assets/images/kerala-temple-backdrop.jpg"
          alt=""
          className={`h-full w-full object-cover transition-transform duration-[2200ms] ease-out ${
            isOpening ? 'scale-110' : 'scale-100'
          }`}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(248, 241, 225, 0.45) 0%, rgba(185, 139, 79, 0.35) 45%, rgba(28, 3, 8, 0.85) 100%)',
          }}
        />
      </div>

      {/* Expanding Sanctum Radiance */}
      <motion.div
        initial={{ opacity: 0.15, scale: 0.7 }}
        animate={isOpening ? { opacity: 0.95, scale: 2.1 } : { opacity: 0.2, scale: 0.8 }}
        transition={{ duration: reducedMotion ? 0.2 : 1.7, ease: 'easeOut' }}
        className="pointer-events-none absolute h-[62vh] w-[62vh] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 250, 230, 0.95) 0%, rgba(231, 196, 94, 0.45) 45%, transparent 72%)',
        }}
      />

      {/* Top Hanging Jasmine Torana & Brass Temple Bells */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30">
        <div className="kasavu-weave-bar h-2 w-full" />
        <JasmineGarlandSVG className="h-12 w-full sm:h-16" />
        <div className="mx-auto flex max-w-4xl justify-between px-4 sm:px-14">
          <TempleBellSVG className="-mt-4 h-16 w-9 sm:h-24 sm:w-12" delay="0s" />
          <TempleBellSVG className="-mt-4 h-16 w-9 sm:h-24 sm:w-12" delay="1.2s" />
        </div>
      </div>

      {/* Horizontal Sliding Carved Temple Doors */}
      <div className="pointer-events-none absolute inset-0 z-10 flex">
        <SlidingTempleGate side="left" isOpening={isOpening} reducedMotion={reducedMotion} />
        <SlidingTempleGate side="right" isOpening={isOpening} reducedMotion={reducedMotion} />
      </div>

      {/* Flanking Brass Nilavilakku Lamps */}
      <div className="pointer-events-none absolute bottom-4 left-3 z-20 opacity-95 sm:bottom-8 sm:left-14">
        <NilavilakkuSVG className="h-20 w-14 sm:h-28 sm:w-20" />
      </div>
      <div className="pointer-events-none absolute bottom-4 right-3 z-20 opacity-95 sm:bottom-8 sm:right-14">
        <NilavilakkuSVG className="h-20 w-14 sm:h-28 sm:w-20" />
      </div>

      {/* Floating Jasmine Petals & Golden Particles */}
      <FlowerParticles
        petalCount={18}
        goldCount={28}
        reducedMotion={reducedMotion}
        className="absolute inset-0 z-30"
      />

      {/* Centered Prabhavali Lord Ganesha Medallion (No Heavy Card Box!) */}
      <AnimatePresence>
        {!isOpening && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 1.06, y: -18, transition: { duration: 0.5 } }
            }
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="relative z-40 mx-4 flex max-w-md flex-col items-center px-4 py-6 text-center"
          >
            {/* Soft Radial Dark Halo Behind Center Emblem for Crisp Legibility */}
            <div
              className="pointer-events-none absolute inset-0 -z-10 rounded-full blur-2xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(22, 2, 6, 0.88) 0%, rgba(22, 2, 6, 0.55) 55%, transparent 78%)',
              }}
            />

            <p className="font-malayalam text-xs tracking-wider text-gold-200 drop-shadow sm:text-sm">
              ശ്രീ മഹാഗണപതയേ നമഃ
            </p>

            {/* Sacred Prabhavali Golden Halo & Ganesha Illustration */}
            <div className="relative mt-4 flex items-center justify-center">
              <div
                className="pointer-events-none absolute -inset-5 rounded-full opacity-85 blur-lg"
                style={{
                  background:
                    'radial-gradient(circle, rgba(246, 226, 156, 0.55) 0%, rgba(212, 175, 55, 0.25) 45%, transparent 72%)',
                }}
              />
              <div className="relative rounded-full border-2 border-gold-300/85 p-1.5 shadow-[0_0_40px_rgba(212,175,55,0.48)]">
                <div className="h-40 w-40 overflow-hidden rounded-full border-2 border-gold-200 bg-[#26040b] p-0.5 sm:h-48 sm:w-48">
                  <img
                    src="/assets/images/ganesha-blessing.jpg"
                    alt="Lord Ganesha Traditional Kerala Mural Illustration"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
              </div>
            </div>

            <h1 className="gold-text-gradient mt-6 font-cinzel text-xl font-bold leading-snug tracking-wide drop-shadow sm:text-2xl">
              With the Divine Blessings of Lord Ganesha
            </h1>

            <p className="mt-2 font-cormorant text-lg italic text-sandalwood-200 sm:text-xl">
              Rahul Krishna R &amp; Syama V
            </p>

            <button
              type="button"
              onClick={handleEnter}
              className="btn-gold-sheen relative mt-7 inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-gold-100 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 px-9 py-3.5 font-cinzel text-sm font-bold uppercase tracking-[0.16em] text-maroon-950 shadow-[0_14px_34px_rgba(212,175,55,0.5)] transition duration-300 hover:scale-[1.04] hover:from-gold-100 hover:to-gold-300 active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4" />
              <span>Enter Invitation</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  )
}
