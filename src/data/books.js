/**
 * The Wonders from Ghana's Volta River series — 4 books, 7 Wonders.
 * Story copy and UN rights follow the Week of Wonders brochure (Oct 2026).
 *
 *   rights   UNCRC articles each book brings to life (shown as chips)
 *   coverSize  the cover file's [width, height] in px — update with a new cover
 *   pages / readTime are optional — omitted until confirmed for a book
 */
const COVER_V = '2026-10-30';

export const books = [
  {
    id: 'wish',
    number: 'I',
    title: 'Just One Wish',
    subtitle: 'Wonders from Ghana\'s Volta River — Book I',
    tagline: 'A song of desperation.',
    cover: `/images/books/book-1-cover.webp?v=${COVER_V}`,
    coverSize: [720, 681],
    accentClass: 'from-deep via-river to-shallow',
    accentColor: '#FF8FA3',
    accentColorDark: '#D14B8F',
    ages: '4–9',
    pages: 38,
    readTime: '12 min read-aloud',
    themes: ['Loneliness', 'Hope', 'Friendship'],
    rights: [
      { art: 'Art. 7', label: 'My Name' },
      { art: 'Art. 8', label: 'Who I Am' },
    ],
    teaserImage: '/images/characters/fefeo-crying.webp',

    summary:
      'In the Volta River lives the most beautiful fish anyone has ever seen: sparkling fins, a rainbow tail and a sad secret. She has lost her Mama and Dada, and she has no name. When no one else will help, a bold little frog named Frefrifrog becomes her friend and teaches her to pray for the very first time.',

    suspense: 'Who will help the most beautiful fish when no one else will?',
  },

  {
    id: 'prayer',
    number: 'II',
    title: 'One Little Prayer',
    subtitle: 'Wonders from Ghana\'s Volta River — Book II',
    tagline: 'A royal invitation.',
    cover: `/images/books/book-2-cover.webp?v=${COVER_V}`,
    coverSize: [720, 702],
    accentClass: 'from-river via-prayer-aubergine to-prayer-lily',
    accentColor: '#FAD0DA',
    accentColorDark: '#6B3A8A',
    ages: '4–9',
    pages: 45,
    readTime: '14 min read-aloud',
    themes: ['Prayer', 'Royal ceremony', 'Community'],
    rights: [{ art: 'Art. 14', label: 'The Wonder of Prayer & Praise' }],
    teaserImage: '/images/characters/king-queen.webp',

    summary:
      'One little prayer, and she is never alone again. Frefrifrog and her new friends carry her to the Volta River Palace, where the whole river gathers for a naming ceremony and a truth she never dreamt could be hers: we are named for the day we were born, not the day we were found.',

    suspense: 'What truth is waiting for her at the Volta River Palace?',
  },

  {
    id: 'miracle',
    number: 'III',
    title: 'One Big Miracle',
    subtitle: 'Wonders from Ghana\'s Volta River — Book III',
    tagline: 'A community celebration.',
    cover: `/images/books/book-3-cover.webp?v=${COVER_V}`,
    coverSize: [720, 706],
    accentClass: 'from-deep via-miracle-coral to-miracle-gold',
    accentColor: '#F5C842',
    accentColorDark: '#D96A6E',
    ages: '4–9',
    pages: 60,
    readTime: '14 min read-aloud',
    themes: ['Identity', 'Culture', 'Belonging'],
    rights: [
      { art: 'Art. 30', label: 'My Culture' },
      { art: 'Arts. 28 & 29', label: 'Learning & Peace' },
    ],
    teaserImage: '/images/characters/yawa.webp',

    summary:
      'The adventure deepens as the most beautiful fish discovers who she truly is and where she belongs. She learns to speak her language, live her culture and honor her faith, and to be a friend to every creature of the river. Some names are lost and some are wrong, and both can be put right.',

    suspense: 'What if the lonely, left-out whale is the one the river has been waiting for all along?',
  },

  {
    id: 'family',
    number: 'IV',
    title: 'One Happy Family: Play Day!',
    subtitle: 'Wonders from Ghana\'s Volta River — Book IV',
    tagline: 'A family at last.',
    cover: `/images/books/book-4-cover.webp?v=${COVER_V}`,
    coverSize: [720, 724],
    accentClass: 'from-river via-family-pink to-volta-gold',
    accentColor: '#F7A8D8',
    accentColorDark: '#C2338A',
    ages: '4–9',
    themes: ['Family', 'Play', 'Celebration'],
    rights: [
      { art: 'Art. 5', label: 'My Royal Love Family' },
      { art: 'Art. 31', label: 'Play' },
    ],
    teaserImage: '/images/characters/frog-questions.webp',

    summary:
      'Home at last. The most beautiful fish finds her place in a Royal Love family, guided with love by parents, elders and community. Then the whole river celebrates with a joyful Play Day of rest, games, song, dance and drumming.',

    suspense: 'What does it feel like when the whole river finally calls you family?',
    finale: true,
  },
];

export const bundle = {
  title: 'The Complete Wonders Series',
  tagline: 'Don\'t miss a wonder.',
  description:
    'All four storybooks in the Wonders from Ghana\'s Volta River series — 4 books and the 7 Wonders of Every Child, read the whole journey the way it was meant to be told.',
  perks: [
    'All four storybooks (Books I–IV)',
    'The 7 Wonders of Every Child — rights from the UN Convention on the Rights of the Child, brought to life',
    'Painterly illustrations on every page',
    'A royal naming ceremony and a joyful Play Day at the heart of the story',
    'Available as a faith-based edition and a heritage edition for public schools',
    'Just One Wish (Book I) bilingual storybook available in Dangme. Bilingual colouring books available in Dagbani, Ewe, Ga and Twi.',
  ],
};
