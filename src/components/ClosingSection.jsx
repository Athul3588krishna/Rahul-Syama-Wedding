import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import NilavilakkuSVG from './Nilavilakku'
import { JasmineGarlandSVG, OrnamentalDivider } from './KeralaMotifs'
import { buildWhatsAppMessage } from '../config/weddingConfig'

export default function ClosingSection({ config, reducedMotion = false }) {
  const currentUrl = typeof window !== 'undefined' ? window.location.href : ''

  const whatsappUrl = useMemo(() => {
    const msg = buildWhatsAppMessage(config, currentUrl)
    return `https://wa.me/?text=${encodeURIComponent(msg)}`
  }, [config, currentUrl])

  return (
    <footer className="relative overflow-hidden border-t border-gold-400/35 bg-gradient-to-b from-maroon-900 via-maroon-950 to-black text-center text-ivory-100">
      {/* Traditional Kerala Floral Jasmine & Marigold Canopy */}
      <div className="pointer-events-none w-full opacity-95">
        <JasmineGarlandSVG className="h-14 w-full sm:h-16" />
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse at bottom center, rgba(212, 175, 55, 0.35), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 pb-16 pt-6 sm:px-6 sm:pb-20"
      >
        <div className="flex items-end justify-center gap-6 sm:gap-10">
          <NilavilakkuSVG className="h-20 w-14 opacity-90 sm:h-24 sm:w-16" />

          <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-full border border-gold-300/60 bg-maroon-950/90 p-1 shadow-[0_0_24px_rgba(212,175,55,0.3)] sm:h-20 sm:w-20">
            <img
              src="/assets/images/ganesha-blessing.jpg"
              alt="Lord Ganesha Blessing Emblem"
              loading="lazy"
              className="h-full w-full rounded-full object-cover"
            />
          </div>

          <NilavilakkuSVG className="h-20 w-14 opacity-90 sm:h-24 sm:w-16" />
        </div>

        <OrnamentalDivider className="my-6" />

        <p className="max-w-2xl font-cormorant text-xl italic leading-relaxed text-ivory-100 sm:text-2xl">
          &ldquo;Your gracious presence and blessings will make our special day even more
          memorable.&rdquo;
        </p>

        <div className="mt-6 space-y-1">
          <p className="font-cormorant text-lg tracking-wide text-sandalwood-200 sm:text-xl">
            With love and regards,
          </p>
          <p className="gold-text-gradient font-cinzel text-xl font-bold tracking-wider sm:text-2xl">
            The Families of Rahul &amp; Syama
          </p>
        </div>

        <p className="mt-3 font-malayalam text-sm text-gold-300/90 sm:text-base">
          സ്നേഹാദരങ്ങളോടെ, രാഹുലിന്റെയും ശ്യാമയുടെയും കുടുംബാംഗങ്ങൾ
        </p>

        {/* Graceful WhatsApp Invitation Share Button */}
        <div className="mt-8">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-sheen relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-gold-200 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 px-7 py-3 font-cinzel text-xs font-bold uppercase tracking-wider text-maroon-950 shadow-[0_10px_28px_rgba(212,175,55,0.35)] transition hover:scale-[1.03] hover:from-gold-100 hover:to-gold-300"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Share on WhatsApp</span>
          </a>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 font-cinzel text-xs uppercase tracking-[0.22em] text-gold-300/80">
          <span>{config.groom.name}</span>
          <span>&amp;</span>
          <span>{config.bride.name}</span>
          <span>&bull;</span>
          <span>{config.date.display}</span>
        </div>
      </motion.div>

      <div className="kasavu-weave-bar h-2 w-full" />
    </footer>
  )
}
