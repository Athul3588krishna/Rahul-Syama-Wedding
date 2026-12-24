import React from 'react'
import { motion } from 'framer-motion'
import { PeacockMandalaSVG } from './MandalaArtwork'

export default function ClosingSection({ config, reducedMotion = false }) {
  return (
    <footer className="kailasa-stage relative overflow-hidden border-t border-foil-300/45 px-5 py-16 text-center text-aqua-50 sm:px-8 sm:py-20">
      {/* Subtle Background Mandala */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
      >
        <PeacockMandalaSVG
          strokeColor="#cde7ef"
          accentColor="#f6d881"
          spin={!reducedMotion}
          className="h-[460px] w-[460px]"
        />
      </div>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
        className="relative z-10 mx-auto flex max-w-2xl flex-col items-center"
      >
        <img
          src={config.ganeshaOmSealUrl}
          alt="Lord Ganesha Om Gold Medallion"
          loading="lazy"
          className="h-28 w-28 object-contain drop-shadow-[0_10px_22px_rgba(7,27,38,0.65)] sm:h-32 sm:w-32"
        />

        <p className="mt-6 font-script text-4xl text-foil-100 sm:text-5xl md:text-6xl">
          {config.invitationMessage.closingNote}
        </p>

        <div className="my-5 flex items-center justify-center gap-3">
          <span className="h-px w-14 bg-foil-300/55" />
          <span className="h-1.5 w-1.5 rotate-45 bg-foil-200" />
          <span className="h-px w-14 bg-foil-300/55" />
        </div>

        <p className="font-serif text-lg italic text-aqua-100 sm:text-xl">
          Sharing happiness
        </p>
        <p className="mt-1 font-serif text-lg font-semibold text-white sm:text-xl">
          {config.invitationMessage.sharingHappiness}
        </p>
        <p className="mt-3 font-malayalam text-sm text-aqua-100">
          സ്നേഹാദരങ്ങളോടെ, രാഹുലിന്റെയും ശ്യാമയുടെയും കുടുംബാംഗങ്ങൾ
        </p>

        <div className="mt-8 border-y border-dotted border-aqua-300/45 px-4 py-2 font-cinzel text-[11px] uppercase tracking-[0.18em] text-foil-100 sm:px-6 sm:text-xs sm:tracking-[0.22em]">
          {config.groom.name} &amp; {config.bride.name} &bull; {config.date.display}
        </div>
      </motion.div>
    </footer>
  )
}
