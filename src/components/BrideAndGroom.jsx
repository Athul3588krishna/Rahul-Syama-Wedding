import React from 'react'
import { motion } from 'framer-motion'
import { CalendarDays } from 'lucide-react'
import { PeacockMandalaSVG } from './MandalaArtwork'

export default function BrideAndGroom({ config, reducedMotion = false }) {
  return (
    <section
      id="couple"
      className="aqua-section-canvas relative overflow-hidden border-t border-aqua-300/70 px-5 py-20 text-peacock-950 sm:px-8 sm:py-24"
    >
      {/* Subtle Edge Mandala Watermarks */}
      <PeacockMandalaSVG
        className="pointer-events-none absolute -left-40 top-10 h-80 w-80 opacity-[0.14]"
        strokeColor="#0b2938"
        accentColor="#1b6d8f"
      />
      <PeacockMandalaSVG
        className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 opacity-[0.14]"
        strokeColor="#0b2938"
        accentColor="#1b6d8f"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="font-malayalam text-sm font-semibold text-[#0b2938]">
            വരനും വധുവും
          </p>
          <h2 className="mt-1 font-script text-4xl text-[#071b26] sm:text-5xl lg:text-6xl">
            Bride &amp; Groom
          </h2>
          <div className="mx-auto mt-3 flex items-center justify-center gap-3">
            <span className="h-px w-16 bg-peacock-900/40" />
            <span className="h-1.5 w-1.5 rotate-45 bg-foil-400" />
            <span className="h-px w-16 bg-peacock-900/40" />
          </div>
        </motion.div>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Arched Couple Portrait (cleanly framed, caption OUTSIDE photo!) */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[390px]">
              <div className="rounded-b-2xl rounded-t-[999px] border-2 border-peacock-900/80 bg-white/65 p-2.5 shadow-panel backdrop-blur-sm">
                <div className="relative aspect-[4/5] overflow-hidden rounded-b-xl rounded-t-[999px] border border-foil-300/70 bg-aqua-200">
                  <motion.img
                    src={config.couplePhotoUrl}
                    alt={config.couplePhotoAlt}
                    animate={reducedMotion ? undefined : { scale: [1, 1.03, 1] }}
                    transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              <p className="mt-4 text-center font-script text-4xl text-peacock-950">
                {config.groom.shortName} &amp; {config.bride.shortName}
              </p>
            </div>
          </motion.div>

          {/* Right: Balanced Stacked Names Plaque + Save the Date Photo */}
          <div className="space-y-8 lg:col-span-7">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl border border-peacock-900/20 bg-white/55 px-6 py-7 text-center shadow-panel backdrop-blur-sm sm:px-10"
            >
              <div className="flex flex-col items-center">
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#10394d]">
                  {config.groom.title} &bull;{' '}
                  <span className="font-malayalam tracking-normal">
                    {config.groom.malayalamTitle}
                  </span>
                </span>
                <h3 className="mt-1 font-script text-3xl text-[#071b26] sm:text-4xl lg:text-5xl">
                  {config.groom.name}
                </h3>

                <div className="my-2 flex items-center gap-4">
                  <span className="h-px w-12 bg-[#0b2938]/40" />
                  <span className="font-script text-2xl text-[#10394d] sm:text-3xl">&amp;</span>
                  <span className="h-px w-12 bg-[#0b2938]/40" />
                </div>

                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#10394d]">
                  {config.bride.title} &bull;{' '}
                  <span className="font-malayalam tracking-normal">
                    {config.bride.malayalamTitle}
                  </span>
                </span>
                <h3 className="mt-1 font-script text-3xl text-[#071b26] sm:text-4xl lg:text-5xl">
                  {config.bride.name}
                </h3>

                <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-y border-dotted border-[#0b2938]/55 px-4 py-1.5 font-serif text-xs font-bold text-[#071b26] sm:px-5 sm:text-sm">
                  <CalendarDays className="h-4 w-4 shrink-0 text-[#10394d]" />
                  <span>
                    {config.date.display} &bull; Muhurtham {config.muhurtham}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Save the Date Café Photo (no redundant duplicated text!) */}
            {config.saveTheDateImageUrl && (
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.08 }}
                className="overflow-hidden rounded-2xl border-2 border-peacock-900/75 bg-white/65 p-2.5 shadow-panel backdrop-blur-sm"
              >
                <div className="relative aspect-[1024/682] overflow-hidden rounded-xl border border-foil-300/60 bg-aqua-200">
                  <img
                    src={config.saveTheDateImageUrl}
                    alt={config.saveTheDateImageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
