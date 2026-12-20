import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { MuralCorners, NiraparaCrestSVG, OrnamentalDivider } from './KeralaMotifs'

export default function BrideAndGroom({ config, reducedMotion = false }) {
  const videoRef = useRef(null)
  const [videoPaused, setVideoPaused] = useState(false)

  const toggleVideo = () => {
    const vid = videoRef.current
    if (!vid) return
    if (vid.paused) {
      vid.play().catch(() => {})
      setVideoPaused(false)
    } else {
      vid.pause()
      setVideoPaused(true)
    }
  }

  return (
    <section
      id="couple"
      className="royal-maroon-band relative overflow-hidden border-y border-gold-400/40 px-4 py-16 text-ivory-100 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="text-center"
        >
          <p className="font-malayalam text-sm text-gold-300 sm:text-base">
            വരനും വധുവും
          </p>
          <h2 className="gold-text-gradient mt-1 font-cinzel text-2xl font-bold tracking-wider sm:text-4xl">
            Bride &amp; Groom
          </h2>
          <OrnamentalDivider className="my-5" />
        </motion.div>

        {/* Editorial 2-Column Magazine Collage */}
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Gently Animated Couple Photo */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative mx-auto max-w-[400px]"
            >
              {/* Soft Pulsing Golden Halo */}
              <motion.div
                animate={
                  reducedMotion
                    ? undefined
                    : { opacity: [0.35, 0.68, 0.35], scale: [0.98, 1.03, 0.98] }
                }
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -inset-3 rounded-3xl blur-xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(231, 196, 94, 0.42), transparent 72%)',
                }}
                aria-hidden="true"
              />

              {/* Sculpted Double-Bezel Antique Gold Portrait Frame */}
              <div className="relative rounded-2xl border-2 border-gold-300/85 bg-gradient-to-br from-gold-400/25 via-maroon-900 to-maroon-950 p-3 shadow-[0_26px_65px_rgba(0,0,0,0.72)]">
                <MuralCorners />
                <div className="relative aspect-square overflow-hidden rounded-xl border border-gold-400/50 bg-maroon-950">
                  <motion.img
                    src={config.couplePhotoUrl}
                    alt={config.couplePhotoAlt}
                    animate={reducedMotion ? undefined : { scale: [1, 1.055, 1] }}
                    transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-full w-full object-cover object-top"
                  />

                  {!reducedMotion && (
                    <motion.div
                      aria-hidden="true"
                      animate={{ x: ['-130%', '230%'] }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        repeatDelay: 4.8,
                        ease: 'easeInOut',
                      }}
                      className="pointer-events-none absolute inset-y-0 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-gold-100/20 to-transparent"
                    />
                  )}

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon-950/88 via-maroon-950/35 to-transparent px-4 pb-3.5 pt-10 text-center">
                    <p className="font-cinzel text-xs font-semibold tracking-[0.22em] text-gold-200">
                      Rahul &amp; Syama
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Typographic Bride & Groom Introductions + Animated Save-the-Date Video */}
          <div className="space-y-8 lg:col-span-7">
            {/* Clean Unboxed Split Typography for Groom & Bride */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="grid items-center gap-6 border-y border-gold-400/35 py-6 sm:grid-cols-11 sm:gap-4"
            >
              {/* Groom */}
              <div className="text-center sm:col-span-5 sm:text-right">
                <span className="font-cinzel text-xs uppercase tracking-[0.24em] text-gold-300">
                  {config.groom.title} &bull;{' '}
                  <span className="font-malayalam">{config.groom.malayalamTitle}</span>
                </span>
                <h3 className="gold-text-gradient mt-2 font-cinzel text-2xl font-bold sm:text-3xl">
                  {config.groom.name}
                </h3>
              </div>

              {/* Central Nirapara Motif Divider */}
              <div className="flex justify-center sm:col-span-1">
                <NiraparaCrestSVG className="h-12 w-12 opacity-90" />
              </div>

              {/* Bride */}
              <div className="text-center sm:col-span-5 sm:text-left">
                <span className="font-cinzel text-xs uppercase tracking-[0.24em] text-gold-300">
                  {config.bride.title} &bull;{' '}
                  <span className="font-malayalam">{config.bride.malayalamTitle}</span>
                </span>
                <h3 className="gold-text-gradient mt-2 font-cinzel text-2xl font-bold sm:text-3xl">
                  {config.bride.name}
                </h3>
              </div>
            </motion.div>

            {/* Save the Date Video Framed Beneath Names */}
            {config.coupleVideoUrl && (
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="relative overflow-hidden rounded-2xl border-2 border-gold-300/75 bg-maroon-950 p-2 shadow-[0_22px_55px_rgba(0,0,0,0.68)]"
              >
                <div className="relative aspect-[1280/672] overflow-hidden rounded-xl border border-gold-400/40 bg-maroon-950">
                  <video
                    ref={videoRef}
                    src={config.coupleVideoUrl}
                    poster={config.couplePhotoUrl}
                    autoPlay={!reducedMotion}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label="Rahul Krishna R and Syama V Save the Date Video"
                    className="h-full w-full object-cover object-center"
                  />

                  <button
                    type="button"
                    onClick={toggleVideo}
                    aria-label={videoPaused ? 'Play video' : 'Pause video'}
                    className="absolute bottom-3 left-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-gold-300/65 bg-maroon-950/80 text-gold-200 backdrop-blur-sm transition hover:bg-maroon-900"
                  >
                    {videoPaused ? (
                      <Play className="ml-0.5 h-4 w-4" />
                    ) : (
                      <Pause className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
