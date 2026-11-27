/**
 * Upcoming Wonders events / reminders — dated events first, in date order.
 * The list is extensible — add new entries here and they appear automatically
 * in the Reminder section's horizontal card rail.
 *
 * Each entry:
 *   id          unique string (used as React key)
 *   dates       e.g. "Aug 23 – 31 · 2026"
 *   eyebrow     short overline label
 *   title       primary heading line
 *   description main paragraph copy
 *   tags        optional list of theme/category badges
 *   color       accent colour (gold | red | green | river)
 *   cta         optional call-to-action  { label, href }
 */
export const reminders = [
  {
    id: 'week-of-wonders-nov-2026',
    dates: 'Nov 15 – 22 · 2026',
    eyebrow: 'Pilot & Launch · Online & the UN',
    title: '7 Days of Wonder · Week of Wonders',
    description:
      'One region of the world each day online, then together at the UN in New York — with Launch Day on World Children\'s Day, November 20.',
    tags: ['Online', 'UN · New York', 'World Children\'s Day'],
    color: 'gold',
    cta: { label: 'Programme & RSVP', href: '#wonder-week' },
  },
  {
    id: 'seven-weeks-of-wonder-2027',
    dates: 'Jan 3 – Feb 14 · 2027',
    eyebrow: 'Roll Out Tour · 7 Cities',
    title: '7 Weeks of Wonder',
    description:
      'The first 7 Sundays of 2027 in NYC, Davos, DC, Atlanta, Chicago, Houston and LA — one Wonder of Every Child each week, ending with the Final Week of Wonder in New York.',
    tags: ['7 Cities', 'Families', 'Schools'],
    color: 'river',
    cta: { label: 'See the tour', href: '#tour' },
  },
  {
    id: 'mass-naming-ceremony-feb-2027',
    dates: 'Feb 14 · 2027',
    eyebrow: 'Royal Love Families · One UN Plaza',
    title: 'Mass Naming Ceremony · New York',
    description:
      'The 7 Weeks of Wonder end as families come forward to receive and reclaim their right names, together and in community. One UN Plaza, 3:00–6:00 PM.',
    tags: ['New York', 'Naming Ceremony', 'Diaspora'],
    color: 'red',
    cta: { label: 'The right to the right name', href: '#right-name' },
  },
  {
    id: 'volta-expedition-ghana-2026',
    dates: 'Pick your group date',
    eyebrow: 'Ghana Launch',
    title: 'Volta River Expedition · Ghana Launch',
    description:
      'The official Ghana launch of the series — a hands-on expedition along the Volta River where the story was born. More details coming soon.',
    tags: ['Ghana Launch', 'Volta River', 'Expedition'],
    color: 'gold',
  },
  {
    id: 'volta-expedition-usa-2026',
    dates: 'Pick your group date',
    eyebrow: 'USA Launch',
    title: 'Volta River Expedition · USA Launch',
    description:
      'The diaspora chapter of the Volta River Expedition — bringing the series stateside for Wonder Families across America. More details coming soon.',
    tags: ['USA Launch', 'Diaspora', 'Expedition'],
    color: 'river',
  },
  {
    id: 'premier-launch-ghana-2026',
    dates: 'Pick your group date',
    eyebrow: 'Full Launch · Premier',
    title: 'The Wonders Premier — Heritage Family Retreat in Ghana',
    description:
      'The grand premier launch of the Wonders series held in Ghana, paired with the Heritage Family Retreat: Royal Family Adoption and Language Immersion Program — for diaspora families ready to step into a living tradition.',
    tags: ['Premier', 'Ghana', 'Royal Family Adoption', 'Language Immersion'],
    color: 'green',
  },
];
