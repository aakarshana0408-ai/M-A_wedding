// All times include the explicit Indian Standard Time offset.
// Replace public assets here; no personal photos or licensed music are assumed.
export const wedding = {
  site: {
    url: 'https://murali-archana.vercel.app/',
    title: 'Murali krishnan & Archana | Wedding Invitation · 07 & 08 February 2027',
    description: 'Together with our families, we cordially invite you to celebrate our reception on 7 February and wedding on 8 February 2027 at SSKR Thirumana Mahal, Omalur, Salem, Tamil Nadu.',
  },
  couple: { groom: 'Murali krishnan', bride: 'Archana', initials: 'M & A' },
  groom: {
    name: 'Murali krishnan',
    qualification: 'B.E.',
    employer: 'Deloitte',
    workLocation: 'Bangalore',
    parents: ['V. Gnanavel', 'S. Usharani'],
    hometown: 'Salem',
  },
  bride: {
    name: 'J. Archana',
    qualification: 'B.Sc., MBA.',
    employer: 'L&T Finance',
    workLocation: 'Coimbatore',
    parents: ['T. Jaysankar', 'J. Jaya'],
    hometown: 'Coimbatore',
  },
  date: '2027-02-08T06:00:00+05:30',
  timezone: 'Asia/Kolkata',
  dateLabel: '08 February 2027',
  dateNumeric: '08.02.2027',
  celebrationDateLabel: '7 & 8 February 2027',
  familyOrigins: 'Salem · Coimbatore',
  venue: {
    name: 'SSKR Thirumana Mahal',
    locality: 'Velagoundan Pudhur, Omalur',
    road: 'Omalur to Tharamangalam Main Road',
    displayLocation: 'Omalur, Tamil Nadu',
    addressLines: ['Velagoundan Pudhur, Omalur,', 'Omalur–Tharamangalam Main Road,', 'Salem, Tamil Nadu.'],
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=SSKR+Thirumana+Mahal+Velagoundan+Pudhur+Omalur',
  },
  messages: {
    invitation: 'Together with our families, we cordially invite you to celebrate our wedding and bless us as we begin our beautiful journey together.',
    closing: 'Your presence and blessings will make our special day even more memorable.',
    lookingForward: 'We look forward to celebrating with you.',
    compliments: 'With best compliments from friends and relatives.',
    share: `Together with our families, we warmly invite you to celebrate the wedding of Murali krishnan & Archana.

Reception: 07 February 2027
6:00 PM – 9:00 PM IST

Wedding: 08 February 2027
6:00 AM – 7:00 AM IST

Venue: SSKR Thirumana Mahal, Omalur, Salem, Tamil Nadu.

Your presence and blessings would make our celebration even more special.`,
  },
  theme: {
    maroon: '#641E2B', gold: '#C5A059', ivory: '#FFF8E7',
    green: '#234D36', beige: '#E8D6B8', brown: '#3D2417',
  },
  assets: {
    couple: '/illustrations/wedding-couple.svg',
    temple: '/illustrations/temple.svg',
    blessings: '/illustrations/blessings.svg',
    kolam: '/decorations/kolam.svg',
    thoranam: '/decorations/thoranam.svg',
    groomPortrait: null,
    bridePortrait: null,
    preview: '/images/wedding-preview-v2.jpg',
  },
  // The reference-inspired opening has its own palette; the other sections keep theirs.
  hero: {
    assets: {
      jasmine: '/images/hero/jasmine-corner.webp',
      botanicals: '/images/hero/botanical-corner.webp',
      couple: '/images/hero/couple-rear.webp',
      monogramFrame: '/images/hero/monogram-frame-v2.webp',
      background: '/images/hero/wedding-background-v2.webp',
    },
    colors: {
      ivory: '#FFF3E3', cream: '#FDF6EC', maroon: '#8B1019',
      gold: '#C99129', highlight: '#E9BD65', brown: '#75451F',
      green: '#536B25', jasmine: '#FFFBEF', pink: '#EBA6A0',
    },
  },
  // Supplied local violin cover, trimmed from 00:09 with a gentle opening fade.
  music: { enabled: true, src: '/audio/wedding-music.mp3', volume: 0.35 },
}

const location = [wedding.venue.name, ...wedding.venue.addressLines.map(line => line.replace(/,$/, ''))].join(', ')
export const events = [
  {
    id: 'reception',
    title: 'Wedding Reception',
    subtitle: 'An evening of love & togetherness',
    day: 'Sunday', dateLabel: '07 February 2027',
    timeLabel: '6:00 PM – 9:00 PM',
    start: '2027-02-07T18:00:00+05:30',
    end: '2027-02-07T21:00:00+05:30',
    description: `Celebrate the wedding reception of ${wedding.couple.groom} & ${wedding.couple.bride}. With best compliments from friends and relatives.`,
    location,
  },
  {
    id: 'wedding',
    title: 'Wedding Muhurtham',
    subtitle: 'An auspicious beginning, a lifetime of love',
    day: 'Monday', dateLabel: '08 February 2027',
    timeLabel: '6:00 AM – 7:00 AM',
    start: wedding.date,
    end: '2027-02-08T07:00:00+05:30',
    description: `Join ${wedding.couple.groom} & ${wedding.couple.bride} for their wedding muhurtham. Your presence and blessings mean so much to us.`,
    location,
  },
]
