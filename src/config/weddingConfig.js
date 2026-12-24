/**
 * Wedding Invitation Data (Synced with Printed Card)
 * ---------------------------------------------------------------------------
 * Update images, muhurtham, venue details, or mapsQuery here.
 */

const BASE = import.meta.env.BASE_URL

export const WEDDING_CONFIG = {
  shivaParvatiCoverUrl: `${BASE}assets/images/shiva-parvati-cover.jpg`,
  ganeshaOmSealUrl: `${BASE}assets/images/ganesha-om-seal.png`,
  aquaWatercolorBgUrl: `${BASE}assets/images/aqua-watercolor-bg.jpg`,
  venueQrUrl: `${BASE}assets/images/venue-qr.png`,
  couplePhotoUrl: `${BASE}assets/images/couple-photo.jpg`,
  couplePhotoAlt: 'Rahul Krishna R and Syama V',
  saveTheDateImageUrl: `${BASE}assets/images/save-the-date.jpg`,
  saveTheDateImageAlt: 'Save the Date — January 24, 2027 — Rahul Krishna R and Syama V',

  groom: {
    name: 'Rahul Krishna R',
    shortName: 'Rahul',
    title: 'Groom',
    malayalamTitle: 'വരൻ',
    parentsLine1: 'Mr. Radhakrishnan Nair P. G &',
    parentsLine2: 'Mrs. Prameela Kumari R',
    addressLine1: 'Pattathil Krishnalayam, Ayamkudy (PO),',
    addressLine2: 'Kottayam – 686613, Ph: 9745922958',
  },
  bride: {
    name: 'Syama V',
    shortName: 'Syama',
    title: 'Bride',
    malayalamTitle: 'വധു',
    parentsLine1: 'D/o. Mr. Sasindran Vellannoor (Late)',
    parentsLine2: '& Mrs. Prasanna Unniyattil',
    addressLine1: 'Vellannoor House, Perumbillissery P.O,',
    addressLine2: 'Cherpu, Thrissur – 680561',
  },
  invitationMessage: {
    verticalNote: 'You are specially invited',
    cordialLine:
      'We cordially invite your esteemed presence with family on the auspicious occasion of the marriage of our son',
    sharingHappiness: 'Radhakrishnan Nair P. G, Prameela Kumari R, Athul Krishna R',
    closingNote: 'Presence is the only present',
  },
  date: {
    dayOfWeek: 'Sunday',
    dayNumber: '24',
    month: 'January',
    year: '2027',
    display: '24 January 2027',
    shortCardDisplay: '24 Jan 2027 Sunday',
    malayalamDay: 'ഞായറാഴ്ച',
    countdownTargetIso: '2027-01-24T10:30:00+05:30',
  },
  muhurtham: '10:30 am to 11:37 am',
  venueName: 'Thiruvullakavu Prasada Oottu Mandapam, Thiruvullakavu',
  venueShortLine1: 'Thiruvullakavu Prasada Oottu',
  venueShortLine2: 'Mandapam, Thiruvullakavu',
  venueAddress: 'Perumbillissery, Cherpu, Thrissur, Kerala 680561',
  mapsQuery:
    'Thiruvullakavu Prasada Oottu Mandapam, Thiruvullakkavu Ootupura, Cherpu, Thrissur, Kerala',
}

export const PLACEHOLDER_LABELS = {
  muhurtham: 'To Be Announced',
  venueName: 'To Be Announced',
  venueAddress: 'Venue Address — To Be Announced',
  mapsFallbackQuery: 'Kerala, India',
}

export function buildDirectionsUrl(config) {
  const rawQuery =
    config.mapsQuery?.trim() ||
    [config.venueName, config.venueAddress].filter((v) => v && v.trim()).join(', ') ||
    PLACEHOLDER_LABELS.mapsFallbackQuery

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(rawQuery)}`
}

export function buildMapEmbedUrl(config) {
  const rawQuery =
    config.mapsQuery?.trim() ||
    [config.venueName, config.venueAddress].filter((v) => v && v.trim()).join(', ') ||
    PLACEHOLDER_LABELS.mapsFallbackQuery

  const zoom =
    config.mapsQuery?.trim() || config.venueName?.trim() || config.venueAddress?.trim() ? 15 : 7

  return `https://maps.google.com/maps?q=${encodeURIComponent(rawQuery)}&t=&z=${zoom}&ie=UTF8&iwloc=&output=embed`
}
