/**
 * The 7 Wonders of Every Child — unveiled November 20, 2026 (World
 * Children's Day). Drawn from 9 Articles of the UN Convention on the Rights
 * of the Child. Copy from the Week of Wonders brochure, page 13.
 */
export const sevenWonders = [
  { n: '1', title: 'My Name', article: 'Article 7', quote: 'I have a name, and the world knows I am here.', book: 'Book 1 · Just One Wish', tone: 'red' },
  { n: '2', title: 'Who I Am', article: 'Article 8', quote: 'My name, my family, my nation are mine to keep and to restore.', book: 'Book 1 · Just One Wish', tone: 'purple' },
  { n: '3', title: 'My Royal Love Family', article: 'Article 5', quote: 'My parents, my elders and my community guide me with love.', book: 'Book 4 · One Happy Family: Play Day!', tone: 'gold' },
  { n: '4', title: 'Learning & Peace', article: 'Articles 28 & 29', quote: 'I go to school, I learn and I grow in peace, a friend to every people.', book: 'Book 3 · One Big Miracle', tone: 'green' },
  { n: '5', title: 'The Wonder of Prayer & Praise', article: 'Article 14', quote: 'I can talk to God from my heart.', book: 'Book 2 · One Little Prayer', tone: 'blue' },
  { n: '6', title: 'Play', article: 'Article 31', quote: 'I can rest, play, sing, dance and drum.', book: 'Book 4 · One Happy Family: Play Day!', tone: 'orange' },
  { n: '7', title: 'My Culture', article: 'Article 30', quote: 'I speak my language, live my culture and honor my faith.', book: 'Book 3 · One Big Miracle', tone: 'teal' },
  { n: '+', title: 'The Wonder of Sharing', article: 'Article 42', quote: 'Tell everybody! Learn them, live them and share them with the world.', book: 'The whole series', tone: 'deep' },
];

export const declaration = {
  title: 'The Wonders Declaration',
  lead: 'The right to the right name, anchored in Articles 7 and 8 of the UN Convention on the Rights of the Child.',
  quote: 'My identity, my family, my community, my nationality in unity, peace and love with the world.',
  chant: 'I am faceless no more! I am beautiful. I am a wonder!',
};

// "One story in every primary school" — brochure page 14
export const schoolsCall = {
  title: 'One story in every primary school',
  lead: 'We call on every government to adopt Wonders from Ghana\'s Volta River, the Wonders Declaration and the 7 Wonders of Every Child as fundamental reading for all primary schools. When children in every nation read the same story, learn the same rights and take it home to their families, they become one family of peace.',
  steps: [
    'Adopt the 4 Wonders books as core reading in every primary school, read aloud in class and taken home to read as a family.',
    'Teach the Wonders Declaration and the 7 Wonders of Every Child, so every child knows their right to a name, an identity, a family, learning and peace, prayer and praise, play and their culture.',
    'Raise every voice for registration. Let schools, families and communities help bring the 150 million unregistered children under five to zero by 2030.',
  ],
  editions: 'Available as a faith-based edition and a heritage edition for public schools',
  // Brochure prints "africauspresidentialforum.org" — that domain does not
  // resolve; the Forum's live domain (with MX records) is the hyphenated one.
  email: 'info@africa-uspresidentialforum.org',
};
