/**
 * Recap of the most recent past event — the Week of Wonders closing in
 * Accra (20–21 Nov 2026). Six highlights from the gallery albums; the full
 * set (75 photos) is in the Wonders Gallery section.
 *
 * Earlier recap: the UNGA81 book launch (24 Sep 2026) — its photos are on
 * the Africa-US Presidential Forum site (`earlier`).
 *
 * All display strings live here so the section component stays presentational.
 * Section id stays `launch-recap` so the road map and pop-up links work.
 */
const gallery = (path, w, h, focus, caption, alt) => ({
  src: `/images/gallery/${path}.webp`,
  srcSet: `/images/gallery/${path}-sm.webp 640w, /images/gallery/${path}.webp ${w}w`,
  thumb: `/images/gallery/${path}-sm.webp`,
  width: w,
  height: h,
  focus,
  caption,
  alt,
});

export const launchRecap = {
  id: 'launch-recap',
  eyebrow: 'Accra · Week of Wonders closing',
  headline: 'Week of Wonders Recap',
  subhead: 'Just One Wish unveiled — and the first Wonders Peace Hub opened.',
  description:
    'The Week of Wonders closed in Accra. Pupils at Kabed Academy celebrated Founder\'s Day with Just One Wish, Kay-Billie-Klaer International School became Founding Wonders Peace Hub No. 001, children joined storytime at La Foundation for the Arts, and the story went out live on Oman FM. Thank you to everyone who joined us.',

  date: 'Friday 20 – Saturday 21 November 2026',
  venue: 'Accra, Ghana · Kabed Academy, Kay-Billie-Klaer, LAFA & Oman FM',

  // "View more" — the full albums on this page
  more: {
    href: '#gallery',
    label: 'See All 75 Photos',
    note: 'Five albums in the Wonders Gallery: Kabed Academy, Kay-Billie-Klaer, LAFA, Oman FM and the Peace Hub reading sessions.',
  },
  earlier: {
    label: 'Earlier: the UNGA81 book launch, 24 September 2026 — see the photos',
    href: 'https://africa-uspresidentialforum.org/gallery',
  },

  authors: [
    'H.E. Rev. Dr. Princess Asie Kabuki Ocansey',
    'Olufunmilola (Funmi) Serwa Babalola',
  ],
  partners: [
    'Wonders from Ghana\'s Volta River',
    'Nekotech Center of Excellence',
    'African-U.S. Presidential Forum on STEM · AI · MBA',
  ],

  /**
   * Photos, in bento order (feature, tall, small, small, wide, wide).
   * `src` is the full-size file for the lightbox, `srcSet` the grid versions.
   * `focus` is the object-position used when the grid tile crops the photo.
   */
  photos: [
    gallery('kabed/01', 1600, 1067, '50% 40%',
      'Founder\'s Day celebrations at Kabed Academy',
      'Pupils and guests celebrate with gold and white balloons under the Wonders banner'),
    gallery('kay-billie-klaer/01', 1067, 1600, '50% 35%',
      'The first Wonders Peace Hub flag flies',
      'The Wonders Peace Hub flag flies over Kay-Billie-Klaer International School'),
    gallery('lafa/01', 1600, 1067, '50% 40%',
      'Storytime at LAFA',
      'Children cheer with their 7 Wonders signs at La Foundation for the Arts'),
    gallery('oman-fm/02', 1600, 1067, '45% 35%',
      'Live on Oman FM 107.1',
      'Talking about Just One Wish live on Oman FM'),
    gallery('kay-billie-klaer/02', 1600, 1067, '50% 45%',
      'Unveiling Founding Wonders Peace Hub No. 001',
      'Guests and students unveil the Wonders Peace Hub banner at Kay-Billie-Klaer International School'),
    gallery('lafa/02', 1600, 1067, '50% 45%',
      'Woven Worlds Young Storytellers',
      'Young storytellers and hosts with their copies of Just One Wish'),
  ],
};
