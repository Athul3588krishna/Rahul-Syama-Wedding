import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Calendar } from 'lucide-react'
import NilavilakkuSVG from './Nilavilakku'
import {
  JasmineGarlandSVG,
  OrnamentalDivider,
  TempleBellSVG,
} from './KeralaMotifs'

export default function HeroInvitation({
  config,
  isRevealed = true,
  reducedMotion = false,
}) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const canopyY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])

  const fadeUp = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
          transition: { duration: 0.78, delay, ease: [0.22, 1, 0.36, 1] },
        }

  return (
    <section
      id="invitation"
      ref={sectionRef}
      className="royal-silk-canvas relative overflow-hidden pb-16 sm:pb-24"
    >
      {/* Top Royal Crimson Velvet Temple Canopy */}
      <div className="relative overflow-hidden bg-gradient-to-b from-maroon-950 via-maroon-900 to-maroon-800 pb-14 pt-0 text-center text-ivory-100 shadow-[0_20px_50px_rgba(28,3,8,0.32)] sm:pb-16">
        <motion.div
          style={reducedMotion ? undefined : { y: canopyY }}
          className="pointer-events-none absolute inset-0 opacity-20"
          aria-hidden="true"
        >
          <img
            src="/assets/images/kerala-temple-backdrop.jpg"
            alt=""
            className="h-full w-full object-cover"
          />
        </motion.div>

        <div className="kasavu-weave-bar relative z-10 h-2.5 w-full" />

        {/* Draped Jasmine Garland & Swaying Temple Bells */}
        <div className="pointer-events-none relative z-10">
          <JasmineGarlandSVG className="h-14 w-full sm:h-16" />
          <div className="mx-auto flex max-w-4xl justify-between px-4 sm:px-14">
            <TempleBellSVG className="-mt-4 h-16 w-9 opacity-90 sm:h-20 sm:w-10" delay="0.2s" />
            <TempleBellSVG className="-mt-4 h-16 w-9 opacity-90 sm:h-20 sm:w-10" delay="1.4s" />
          </div>
        </div>

        {/* Ganesha Crest & Heading Inside Canopy */}
        <motion.div {...fadeUp(0.08)} className="relative z-10 -mt-6 px-4 sm:-mt-10">
          <div className="mx-auto h-20 w-20 overflow-hidden rounded-full border-2 border-gold-300 bg-[#26040b] p-0.5 shadow-[0_0_28px_rgba(212,175,55,0.42)] sm:h-24 sm:w-24">
            <img
              src="/assets/images/ganesha-blessing.jpg"
              alt="Lord Ganesha Blessing Seal"
              className="h-full w-full rounded-full object-cover"
            />
          </div>

          <p className="mt-4 font-cormorant text-lg italic tracking-wider text-sandalwood-200 sm:text-xl">
            Together with our families
          </p>
          <h1 className="gold-text-gradient mt-1.5 font-cinzel text-2xl font-bold uppercase tracking-[0.24em] sm:text-4xl">
            Wedding Invitation
          </h1>
          <p className="mt-1 font-malayalam text-xs tracking-wider text-gold-300/90 sm:text-sm">
            ശുഭ വിവാഹ ക്ഷണക്കത്ത്
          </p>
        </motion.div>

        {/* Bottom Kasavu Border Separating Canopy From Ivory Silk */}
        <div className="kasavu-weave-bar absolute inset-x-0 bottom-0 h-2" />
      </div>

      {/* Open Illuminated Ivory Silk Letter Body (Unboxed Editorial Flow) */}
      <div className="relative z-10 mx-auto max-w-4xl px-5 pt-12 text-center sm:px-8 sm:pt-16">
        {/* Couple Names Flanked by Nilavilakku Oil Lamps */}
        <motion.div
          {...fadeUp(0.2)}
          className="flex items-center justify-center gap-4 sm:gap-12"
        >
          <div className="hidden sm:block">
            <NilavilakkuSVG className="h-32 w-22" glow={false} />
          </div>

          <div className="flex-1">
            <p className="maroon-foil-text font-cinzel text-3xl font-bold tracking-wide sm:text-5xl md:text-6xl">
              {config.groom.name}
            </p>

            <div className="my-2.5 flex items-center justify-center gap-4">
              <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold-600/75 sm:w-24" />
              <span className="font-cormorant text-3xl font-semibold italic text-gold-600 sm:text-4xl">
                &amp;
              </span>
              <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold-600/75 sm:w-24" />
            </div>

            <p className="maroon-foil-text font-cinzel text-3xl font-bold tracking-wide sm:text-5xl md:text-6xl">
              {config.bride.name}
            </p>
          </div>

          <div className="hidden sm:block">
            <NilavilakkuSVG className="h-32 w-22" glow={false} />
          </div>
        </motion.div>

        <OrnamentalDivider tone="maroon" className="my-8" />

        {/* Invitation Letter Prose */}
        <motion.div {...fadeUp(0.32)} className="mx-auto max-w-2xl space-y-4">
          <p className="font-cormorant text-xl font-semibold italic leading-relaxed text-maroon-800 sm:text-2xl">
            &ldquo;Two hearts, one beautiful journey, and a lifetime of togetherness.&rdquo;
          </p>
          <p className="font-cormorant text-lg leading-relaxed text-sandalwood-800 sm:text-xl">
            We cordially invite you to celebrate the auspicious occasion of our wedding and bless
            the couple with your presence.
          </p>
        </motion.div>

        {/* Horizontal Brass & Maroon Date Ribbon */}
        <motion.div
          {...fadeUp(0.44)}
          className="mx-auto mt-9 inline-flex flex-col items-center rounded-full border-2 border-gold-400 bg-gradient-to-r from-maroon-950 via-maroon-800 to-maroon-950 px-10 py-3.5 text-ivory-100 shadow-[0_14px_34px_rgba(45,4,13,0.22)]"
        >
          <div className="flex items-center gap-2 text-gold-200">
            <Calendar className="h-4 w-4" />
            <span className="gold-text-gradient font-cinzel text-lg font-bold tracking-widest sm:text-xl">
              Date: {config.date.display}
            </span>
          </div>
          <span className="mt-0.5 font-malayalam text-xs tracking-wider text-sandalwood-200">
            {config.date.dayOfWeek} &bull; {config.date.malayalamDay}
          </span>
        </motion.div>

        {/* Mobile Nilavilakku Pair */}
        <div className="mt-9 flex items-center justify-center gap-12 sm:hidden">
          <NilavilakkuSVG className="h-20 w-14" glow={false} />
          <NilavilakkuSVG className="h-20 w-14" glow={false} />
        </div>
      </div>
    </section>
  )
}
