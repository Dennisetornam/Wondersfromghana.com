/**
 * Week of Wonders — the "7 Days of Wonder" pilot & launch, 15–22 November
 * 2026, online and at the UN in New York. Copy follows the Week of Wonders
 * brochure (_incoming → Downloads/Week-of-Wonders-Brochure.pdf, Oct 2026).
 */
export const wonderWeek = {
  id: 'wonder-week',
  eyebrow: 'Pilot & Launch · November 15–22, 2026',
  headline: '7 Days of Wonder',
  subhead: 'The Week of Wonders @ One UN Plaza · online & at the UN',
  campaign: 'Arise for 150 million faceless children',
  intro:
    'The pilot for the 7 Weeks of Wonder. One region of the world each day in a one-hour online forum hosted by schools (November 15–19), then together at the UN in New York (November 19–20).',

  hostQuote: {
    text: 'Every child is a wonder, and every wonder deserves a name.',
    by: ['H.E. Rev. Dr. Princess Asie Kabuki Ocansey', 'Olufunmilola (Funmi) Serwa Babalola'],
    role: 'Co-hostesses, Week of Wonders @ One UN Plaza',
  },

  dates: '15–22 November 2026',
  datesNote: 'Online Nov 15–22 · At the UN Nov 19–20',
  venue: {
    name: 'Online, worldwide & the United Nations, New York',
    place: 'Millennium Hilton New York One UN Plaza',
  },

  // Day by day — tone drives the colour bar (the day label always carries the meaning too)
  programme: [
    { day: 'Sun, Nov 15', title: 'The Welcome', note: 'Online · 4:00–5:30 PM GMT. The world gathers to open the week.', tone: 'deep' },
    { day: 'Day 1 · Mon, Nov 16', title: 'Day of Wonder: Africa', tone: 'green' },
    { day: 'Day 2 · Tue, Nov 17', title: 'Day of Wonder: Asia', tone: 'red' },
    { day: 'Day 3 · Wed, Nov 18', title: 'Day of Wonder: Europe & Australia', tone: 'blue' },
    {
      day: 'Day 4 · Thu, Nov 19',
      title: 'Day of Wonder: The Americas',
      note: 'Canada, the U.S., South America & the Caribbean. In person at the UN: the Wonders program and the children\'s first performance.',
      tone: 'orange',
    },
    {
      day: 'Day 5 · Fri, Nov 20 · World Children\'s Day',
      title: 'The World Comes Together',
      note: 'At the UN General Assembly: children perform the Wonders play, the most beautiful fish receives her name, and the 7 Wonders of Every Child are unveiled.',
      tone: 'gold',
      highlight: true,
    },
    {
      day: 'Days 6–7 · Sat–Sun, Nov 21–22 · Online',
      title: 'Share the Wonder',
      note: 'Families and schools everywhere share the 4 books and invite the world to the 7 Weeks of Wonder in 2027.',
      tone: 'purple',
    },
  ],

  launchDay: {
    title: 'Launch Day at the UN',
    date: 'Friday, November 20, 2026',
    context: 'World Children\'s Day · UN General Assembly, New York',
    intro:
      'The world comes together. As in Ghana, a name is given by family and community together — and today the most beautiful fish in the Volta River finally receives hers.',
    items: [
      { key: 'breakfast', title: 'Prayer Breakfast', text: 'And the unveiling of the 7 Wonders of Every Child.' },
      { key: 'calendar', title: 'The 2027 calendar', text: 'Launched, beginning with the 7 Weeks of Wonder (January 3 – February 14), with the call for Children\'s Champions.' },
      { key: 'performance', title: 'Performance', text: 'Children perform Wonders from Ghana\'s Volta River, then lead an Ampe and Kwaakwaa tournament and teach Ghana\'s cultural dances to children from around the world.' },
      { key: 'petition', title: 'The Petition', text: 'A call on President John Dramani Mahama to include the right to the right name in reparations.' },
    ],
  },

  enquiryEmail: 'info@wondersfromghana.com',
  // Bookings are taken by the African-U.S. Presidential Forum. One link for
  // every RSVP button on the page (Week of Wonders + the roadmap).
  rsvpUrl: 'https://african-presidentialfo-git-bd609d-royalhealthhubgh-oss-projects.vercel.app/un-plaza.html',
  rsvpHost: 'the Africa-US Presidential Forum RSVP page',

  brochure: {
    // ?v= busts the year-long browser cache when the file changes
    pdf: '/downloads/week-of-wonders-brochure.pdf?v=2026-11-02',
    pdfSizeLabel: 'PDF · 20 pages · 3 MB',
  },

  // Brochure pages shown in the section and stepped through full screen
  images: [
    {
      src: '/images/announcements/wow-cover.webp?v=2026-11-02',
      srcSm: '/images/announcements/wow-cover-600.webp?v=2026-11-02',
      width: 1100,
      height: 1424,
      alt: 'Week of Wonders brochure cover: Arise for 150 million faceless children. 7 Weeks of Wonder Roll Out Tour, January 3 – February 14, 2027, in 7 cities — NYC, Davos, DC, Atlanta, Chicago, Houston and LA. Launching with the 7 Days of Wonder pilot, online and at the UN, November 15–22, 2026. November 20: Children\'s Day at the UN. February 14, 2027: Mass Naming Ceremony.',
      caption: 'Brochure cover — 7 Weeks of Wonder Roll Out Tour',
    },
    {
      src: '/images/announcements/wow-programme.webp',
      srcSm: '/images/announcements/wow-programme-600.webp',
      width: 1100,
      height: 1424,
      alt: 'The 2026 pilot program, 7 Days of Wonder: the online welcome on Sunday November 15, a Day of Wonder for Africa, Asia, Europe and Australia, and the Americas, World Children\'s Day at the UN on November 20, and Share the Wonder online on November 21–22.',
      caption: 'The 2026 pilot program — 7 Days of Wonder',
    },
    {
      src: '/images/announcements/wow-launch-day.webp',
      srcSm: '/images/announcements/wow-launch-day-600.webp',
      width: 1100,
      height: 1424,
      alt: 'Launch Day at the UN, Friday November 20, 2026: prayer breakfast and the unveiling of the 7 Wonders of Every Child, the launch of the 2027 calendar, the children\'s performance and the petition.',
      caption: 'Launch Day at the UN — Friday, November 20',
    },
  ],
};

/** Google Calendar link — an all-day entry spanning the whole week. */
export function wonderWeekCalendarUrl() {
  const schedule = wonderWeek.programme.map((p) => `${p.day}: ${p.title}`).join('\n');
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Week of Wonders — 7 Days of Wonder',
    dates: '20261115/20261123', // all-day; end date is exclusive
    details: `${wonderWeek.campaign}\n\n${schedule}\n\n${wonderWeek.datesNote}\nhttps://wondersfromghana.com/#${wonderWeek.id}`,
    location: `${wonderWeek.venue.name} · ${wonderWeek.venue.place}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
