import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, MapPin, Navigation } from 'lucide-react'
import {
  PLACEHOLDER_LABELS,
  buildDirectionsUrl,
  buildMapEmbedUrl,
} from '../config/weddingConfig'
import { PeacockMandalaSVG } from './MandalaArtwork'

export default function WeddingVenue({ config, reducedMotion = false }) {
  const venueSet = Boolean(config.venueName && config.venueName.trim())
  const addressSet = Boolean(config.venueAddress && config.venueAddress.trim())
  const embedUrl = buildMapEmbedUrl(config)
  const directionsUrl = buildDirectionsUrl(config)

  return (
    <section
      id="venue"
      className="aqua-section-canvas relative overflow-hidden px-5 py-20 text-peacock-950 sm:px-8 sm:py-24"
    >
      <PeacockMandalaSVG
        className="pointer-events-none absolute -right-36 top-12 h-72 w-72 opacity-[0.12]"
        strokeColor="#0b2938"
        accentColor="#1b6d8f"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="font-malayalam text-sm font-semibold text-[#0b2938]">
            വിവാഹ വേദി
          </p>
          <h2 className="mt-1 font-script text-4xl text-[#071b26] sm:text-5xl lg:text-6xl">
            Wedding Venue
          </h2>
          <div className="mx-auto mt-3 flex items-center justify-center gap-3">
            <span className="h-px w-16 bg-peacock-900/40" />
            <span className="h-1.5 w-1.5 rotate-45 bg-foil-400" />
            <span className="h-px w-16 bg-peacock-900/40" />
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="mt-10 overflow-hidden rounded-2xl border-2 border-peacock-900/80 bg-peacock-950 shadow-card"
        >
          {/* Midnight Peacock-Navy Header Bar with QR + Directions */}
          <div className="flex flex-col items-center justify-between gap-5 border-b border-foil-300/40 bg-peacock-900 px-6 py-6 text-center text-aqua-50 sm:flex-row sm:px-8 sm:text-left">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-foil-200/80 bg-peacock-800 text-foil-100">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-cinzel text-base font-bold tracking-wide text-foil-100 sm:text-lg">
                  {venueSet ? config.venueName : PLACEHOLDER_LABELS.venueName}
                </h3>
                <p className="mt-0.5 font-serif text-base text-aqua-100 sm:text-lg">
                  {addressSet ? config.venueAddress : PLACEHOLDER_LABELS.venueAddress}
                </p>
              </div>
            </div>

            <div className="flex w-full shrink-0 items-center justify-center gap-4 sm:w-auto">
              {config.venueQrUrl && (
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Scan for venue location"
                  className="hidden rounded bg-aqua-50 p-1 shadow sm:block"
                >
                  <img
                    src={config.venueQrUrl}
                    alt="Venue location QR code"
                    className="h-12 w-12 object-contain"
                  />
                </a>
              )}

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-foil-sheen relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full border border-foil-200 bg-gradient-to-r from-foil-400 via-foil-200 to-foil-400 px-6 py-2.5 font-cinzel text-xs font-bold uppercase tracking-wider text-peacock-950 shadow-lg transition hover:scale-[1.04] sm:w-auto"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>
            </div>
          </div>

          <iframe
            title={venueSet ? `${config.venueName} Google Map` : 'Wedding Venue Map'}
            src={embedUrl}
            className="block h-64 w-full border-0 sm:h-80 md:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </motion.div>
      </div>
    </section>
  )
}
