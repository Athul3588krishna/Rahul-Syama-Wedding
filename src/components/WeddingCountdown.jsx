import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PeacockMandalaSVG } from './MandalaArtwork'

function computeRemaining(targetIso) {
  const targetMs = new Date(targetIso).getTime()
  const diff = Math.max(0, targetMs - Date.now())
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: diff === 0,
  }
}

function AquaMandalaDial({ value, label, malayalamLabel, reducedMotion }) {
  const formatted = String(value).padStart(2, '0')

  return (
    <div className="relative mx-auto flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-foil-300 bg-gradient-to-b from-aqua-50 via-aqua-100 to-aqua-200 shadow-seal sm:h-40 sm:w-40 md:h-44 md:w-44">
      <div className="pointer-events-none absolute inset-1.5 rounded-full border border-peacock-900/25" />
      <div className="pointer-events-none absolute inset-3 rounded-full border border-dashed border-peacock-700/40" />
      <span
        aria-hidden="true"
        className="absolute -top-2 h-3.5 w-3.5 rotate-45 border border-foil-200 bg-peacock-700 shadow"
      />

      <div className="relative flex h-10 items-center justify-center overflow-hidden sm:h-14">
        {reducedMotion ? (
          <span className="font-cinzel text-2xl font-bold tabular-nums text-peacock-950 sm:text-3xl md:text-4xl">
            {formatted}
          </span>
        ) : (
          <AnimatePresence mode="popLayout">
            <motion.span
              key={formatted}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="font-cinzel text-2xl font-bold tabular-nums text-peacock-950 sm:text-3xl md:text-4xl"
            >
              {formatted}
            </motion.span>
          </AnimatePresence>
        )}
      </div>

      <span className="mt-1 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-peacock-800 sm:text-[11px] sm:tracking-[0.22em]">
        {label}
      </span>
      <span className="mt-0.5 font-malayalam text-[11px] text-peacock-700 sm:text-xs">
        {malayalamLabel}
      </span>
    </div>
  )
}

export default function WeddingCountdown({ config, reducedMotion = false }) {
  const targetIso = config.date.countdownTargetIso
  const [time, setTime] = useState(() => computeRemaining(targetIso))

  useEffect(() => {
    setTime(computeRemaining(targetIso))
    const timer = setInterval(() => {
      setTime(computeRemaining(targetIso))
    }, 1000)
    return () => clearInterval(timer)
  }, [targetIso])

  return (
    <section
      id="countdown"
      className="kailasa-stage relative overflow-hidden border-y border-foil-300/40 px-5 py-20 text-center text-aqua-50 sm:px-8 sm:py-24"
    >
      {/* Contained Faint Spinning Mandala (clipped cleanly by section overflow-hidden) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.1]"
      >
        <PeacockMandalaSVG
          strokeColor="#cde7ef"
          accentColor="#f6d881"
          spin={!reducedMotion}
          className="h-[540px] w-[540px] sm:h-[620px] sm:w-[620px]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <p className="font-malayalam text-sm font-medium text-aqua-50">
            ശുഭ മുഹൂർത്തത്തിലേക്ക്
          </p>
          <h2 className="mt-1 font-script text-4xl text-foil-100 sm:text-5xl md:text-6xl">
            Counting Down
          </h2>
          <p className="mt-1 font-cinzel text-[11px] uppercase tracking-[0.2em] text-aqua-100 sm:text-xs sm:tracking-[0.26em]">
            {config.date.display} &bull; {config.muhurtham}
          </p>
        </motion.div>

        {time.isPast ? (
          <div className="mt-10 rounded-full border border-foil-300 bg-aqua-100 px-8 py-6 text-peacock-950 shadow-seal">
            <p className="font-script text-4xl">The Auspicious Wedding Day Has Arrived</p>
          </div>
        ) : (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-10 grid grid-cols-2 gap-4 sm:mt-12 sm:grid-cols-4 sm:gap-5"
          >
            <AquaMandalaDial
              value={time.days}
              label="Days"
              malayalamLabel="ദിവസം"
              reducedMotion={reducedMotion}
            />
            <AquaMandalaDial
              value={time.hours}
              label="Hours"
              malayalamLabel="മണിക്കൂർ"
              reducedMotion={reducedMotion}
            />
            <AquaMandalaDial
              value={time.minutes}
              label="Minutes"
              malayalamLabel="മിനിറ്റ്"
              reducedMotion={reducedMotion}
            />
            <AquaMandalaDial
              value={time.seconds}
              label="Seconds"
              malayalamLabel="സെക്കൻഡ്"
              reducedMotion={reducedMotion}
            />
          </motion.div>
        )}
      </div>
    </section>
  )
}
