import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { OrnamentalDivider } from './KeralaMotifs'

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

function BrassMandalaDial({ value, label, malayalamLabel, reducedMotion }) {
  const formatted = String(value).padStart(2, '0')

  return (
    <div className="relative mx-auto flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 border-gold-500/80 bg-gradient-to-b from-ivory-50 via-ivory-100 to-sandalwood-100 shadow-[0_14px_34px_rgba(45,4,13,0.14),inset_0_0_24px_rgba(212,175,55,0.18)] sm:h-44 sm:w-44">
      {/* Inner Concentric Dashed Brass Ring */}
      <div className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-gold-600/45" />

      {/* Top Lotus Jewel Dot */}
      <span
        aria-hidden="true"
        className="absolute -top-1.5 h-3 w-3 rotate-45 border border-gold-200 bg-maroon-800"
      />

      <div className="relative flex h-11 items-center justify-center overflow-hidden sm:h-14">
        {reducedMotion ? (
          <span className="maroon-foil-text font-cinzel text-3xl font-bold tabular-nums sm:text-4xl">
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
              className="maroon-foil-text font-cinzel text-3xl font-bold tabular-nums sm:text-4xl"
            >
              {formatted}
            </motion.span>
          </AnimatePresence>
        )}
      </div>

      <span className="mt-1 font-cinzel text-[11px] font-bold uppercase tracking-[0.2em] text-maroon-800 sm:text-xs">
        {label}
      </span>
      <span className="mt-0.5 font-malayalam text-[11px] text-sandalwood-700">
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
      className="royal-silk-canvas px-4 py-16 text-center sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <p className="font-malayalam text-sm font-medium text-sandalwood-700 sm:text-base">
            ശുഭ മുഹൂർത്തത്തിലേക്ക്
          </p>
          <h2 className="maroon-foil-text mt-1 font-cinzel text-2xl font-bold tracking-wider sm:text-4xl">
            {config.date.display}
          </h2>
          <OrnamentalDivider tone="maroon" className="my-5" />
        </motion.div>

        {time.isPast ? (
          <div className="mt-8 rounded-full border border-gold-500/60 bg-ivory-50 px-8 py-6 shadow-lg">
            <p className="maroon-foil-text font-cinzel text-xl font-bold sm:text-2xl">
              The Auspicious Wedding Day Has Arrived
            </p>
          </div>
        ) : (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="relative mt-10"
          >
            {/* Subtle Horizontal Brass Connector Line Behind Dials on Desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-12 right-12 top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-gold-500/50 to-transparent sm:block"
            />

            <div className="relative z-10 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-5">
              <BrassMandalaDial
                value={time.days}
                label="Days"
                malayalamLabel="ദിവസം"
                reducedMotion={reducedMotion}
              />
              <BrassMandalaDial
                value={time.hours}
                label="Hours"
                malayalamLabel="മണിക്കൂർ"
                reducedMotion={reducedMotion}
              />
              <BrassMandalaDial
                value={time.minutes}
                label="Minutes"
                malayalamLabel="മിനിറ്റ്"
                reducedMotion={reducedMotion}
              />
              <BrassMandalaDial
                value={time.seconds}
                label="Seconds"
                malayalamLabel="സെക്കൻഡ്"
                reducedMotion={reducedMotion}
              />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
