import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, MapPin, Navigation } from 'lucide-react'
import {
  PLACEHOLDER_LABELS,
  buildDirectionsUrl,
  buildMapEmbedUrl,
} from '../config/weddingConfig'
import { OrnamentalDivider } from './KeralaMotifs'

export default function WeddingVenue({ config, reducedMotion = false }) {
  const venueSet = Boolean(config.venueName && config.venueName.trim())
  const addressSet = Boolean(config.venueAddress && config.venueAddress.trim())

  const embedUrl = buildMapEmbedUrl(config)
  const directionsUrl = buildDirectionsUrl(config)

  return (
    <section
      id="venue"
      className="royal-silk-canvas px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="font-malayalam text-sm font-medium text-sandalwood-700 sm:text-base">
            വിവാഹ വേദി
          </p>
          <h2 className="maroon-foil-text mt-1 font-cinzel text-2xl font-bold tracking-wider sm:text-4xl">
            Wedding Venue
          </h2>
          <OrnamentalDivider tone="maroon" className="my-5" />
        </motion.div>

        {/* Panoramic Map Showcase with Overlapping Maroon-Gold Venue Strip */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="mt-8 overflow-hidden rounded-2xl border-2 border-gold-500/70 bg-maroon-950 shadow-[0_24px_60px_rgba(45,4,13,0.22)]"
        >
          {/* Top Maroon & Gold Venue Banner */}
          <div className="flex flex-col items-center justify-between gap-4 border-b border-gold-400/40 bg-gradient-to-r from-maroon-950 via-maroon-900 to-maroon-950 px-6 py-5 text-center text-ivory-100 sm:flex-row sm:text-left">
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-300/70 bg-maroon-950 text-gold-300">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3
                  className={`font-cinzel text-lg font-bold sm:text-xl ${
                    venueSet ? 'text-gold-100' : 'italic text-sandalwood-200'
                  }`}
                >
                  {venueSet ? config.venueName : PLACEHOLDER_LABELS.venueName}
                </h3>
                <p
                  className={`font-cormorant text-base sm:text-lg ${
                    addressSet ? 'text-ivory-200' : 'italic text-sandalwood-200/85'
                  }`}
                >
                  {addressSet ? config.venueAddress : PLACEHOLDER_LABELS.venueAddress}
                </p>
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-sheen relative inline-flex shrink-0 items-center gap-2 overflow-hidden rounded-full border border-gold-200 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 px-6 py-2.5 font-cinzel text-xs font-bold uppercase tracking-wider text-maroon-950 shadow-lg transition hover:scale-[1.03]"
            >
              <Navigation className="h-3.5 w-3.5" />
              <span>Get Directions</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
          </div>

          {/* Full-Width Panoramic Map */}
          <iframe
            title={venueSet ? `${config.venueName} Google Map` : 'Wedding Venue Map'}
            src={embedUrl}
            className="h-72 w-full border-0 sm:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </motion.div>
      </div>
    </section>
  )
}
