import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin } from 'lucide-react'
import { PLACEHOLDER_LABELS } from '../config/weddingConfig'
import {
  JasmineGarlandSVG,
  MuralCorners,
  OrnamentalDivider,
  TempleBellSVG,
} from './KeralaMotifs'

function ScrollColumn({ icon: Icon, label, value, isPlaceholder }) {
  return (
    <div className="flex flex-col items-center px-5 py-6 text-center sm:px-6 sm:py-4">
      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/70 bg-maroon-900 text-gold-200 shadow-md">
        <Icon className="h-5 w-5" />
      </div>

      <span className="mt-3 font-cinzel text-xs font-bold uppercase tracking-[0.22em] text-maroon-800">
        {label}
      </span>

      <p
        className={`mt-2 font-cormorant text-lg font-semibold leading-snug sm:text-xl ${
          isPlaceholder ? 'italic text-sandalwood-700' : 'text-maroon-950'
        }`}
      >
        {value}
      </p>
    </div>
  )
}

export default function CeremonyDetails({ config, reducedMotion = false }) {
  const muhurthamSet = Boolean(config.muhurtham && config.muhurtham.trim())
  const venueSet = Boolean(config.venueName && config.venueName.trim())

  return (
    <section
      id="ceremony"
      className="relative overflow-hidden border-y border-gold-400/45 bg-maroon-950 px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Full-Bleed Kerala Temple Architecture Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/assets/images/kerala-temple-backdrop.jpg"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-40"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(32,4,9,0.85) 0%, rgba(45,6,14,0.72) 50%, rgba(24,2,6,0.92) 100%)',
          }}
        />
      </div>

      {/* Hanging Temple Bells & Jasmine Canopy */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10">
        <JasmineGarlandSVG className="h-12 w-full sm:h-16" />
        <div className="mx-auto flex max-w-5xl justify-between px-4 sm:px-12">
          <TempleBellSVG className="-mt-3 hidden h-16 w-9 opacity-90 sm:block" delay="0.3s" />
          <TempleBellSVG className="-mt-3 hidden h-16 w-9 opacity-90 sm:block" delay="1.5s" />
        </div>
      </div>

      {/* Sculpted Ivory-Sandalwood Thaliyola Parchment Scroll */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="thaliyola-scroll relative z-20 mx-auto mt-4 max-w-4xl overflow-hidden rounded-2xl border-2 border-gold-400/80 bg-gradient-to-b from-ivory-50 via-ivory-100 to-sandalwood-100 text-maroon-900"
      >
        {/* Top & Bottom Rolled Kasavu Scroll Trim */}
        <div className="kasavu-weave-bar h-2.5 w-full" />
        <MuralCorners tone="maroon" />

        <div className="px-5 py-9 text-center sm:px-10 sm:py-12">
          <p className="font-malayalam text-sm font-medium text-sandalwood-700 sm:text-base">
            ശുഭ മുഹൂർത്തം
          </p>
          <h2 className="maroon-foil-text mt-1 font-cinzel text-2xl font-bold tracking-wider sm:text-4xl">
            Wedding Ceremony Details
          </h2>

          <OrnamentalDivider tone="maroon" className="my-5" />

          {/* Single Unified Scroll Columns with Golden Hairline Dividers */}
          <div className="mt-6 grid divide-y divide-gold-500/35 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <ScrollColumn
              icon={Calendar}
              label="Wedding Date"
              value={`${config.date.display} (${config.date.dayOfWeek})`}
              isPlaceholder={false}
            />

            <ScrollColumn
              icon={Clock}
              label="Muhurtham"
              value={muhurthamSet ? config.muhurtham : PLACEHOLDER_LABELS.muhurtham}
              isPlaceholder={!muhurthamSet}
            />

            <ScrollColumn
              icon={MapPin}
              label="Venue"
              value={venueSet ? config.venueName : PLACEHOLDER_LABELS.venueName}
              isPlaceholder={!venueSet}
            />
          </div>
        </div>

        <div className="kasavu-weave-bar h-2.5 w-full" />
      </motion.div>
    </section>
  )
}
