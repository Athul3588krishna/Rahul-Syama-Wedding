/**
 * Wedding Invitation Data (Code-Only Editing)
 * ---------------------------------------------------------------------------
 * Update couplePhotoUrl, muhurtham, venueName, venueAddress, or mapsQuery here.
 */

export const WEDDING_CONFIG = {
  couplePhotoUrl: '/assets/images/couple-photo.jpg',
  couplePhotoAlt: 'Rahul Krishna R and Syama V',
  coupleVideoUrl: '/assets/video/couple-video.mp4',
  groom: {
    name: 'Rahul Krishna R',
    title: 'Groom',
    malayalamTitle: 'വരൻ',
  },
  bride: {
    name: 'Syama V',
    title: 'Bride',
    malayalamTitle: 'വധു',
  },
  date: {
    display: '24 January 2027',
    dayOfWeek: 'Sunday',
    malayalamDay: 'ഞായറാഴ്ച',
    countdownTargetIso: '2027-01-24T00:00:00+05:30',
  },
  // Code-only placeholders — fill when finalized
  muhurtham: '',
  venueName: 'Thiruvullakavu Prasada Oottu Mandapam (Thiruvullakkavu Ootupura)',
  venueAddress: 'Perumbillissery, Cherpu, Thrissur, Kerala 680561',
  mapsQuery: 'Thiruvullakavu Prasada Oottu Mandapam, Thiruvullakkavu Ootupura, Cherpu, Thrissur, Kerala',
  shareUrl: '',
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

export function buildWhatsAppMessage(config, currentUrl) {
  const url = config.shareUrl?.trim() || currentUrl || ''
  const muhurthamLine = config.muhurtham?.trim()
    ? `\nMuhurtham: ${config.muhurtham.trim()}`
    : ''
  const venueLine = config.venueName?.trim()
    ? `\nVenue: ${config.venueName.trim()}${
        config.venueAddress?.trim() ? `, ${config.venueAddress.trim()}` : ''
      }`
    : ''

  return [
    '✨ With the Divine Blessings of Lord Ganesha ✨',
    '',
    `You are cordially invited to the Kerala Hindu Wedding of *${config.groom.name}* & *${config.bride.name}*`,
    '',
    `📅 Date: ${config.date.display}${muhurthamLine}${venueLine}`,
    '',
    'Two hearts, one beautiful journey, and a lifetime of togetherness.',
    url ? `\nInvitation Link:\n${url}` : '',
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n')
}
