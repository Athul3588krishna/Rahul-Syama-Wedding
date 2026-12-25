import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronDown,
  ChevronsDown,
  Clock,
  MapPin,
  RotateCcw,
} from 'lucide-react'
import { buildDirectionsUrl } from '../config/weddingConfig'
import { MiniGaneshaMark, PeacockMandalaSVG } from './MandalaArtwork'

function InvitationDetailsText({ config, compact = false }) {
  const directionsUrl = buildDirectionsUrl(config)

  return (
    <div
      className={`relative z-10 flex h-full flex-col items-center justify-center text-center text-[#071b26] ${
        compact ? 'px-5 py-7' : 'px-5 py-4 xl:px-7'
      }`}
    >
      <MiniGaneshaMark className={compact ? 'h-8 w-8' : 'h-7 w-7'} />

      {/* Groom's Parents & Address */}
      <div className={compact ? 'mt-2.5' : 'mt-1.5'}>
        <p className={`font-serif font-bold leading-tight text-[#071b26] ${compact ? 'text-[15px]' : 'text-[12.5px] xl:text-[14px]'}`}>
          {config.groom.parentsLine1}
        </p>
        <p className={`font-serif font-bold leading-tight text-[#071b26] ${compact ? 'text-[15px]' : 'text-[12.5px] xl:text-[14px]'}`}>
          {config.groom.parentsLine2}
        </p>
        <p className={`mt-0.5 font-serif font-semibold leading-snug text-[#0b2938] ${compact ? 'text-[13.5px]' : 'text-[11px] xl:text-[12px]'}`}>
          {config.groom.addressLine1}
          <br />
          {config.groom.addressLine2}
        </p>
      </div>

      {/* Formal Invite Prose */}
      <p
        className={`mx-auto max-w-[310px] font-serif italic leading-snug text-[#0b2938] ${
          compact ? 'mt-3.5 text-[14.5px]' : 'mt-2 text-[11.5px] xl:text-[12.5px]'
        }`}
      >
        {config.invitationMessage.cordialLine}
      </p>

      {/* Couple Names in Calligraphy Script */}
      <div className={compact ? 'my-3' : 'my-2'}>
        <h1
          className={`font-script leading-[1.08] text-[#05151e] ${
            compact ? 'text-[2.45rem]' : 'text-[2.15rem] xl:text-[2.5rem]'
          }`}
        >
          {config.groom.name}
        </h1>
        <p
          className={`font-script leading-none text-[#10394d] ${
            compact ? 'my-0.5 text-2xl' : 'my-0.5 text-xl'
          }`}
        >
          &amp;
        </p>
        <p
          className={`font-script leading-[1.08] text-[#05151e] ${
            compact ? 'text-[2.45rem]' : 'text-[2.15rem] xl:text-[2.5rem]'
          }`}
        >
          {config.bride.name}
        </p>
      </div>

      {/* Bride's Parents & Address */}
      <div>
        <p className={`font-serif font-bold leading-tight text-[#071b26] ${compact ? 'text-[14.5px]' : 'text-[12px] xl:text-[13.5px]'}`}>
          {config.bride.parentsLine1}
        </p>
        <p className={`font-serif font-bold leading-tight text-[#071b26] ${compact ? 'text-[14.5px]' : 'text-[12px] xl:text-[13.5px]'}`}>
          {config.bride.parentsLine2}
        </p>
        <p className={`mt-0.5 font-serif font-semibold leading-snug text-[#0b2938] ${compact ? 'text-[13.5px]' : 'text-[11px] xl:text-[12px]'}`}>
          {config.bride.addressLine1}
          <br />
          {config.bride.addressLine2}
        </p>
      </div>

      {/* Printed Card Dotted 3-Column Date / Venue / Muhurtham Block */}
      <div
        className={`grid w-full max-w-[390px] grid-cols-3 border-y border-dotted border-[#0b2938]/70 ${
          compact ? 'mt-4 py-2.5 sm:mt-5 sm:py-3' : 'mt-2.5 py-2'
        }`}
      >
        <div className="flex flex-col items-center justify-center px-1 sm:px-1.5">
          <span className={`font-serif font-bold text-[#071b26] ${compact ? 'text-xs sm:text-[13.5px]' : 'text-[11px] xl:text-[12px]'}`}>
            {config.date.dayOfWeek}
          </span>
          <div className="my-1 flex h-7 w-7 items-center justify-center rounded-md border-2 border-[#071b26] font-sans text-xs font-bold text-[#071b26] sm:h-8 sm:w-8 sm:text-sm">
            {config.date.dayNumber}
          </div>
          <span className={`font-serif font-bold leading-tight text-[#071b26] ${compact ? 'text-[11px] sm:text-[12.5px]' : 'text-[10.5px] xl:text-[11.5px]'}`}>
            {config.date.year}
            <br />
            {config.date.month}
          </span>
        </div>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col items-center justify-center border-x border-dotted border-[#0b2938]/70 px-1 text-[#071b26] transition hover:text-[#1b6d8f] sm:px-1.5"
          title="Open venue in Google Maps"
        >
          <span className={`font-serif font-bold ${compact ? 'text-xs sm:text-[13.5px]' : 'text-[11px] xl:text-[12px]'}`}>
            Venue
          </span>
          <MapPin className="my-1 h-4 w-4 text-[#071b26] transition group-hover:scale-110 sm:h-5 sm:w-5" strokeWidth={2} />
          <span className={`font-serif font-bold leading-tight ${compact ? 'text-[10px] sm:text-[11.5px]' : 'text-[10px] xl:text-[11px]'}`}>
            {config.venueShortLine1}
            <br />
            {config.venueShortLine2}
          </span>
        </a>

        <div className="flex flex-col items-center justify-center px-1 sm:px-1.5">
          <span className={`font-serif font-bold text-[#071b26] ${compact ? 'text-xs sm:text-[13.5px]' : 'text-[11px] xl:text-[12px]'}`}>
            Muhurtham
          </span>
          <Clock className="my-1 h-4 w-4 text-[#071b26] sm:h-5 sm:w-5" strokeWidth={2} />
          <span className={`font-serif font-bold leading-tight text-[#071b26] ${compact ? 'text-[10.5px] sm:text-[12.5px]' : 'text-[10.5px] xl:text-[11.5px]'}`}>
            10:30 am
            <br />
            to
            <br />
            11:37 am
          </span>
        </div>
      </div>

      {/* Sharing Happiness & Closing Line */}
      <div className={compact ? 'mt-4' : 'mt-2.5'}>
        <p className={`font-serif font-semibold text-[#0b2938] ${compact ? 'text-[13px]' : 'text-[10.5px] xl:text-[11px]'}`}>
          Sharing happiness :
        </p>
        <p className={`font-serif font-bold leading-snug text-[#071b26] ${compact ? 'text-[13px]' : 'text-[10.5px] xl:text-[11px]'}`}>
          {config.invitationMessage.sharingHappiness}
        </p>
        <p className={`font-script text-[#071b26] ${compact ? 'mt-2 text-2xl' : 'mt-1.5 text-[1.45rem]'}`}>
          {config.invitationMessage.closingNote}
        </p>
      </div>
    </div>
  )
}

export default function PrintedCardExperience({
  config,
  isOpen,
  onOpen,
  onClose,
  reducedMotion = false,
}) {
  const directionsUrl = buildDirectionsUrl(config)
  const slideTransition = {
    duration: reducedMotion ? 0.2 : 1.35,
    ease: [0.22, 1, 0.36, 1],
  }

  return (
    <section
      id="invitation"
      className="kailasa-stage relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-3 py-8 text-aqua-50 sm:px-6 sm:py-12"
      aria-label="Interactive Wedding Invitation Card"
    >
      {/* Subtle Background Mandala Silhouette Behind Stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
      >
        <PeacockMandalaSVG
          strokeColor="#cde7ef"
          accentColor="#f6d881"
          spin={!reducedMotion}
          className="h-[520px] w-[520px] sm:h-[680px] sm:w-[680px] lg:h-[820px] lg:w-[820px]"
        />
      </div>

      {/* Crisp Top Invocation Label */}
      <p className="relative z-20 mb-4 px-2 text-center font-malayalam text-xs font-medium leading-relaxed text-aqua-50 sm:mb-6 sm:text-sm md:text-base">
        ഓം ശ്രീ ഗണേശായ നമഃ &bull; <span className="font-serif tracking-wide">Rahul Krishna R &amp; Syama V</span>
      </p>

      {/* ====================================================================
          DESKTOP / TABLET: 1:1 LIVE HORIZONTAL SLIDING PRINTED CARD
          ==================================================================== */}
      <div className="relative z-20 hidden w-full max-w-[1160px] lg:block">
        <div className="relative min-h-[550px] w-full lg:aspect-[1160/590] xl:min-h-[590px]">
          {/* WING 1 (Center Panel): Cleanly separated mandala | vertical note | invitation text */}
          <motion.div
            initial={false}
            animate={{
              clipPath: isOpen ? 'inset(0 0% 0 0%)' : 'inset(0 50% 0 50%)',
              opacity: isOpen ? 1 : 0,
            }}
            transition={slideTransition}
            className="aqua-card-paper absolute inset-y-0 left-[26.5%] z-10 w-[50%] overflow-hidden shadow-card"
          >
            {/* Left Peacock Mandala tucked strictly in left edge — NEVER behind text! */}
            <PeacockMandalaSVG
              className="pointer-events-none absolute -left-[178px] top-1/2 h-[290px] w-[290px] -translate-y-1/2 opacity-80 xl:-left-[182px] xl:h-[310px] xl:w-[310px]"
              strokeColor="#0b2938"
              accentColor="#16516b"
            />

            {/* Soft clean ice-blue paper wash behind all invitation typography */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-[22%] right-0 bg-gradient-to-r from-[#d4ecf3]/85 via-[#e3f3f8]/95 to-[#d4ecf3]/85"
            />

            {/* Vertical Script Gutter placed cleanly BETWEEN mandala and text */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 left-[23.5%] top-10 z-10 flex flex-col items-center justify-center xl:left-[25.5%]"
            >
              <span className="h-12 w-px bg-[#0b2938]/55 xl:h-14" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#0b2938]/80" />
              <span className="vertical-invite-note my-2 font-script text-[16px] leading-none text-[#071b26] xl:text-[18px]">
                {config.invitationMessage.verticalNote}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#0b2938]/80" />
              <span className="h-12 w-px bg-[#0b2938]/55 xl:h-14" />
            </div>

            <div className="relative z-10 h-full w-full pl-[28%] xl:pl-[31%]">
              <InvitationDetailsText config={config} />
            </div>
          </motion.div>

          {/* WING 2 (Right Panel): Mandalas framed HIGHER so QR + Venue + Date sit on clear aqua */}
          <motion.div
            initial={false}
            animate={{
              x: isOpen ? '0%' : '-97%',
            }}
            transition={slideTransition}
            onClick={() => !isOpen && onOpen()}
            role={!isOpen ? 'button' : undefined}
            tabIndex={!isOpen ? 0 : undefined}
            onKeyDown={(e) => {
              if (!isOpen && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault()
                onOpen()
              }
            }}
            aria-label={!isOpen ? 'Pull card open to view wedding invitation' : undefined}
            className={`aqua-card-paper absolute inset-y-0 left-[76%] z-20 flex w-[24%] flex-col items-center justify-end overflow-hidden pb-6 pt-6 shadow-card ${
              !isOpen ? 'cursor-pointer' : ''
            }`}
          >
            {/* Left Mandala Half (visible right beside Ganesha Seal when CLOSED — positioned HIGHER!) */}
            <motion.div
              initial={false}
              animate={{ opacity: isOpen ? 0 : 0.9 }}
              transition={{ duration: 0.45 }}
              className="pointer-events-none absolute -left-[145px] top-[34%] -translate-y-1/2"
              aria-hidden="true"
            >
              <PeacockMandalaSVG
                className="h-[290px] w-[290px]"
                strokeColor="#0b2938"
                accentColor="#16516b"
              />
            </motion.div>

            {/* Right Edge Peacock Mandala (positioned HIGHER so bottom text is 100% clear!) */}
            <PeacockMandalaSVG
              className="pointer-events-none absolute -right-[138px] top-[33%] h-[280px] w-[280px] -translate-y-1/2 opacity-90"
              strokeColor="#0b2938"
              accentColor="#16516b"
            />

            {/* Subtle Fold Crease Shadow When Closed */}
            {!isOpen && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-peacock-950/30 to-transparent"
              />
            )}

            {/* Soft clean background behind QR panel text */}
            <div className="relative z-10 mx-3 flex flex-col items-center rounded-xl bg-[#e6f4f8]/95 px-4 py-3 text-center text-[#071b26] shadow-sm ring-1 ring-[#0b2938]/20">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                title="Scan or click to open Thiruvullakavu Mandapam in Google Maps"
                className="rounded bg-white p-1.5 shadow-sm ring-1 ring-[#0b2938]/25 transition hover:scale-105"
              >
                <img
                  src={config.venueQrUrl}
                  alt="QR code for Thiruvullakavu Prasada Oottu Mandapam location"
                  className="h-[74px] w-[74px] object-contain xl:h-[82px] xl:w-[82px]"
                />
              </a>

              <p className="mt-2 font-serif text-[11.5px] font-bold leading-tight text-[#071b26] xl:text-[12.5px]">
                {config.venueShortLine1}
                <br />
                {config.venueShortLine2}
              </p>

              <div className="mt-2 border-y border-[#071b26]/80 px-2.5 py-0.5 font-serif text-[12px] font-bold tracking-wide text-[#071b26] xl:text-[13px]">
                {config.date.shortCardDisplay}
              </div>
            </div>
          </motion.div>

          {/* WING 3 (Left Front Cover): Shiva–Parvati & Nandi Painting + Ganesha-Om Seal */}
          <motion.div
            initial={false}
            animate={{
              x: isOpen ? '0%' : '90%',
            }}
            transition={slideTransition}
            onClick={() => !isOpen && onOpen()}
            role={!isOpen ? 'button' : undefined}
            tabIndex={!isOpen ? 0 : undefined}
            onKeyDown={(e) => {
              if (!isOpen && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault()
                onOpen()
              }
            }}
            aria-label={!isOpen ? 'Tap Ganesha seal to slide open wedding card' : undefined}
            className={`absolute inset-y-0 left-0 z-30 w-[27%] shadow-card ${
              !isOpen ? 'cursor-pointer' : ''
            }`}
          >
            <div className="relative h-full w-full overflow-hidden bg-peacock-950">
              <img
                src={config.shivaParvatiCoverUrl}
                alt="Lord Shiva and Goddess Parvati with Nandi"
                className="h-full w-full object-cover object-center"
              />

              {/* Solid valid dark water vignette so white script pops sharply */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-peacock-950/95 via-peacock-950/60 to-transparent"
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-5 text-center">
                <p
                  className="font-script text-[2.2rem] leading-[1.02] text-white xl:text-[2.45rem]"
                  style={{ textShadow: '0 2px 10px rgba(7, 27, 38, 0.9)' }}
                >
                  {config.groom.shortName}{' '}
                  <span className="text-[1.6rem] text-foil-100">&amp;</span>
                  <br />
                  {config.bride.shortName}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-px bg-foil-200/50"
              />
            </div>

            {/* Transparent Die-Cut Scalloped Ganesha–Om Seal */}
            <div className="absolute right-0 top-1/2 z-40 h-[126px] w-[126px] -translate-y-1/2 translate-x-1/2 xl:h-[144px] xl:w-[144px]">
              {!isOpen && !reducedMotion && (
                <span
                  aria-hidden="true"
                  className="animate-pull-glow pointer-events-none absolute -inset-2 rounded-full border-2 border-foil-200/75"
                />
              )}
              <motion.img
                src={config.ganeshaOmSealUrl}
                alt="Lord Ganesha Om Gold Medallion"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="h-full w-full object-contain drop-shadow-[0_8px_18px_rgba(7,27,38,0.65)]"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* ====================================================================
          MOBILE / TABLET (<lg): TOUCH-FRIENDLY SLIDE-OUT CARD EXPERIENCE
          ==================================================================== */}
      <div className="relative z-20 w-full max-w-[360px] sm:max-w-[460px] md:max-w-[520px] lg:hidden">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="mobile-cover"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -48, scale: 0.96 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              onClick={onOpen}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onOpen()
                }
              }}
              className="relative mx-auto cursor-pointer pr-8 sm:pr-12"
            >
              {/* Peeking Right Ice-Blue Mandala Wing */}
              <div className="aqua-card-paper absolute bottom-3 right-0 top-3 w-[44%] overflow-hidden rounded-r-md shadow-card">
                <PeacockMandalaSVG
                  className="pointer-events-none absolute -right-[92px] top-[34%] h-[220px] w-[220px] -translate-y-1/2 opacity-85"
                  strokeColor="#0b2938"
                  accentColor="#16516b"
                />
                <div className="absolute bottom-3 right-1.5 flex flex-col items-center rounded bg-[#e6f4f8]/90 px-1.5 py-1.5 text-center text-[#071b26]">
                  <img
                    src={config.venueQrUrl}
                    alt="Venue location QR code"
                    className="h-11 w-11 rounded bg-white p-0.5"
                  />
                  <span className="mt-1 font-serif text-[9px] font-bold leading-tight text-[#071b26]">
                    24 Jan 2027
                    <br />
                    Sunday
                  </span>
                </div>
              </div>

              {/* Front Shiva–Parvati Cover */}
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-sm bg-peacock-950 shadow-card">
                <img
                  src={config.shivaParvatiCoverUrl}
                  alt="Lord Shiva and Goddess Parvati with Nandi"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-peacock-950/95 via-peacock-950/60 to-transparent"
                />
                <p
                  className="pointer-events-none absolute inset-x-0 bottom-5 text-center font-script text-3xl leading-[1.04] text-white sm:bottom-6 sm:text-4xl"
                  style={{ textShadow: '0 2px 10px rgba(7, 27, 38, 0.9)' }}
                >
                  {config.groom.shortName} <span className="text-2xl text-foil-100 sm:text-3xl">&amp;</span>
                  <br />
                  {config.bride.shortName}
                </p>
              </div>

              {/* Die-Cut Ganesha–Om Seal */}
              <div className="absolute right-0.5 top-1/2 z-30 h-20 w-20 -translate-y-1/2 sm:right-1 sm:h-24 sm:w-24">
                {!reducedMotion && (
                  <span
                    aria-hidden="true"
                    className="animate-pull-glow pointer-events-none absolute -inset-1.5 rounded-full border-2 border-foil-200/75"
                  />
                )}
                <img
                  src={config.ganeshaOmSealUrl}
                  alt="Lord Ganesha Om Gold Medallion"
                  className="h-full w-full object-contain drop-shadow-[0_8px_16px_rgba(7,27,38,0.65)]"
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="mobile-open"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 36 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="aqua-card-paper relative overflow-hidden rounded-md border border-aqua-300/70 shadow-card"
            >
              {/* Soft faded mandala corners behind frosted text panel */}
              <PeacockMandalaSVG
                className="pointer-events-none absolute -left-24 -top-24 h-52 w-52 opacity-20"
                strokeColor="#0b2938"
                accentColor="#16516b"
              />
              <PeacockMandalaSVG
                className="pointer-events-none absolute -bottom-24 -right-24 h-52 w-52 opacity-20"
                strokeColor="#0b2938"
                accentColor="#16516b"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#e6f4f8]/65"
              />

              <InvitationDetailsText config={config} compact />

              <div className="relative z-10 flex flex-col items-center border-t border-dotted border-[#0b2938]/55 px-5 pb-6 pt-4 text-center text-[#071b26]">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded bg-white p-1.5 shadow-sm ring-1 ring-[#0b2938]/25"
                >
                  <img
                    src={config.venueQrUrl}
                    alt="QR code for venue location"
                    className="h-16 w-16 object-contain"
                  />
                </a>
                <p className="mt-2 font-serif text-xs font-bold text-[#071b26]">
                  {config.venueName}
                </p>
                <span className="mt-1 border-y border-[#071b26]/80 px-3 py-0.5 font-serif text-xs font-bold text-[#071b26]">
                  {config.date.shortCardDisplay}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Interactive Controls Below Card */}
      <div className="relative z-20 mt-8 flex flex-wrap items-center justify-center gap-4">
        {!isOpen ? (
          <button
            type="button"
            onClick={onOpen}
            className="btn-foil-sheen relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-foil-200 bg-gradient-to-r from-foil-400 via-foil-200 to-foil-400 px-8 py-3 font-cinzel text-xs font-bold uppercase tracking-[0.18em] text-[#071b26] shadow-seal transition hover:scale-[1.04] active:scale-[0.98]"
          >
            <span>Open Wedding Card</span>
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-full border border-aqua-200/75 bg-peacock-900/90 px-5 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-aqua-50 transition hover:border-foil-200 hover:text-foil-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Opening</span>
            </button>

            <a
              href="#couple"
              className="btn-foil-sheen relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-foil-200 bg-gradient-to-r from-foil-400 via-foil-200 to-foil-400 px-6 py-2.5 font-cinzel text-[11px] font-bold uppercase tracking-[0.18em] text-[#071b26] shadow-seal transition hover:scale-[1.04]"
            >
              <span>Photos &amp; Venue</span>
              <ChevronDown className="h-4 w-4" />
            </a>
          </>
        )}
      </div>

      {/* Animated Move-Down Symbol After Card Opens */}
      <AnimatePresence>
        {isOpen && (
          <motion.a
            href="#couple"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{
              duration: reducedMotion ? 0.15 : 0.6,
              delay: reducedMotion ? 0 : 0.75,
            }}
            aria-label="Move down to Bride and Groom section"
            title="Move down"
            className="group relative z-20 mt-6 flex flex-col items-center gap-1.5 text-foil-200/90 transition hover:text-foil-100"
          >
            <motion.span
              animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
              }
              className="flex h-10 w-10 items-center justify-center rounded-full border border-foil-200/50 bg-peacock-900/75 shadow-seal backdrop-blur-sm transition group-hover:border-foil-200 group-hover:bg-peacock-900"
            >
              <ChevronsDown className="h-5 w-5" strokeWidth={2} />
            </motion.span>
          </motion.a>
        )}
      </AnimatePresence>
    </section>
  )
}
