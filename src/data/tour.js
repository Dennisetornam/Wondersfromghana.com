/**
 * 7 Weeks of Wonder · Roll Out Tour — the first 7 Sundays of 2027
 * (January 3 – February 14). Weeks 1–6 are the Roll Out Tour; week 7 is the
 * Final Week of Wonder in New York. Copy from the brochure, pages 5 and 18.
 */
export const tourCities = [
  { city: 'New York City', region: 'NY, USA', featured: true, note: 'Final Week · Feb 11–14' },
  { city: 'Davos', region: 'Switzerland' },
  { city: 'Washington', region: 'DC, USA' },
  { city: 'Atlanta', region: 'GA, USA' },
  { city: 'Chicago', region: 'IL, USA' },
  { city: 'Houston', region: 'TX, USA' },
  { city: 'Los Angeles', region: 'CA, USA' },
];

export const tourWeeks = [
  { week: 1, date: 'Jan 3', wonder: 'My Name', article: 'Article 7', book: 'Just One Wish', tone: 'red' },
  { week: 2, date: 'Jan 10', wonder: 'Who I Am', article: 'Article 8', book: 'Just One Wish', tone: 'purple' },
  { week: 3, date: 'Jan 17', wonder: 'My Royal Love Family', article: 'Article 5', book: 'One Happy Family: Play Day!', tone: 'gold' },
  { week: 4, date: 'Jan 24', wonder: 'Learning & Peace', article: 'Articles 28 & 29', book: 'Int\'l Day of Education', tone: 'green' },
  { week: 5, date: 'Jan 31', wonder: 'The Wonder of Prayer & Praise', article: 'Article 14', book: 'One Little Prayer', tone: 'blue' },
  { week: 6, date: 'Feb 7', wonder: 'Play', article: 'Article 31', book: 'One Happy Family: Play Day!', tone: 'orange' },
  { week: 7, date: 'Feb 14', wonder: 'My Culture', article: 'Article 30', book: 'One Big Miracle', tone: 'teal' },
];

export const finalWeek = {
  title: 'The Final Week of Wonder',
  place: 'New York · February 11–14, 2027',
  days: [
    { day: 'Thu, Feb 11', what: 'Foot Washing Ceremony' },
    { day: 'Fri, Feb 12', what: 'At UN Plaza: the Children\'s Champions are commissioned · evening concert' },
    { day: 'Sat, Feb 13', what: 'Families of Wonder gather in New York' },
    { day: 'Sun, Feb 14', what: 'Royal Love Families & Mass Naming Ceremony · One UN Plaza, 3:00–6:00 PM', highlight: true },
  ],
};

export const tourSong = {
  title: 'Sing a new song',
  quote:
    'In Just One Wish, the little fish sings the same song all day, but she has stopped believing it. This week, children in every region will sing a new song: I have a name, I belong, I am a wonder. Sing it with us.',
  by: 'Ara Ẹni · Olufunmilola Serwa Babalola',
  role: 'Goodwill Ambassador · gospel and soul artist',
};

export const tourPartners = [
  {
    name: 'Royal Palaces from Ghana',
    title: 'Custodians of Ghana\'s Royal Naming Tradition · Greater Accra',
  },
  { name: 'Nekotech Center of Excellence', title: 'Founding Partner' },
];
