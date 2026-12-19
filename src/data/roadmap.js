/**
 * Arise for 150 Million Faceless Children — the road map to zero.
 *
 *   start    first day (YYYY-MM-DD) — omitted for fuzzy dates; drives the
 *            Up Next countdown and add-to-calendar links
 *   end      last day (YYYY-MM-DD). Status is worked out from today's date:
 *            past → Done, the first one still ahead → Next up.
 *            Fuzzy dates ("Spring 2027") use the last day of that period.
 *   when     the date as shown;  place  optional city / venue
 *   link     optional { label, href } shown after the text
 *   image    optional thumbnail — a past step with an image and an on-page
 *            link shows as a "recent recap" in the welcome pop-up
 *   video    optional { src, poster, width, height, title, label, cta }:
 *            plays under the step; while the step is Next up it plays in
 *            Up Next and the pop-up shows a button (cta) to it
 */
export const roadmap = {
  id: 'roadmap',
  eyebrow: 'Arise for 150 million faceless children',
  title: 'The road map to zero',
  intro:
    '150 million children under five have never had their births registered. The Wonders Declaration sets one goal: every child named, registered and counted by 2030.',
  trailer: {
    src: '/videos/wonders-trailer.mp4',
    poster: '/videos/wonders-trailer-poster.webp',
    width: 480,
    height: 848,
    title: 'Just One Wish · Official Trailer',
  },
  steps: [
    {
      start: '2026-09-24',
      end: '2026-09-24',
      when: '24 Sep 2026',
      place: 'New York',
      title: 'UNGA 81 pre-launch at 777 UN Plaza',
      text: 'Royal Love 777 & Wonders from Ghana\'s Volta River book launches.',
      link: { label: 'See the launch photos', href: 'https://africa-uspresidentialforum.org/gallery', external: true },
      image: '/images/launch/launch-1-xs.webp',
    },
    {
      start: '2026-11-20',
      end: '2026-11-21',
      when: '20–21 Nov 2026',
      place: 'Accra',
      title: 'Week of Wonders closing & first Wonders Peace Hub',
      text: 'Just One Wish unveiled; Kay-Billie-Klaer International School becomes Founding Wonders Peace Hub No. 001.',
      link: { label: 'Read the recap', href: '#launch-recap' },
      image: '/images/gallery/kabed/01-sm.webp',
    },
    {
      start: '2026-12-11',
      end: '2026-12-11',
      when: '11 Dec 2026',
      place: 'Accra',
      title: 'Wonders Peace Hub Academy launch',
      text: 'On UNICEF\'s 80th anniversary, at Founding Peace Hub No. 001, Kay-Billie-Klaer International School: 7 trainers, 14 Wonders Ambassadors and a Prince and Princess of Peace in every class.',
      video: {
        src: '/videos/peace-hub-launch.mp4?v=2026-12-19',
        poster: '/videos/peace-hub-launch-poster.webp?v=2026-12-19',
        width: 1280,
        height: 720,
        title: 'Wonders Peace Hub Academy · Launch video',
        label: 'Watch the launch video · 0:34',
        cta: 'Watch the launch video',
      },
    },
    {
      start: '2027-01-17',
      end: '2027-01-23',
      when: '17–23 Jan 2027',
      place: 'Davos',
      title: 'Artificial & Super Intelligence Hall of Fame Awards',
      text: 'Top tech leaders worldwide with African impact.',
    },
    {
      start: '2027-03-04',
      end: '2027-03-04',
      when: '4 Mar 2027',
      place: 'Ghana',
      title: 'Inauguration of Wonders Children\'s Champions',
      text: 'Children\'s Champions are inaugurated in Ghana.',
    },
    {
      end: '2027-06-20',
      when: 'Spring 2027',
      title: 'The Just One Wish stage play premieres',
      text: 'Kay-Billie-Klaer students bring the four-part story of the unnamed and the wrongly named to the stage.',
    },
    {
      start: '2027-09-15',
      end: '2027-09-22',
      when: '15–22 Sep 2027',
      place: 'United Nations, New York',
      title: 'Wonders Week of Peace',
      text: '7,000 foot washing and the expansion of Wonders Peace Hubs, on the way to 100 Hubs.',
    },
    {
      start: '2027-11-20',
      end: '2027-11-20',
      when: '20 Nov 2027',
      place: 'Ghana',
      title: 'World Children\'s Day: one million births registered',
      text: 'The first milestone, with awards and recognition for telecom partners.',
    },
    {
      end: '2027-12-31',
      when: 'By the end of 2027',
      title: '100 Wonders Peace Hubs',
      text: 'From Founding Peace Hub No. 001 at Kay-Billie-Klaer International School to 100 Hubs, each with books, a flag and trained Wonders Ambassadors.',
    },
    {
      end: '2030-12-31',
      when: '2030',
      title: 'Zero',
      text: 'Every child named, registered and counted.',
      goal: true,
    },
  ],
};

/** Each step plus its status for a given day: 'done' | 'next' | 'upcoming'. */
export function roadmapWithStatus(today = new Date()) {
  const day = localDay(today);
  let nextFound = false;
  return roadmap.steps.map((s) => {
    if (s.end < day) return { ...s, status: 'done' };
    const status = nextFound ? 'upcoming' : 'next';
    nextFound = true;
    return { ...s, status };
  });
}

// The visitor's local day (YYYY-MM-DD), so an evening event isn't marked done early
const pad = (n) => String(n).padStart(2, '0');
function localDay(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** "In 14 days" / "Tomorrow" / "Happening now" for a step with a start date. */
export function countdownLabel(step, today = new Date()) {
  if (!step.start) return '';
  const day = localDay(today);
  if (step.start <= day) return step.end >= day ? 'Happening now' : '';
  const ms = new Date(`${step.start}T00:00:00`) - new Date(`${day}T00:00:00`);
  const days = Math.round(ms / 86400000);
  return days === 1 ? 'Tomorrow' : `In ${days} days`;
}

/** Google Calendar link for a step — an all-day entry (end date is exclusive). */
export function stepCalendarUrl(step) {
  if (!step.start) return '';
  const after = new Date(`${step.end}T00:00:00`);
  after.setDate(after.getDate() + 1);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: step.title,
    dates: `${step.start.replaceAll('-', '')}/${localDay(after).replaceAll('-', '')}`,
    details: `${step.text}\n\n${roadmap.eyebrow}\nhttps://wondersfromghana.com/#up-next`,
    location: step.place || '',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
