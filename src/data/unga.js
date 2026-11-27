/**
 * UNGA81 Launch — the Wonders from Ghana book-series launch during the
 * 81st High-Level United Nations General Assembly (24 Sep 2026). Shown
 * prominently near the top of the page.
 *
 * All display strings live here so the section component stays presentational.
 */
export const ungaLaunch = {
  eyebrow: 'UNGA81 · New York',
  campaign: 'United Nations Article 7 · The Right To A Name',
  headline: 'Launch of Wonders from Ghana\'s Volta River',
  subhead: 'Children\'s Book Series & Naming Ceremony',
  convening: 'Convening during the 81st High-Level United Nations General Assembly.',
  description:
    'Wonders from Ghana\'s Volta River makes its official launch during UNGA81, alongside a live naming ceremony — spotlighting the UN Article 7 campaign for every child\'s right to a name.',

  date: {
    display: 'Thursday, 24 September 2026',
    time: '1:00–3:00 PM ET',
    timeNote: 'Starts promptly',
    iso: '2026-09-24T13:00:00-04:00', // for calendar links (EDT)
    endIso: '2026-09-24T15:00:00-04:00',
  },
  venue: {
    name: 'Tillman Chapel',
    place: 'Church Center for the United Nations',
    address: '777 United Nations Plaza, New York, NY 10017',
  },
  dressCode: 'Cultural / traditional wear, or business casual',

  rsvpUrl: 'https://luma.com/m67d2yo7',
  programmeUrl: 'https://africa-uspresidentialforum.org/un-plaza',

  authors: [
    { name: 'H.E. Rev. Dr. Princess Asie Kabuki Ocansey', role: 'Co-author' },
    { name: 'Olufunmilola (Funmi) Serwa Babalola',         role: 'Co-author' },
  ],

  partners: [
    'Wonders from Ghana\'s Volta River',
    'Nekotech Center of Excellence',
    'African-U.S. Presidential Forum on STEM · AI · MBA',
  ],

  flyer: {
    webp: '/images/announcements/royallove-official.webp?v=2026-09-23',
    jpg: '/images/announcements/royallove-official.jpg?v=2026-09-23',
    alt: 'Official programme — UNGA81 Royal Love 777 and Wonders from Ghana book launches, 24 September 2026, 1–3 PM, at 777 UN Plaza, New York. Co-authors and co-convenors H.E. Rev. Dr. Princess Asie Kabuki Ocansey and Olufunmilola (Funmi) Serwa Babalola, with presidential honorees, a presiding bishop, a presidential citation, ringing of the Bell of Peace, and the Global Servant Leaders for Peace Awards and Foot Washing Ceremony. Dress code: cultural/traditional wear or business casual.',
  },
};

/**
 * Google Calendar "add event" URL for the launch.
 */
export function googleCalendarUrl(event = ungaLaunch) {
  const fmt = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.headline} — ${event.subhead}`,
    dates: `${fmt(event.date.iso)}/${fmt(event.date.endIso)}`,
    details: `${event.convening}\n\n${event.campaign}\n\nDress code: ${event.dressCode}\nRSVP: ${event.rsvpUrl}\nProgramme: ${event.programmeUrl}`,
    location: `${event.venue.name}, ${event.venue.place}, ${event.venue.address}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
