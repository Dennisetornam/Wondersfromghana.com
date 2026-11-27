// Ghanaian day-names (kradin) — soul names based on day of birth, in four
// languages. Spellings follow the "Names from Ghana" tables in the books
// (One Little Prayer, pp. 33–34). Where a day has two forms, both are listed.

export const kradinLanguages = [
  { id: 'akan', label: 'Akan', sub: 'Twi · Fante' },
  { id: 'ga', label: 'Ga' },
  { id: 'ewe', label: 'Ewe' },
  { id: 'dangme', label: 'Dangme' },
];

export const kradin = {
  0: {
    day: 'Sunday',
    dayName: 'Kwasiada',
    names: {
      akan: { male: ['Kwasi', 'Kwesi'], female: ['Akosua', 'Esi'] },
      ga: { male: ['Hɔgbaanuu', 'Niihɔgbaa'], female: ['Hɔgbaayoo', 'Naahɔgbaa'] },
      ewe: { male: ['Kɔsi'], female: ['Kɔsiwa'] },
      dangme: { male: ['Kwashi'], female: ['Akoshiá'] },
    },
    attributes: ['Nurturing', 'Spiritual', 'Adventurous'],
    color: '#F5C842',
  },
  1: {
    day: 'Monday',
    dayName: 'Edwoada',
    names: {
      akan: { male: ['Kwadwo', 'Kojo'], female: ['Adwoa', 'Adjoa'] },
      ga: { male: ['Junuu', 'Nijuu'], female: ['Juyoo', 'Naaju'] },
      ewe: { male: ['Kɔdzo', 'Kudzo'], female: ['Adzo'] },
      dangme: { male: ['Kojo'], female: ['Ajua'] },
    },
    attributes: ['Calm', 'Peaceful', 'Diplomatic'],
    color: '#7DD3D8',
  },
  2: {
    day: 'Tuesday',
    dayName: 'Benada',
    names: {
      akan: { male: ['Kwabena', 'Kobina'], female: ['Abena', 'Araba'] },
      ga: { male: ['Juɔnuu', 'Nijɔŋ'], female: ['Juɔyoo', 'Naajɔŋ'] },
      ewe: { male: ['Kɔmla', 'Kɔbla'], female: ['Abla'] },
      dangme: { male: ['Kɔblá'], female: ['Ablá'] },
    },
    attributes: ['Brave', 'Warrior', 'Creative'],
    color: '#E63946',
  },
  3: {
    day: 'Wednesday',
    dayName: 'Wukuada',
    names: {
      akan: { male: ['Kwaku', 'Kweku'], female: ['Akua', 'Ekua'] },
      ga: { male: ['Shɔnuu', 'Niishɔ'], female: ['Shɔyoo', 'Naashɔ'] },
      ewe: { male: ['Kɔku'], female: ['Aku'] },
      dangme: { male: ['Kwaku'], female: ['Akua'] },
    },
    attributes: ['Adventurous', 'Observant', 'Curious'],
    color: '#6B3A8A',
  },
  4: {
    day: 'Thursday',
    dayName: 'Yawoada',
    names: {
      akan: { male: ['Yaw', 'Ekow'], female: ['Yaa', 'Aba'] },
      ga: { male: ['Soonuu', 'Niisoo'], female: ['Sooyoo', 'Naasoo'] },
      ewe: { male: ['Yao'], female: ['Yawo'] },
      dangme: { male: ['Kwao'], female: ['Aba'] },
    },
    attributes: ['Trustworthy', 'Assertive', 'Leader'],
    color: '#0F7A2E',
    note: 'A revered day — held special as Mother Earth, Assase Yaa.',
  },
  5: {
    day: 'Friday',
    dayName: 'Fida',
    names: {
      akan: { male: ['Kofi', 'Fiifi'], female: ['Afua', 'Efua'] },
      ga: { male: ['Sohaanuu', 'Niisohaa'], female: ['Sohaayoo', 'Naasohaa'] },
      ewe: { male: ['Kofi'], female: ['Afi'] },
      dangme: { male: ['Kofi'], female: ['Afua', 'Afi'] },
    },
    attributes: ['Charming', 'Sociable', 'Leader'],
    color: '#FF8FA3',
  },
  6: {
    day: 'Saturday',
    dayName: 'Memeneda',
    names: {
      akan: { male: ['Kwame', 'Kwamina'], female: ['Ama', 'Amma'] },
      ga: { male: ['Hɔɔnuu', 'Niihɔɔ'], female: ['Hɔɔyoo', 'Naahɔɔ'] },
      ewe: { male: ['Kɔmi'], female: ['Ami'] },
      dangme: { male: ['Kwame'], female: ['Ama'] },
    },
    attributes: ['Creative', 'Resilient', 'Disciplined'],
    color: '#F4B400',
  },
};

/**
 * The soul name for a birthday.
 *   names     the chosen language's names (first is the main one)
 *   allNames  every language's names for that day and sex — [{ id, label, sub, names }]
 */
export function getKradin(dateString, sex = 'female', lang = 'akan') {
  if (!dateString) return null;

  // The `<input type="date">` value comes through as YYYY-MM-DD.
  // `new Date('1995-03-14')` parses that as UTC midnight, then
  // `.getDay()` reads it in LOCAL time — so anyone west of GMT
  // gets the previous day. To get a stable, timezone-independent
  // day-of-week for a calendar birthday, we parse the components
  // manually and construct the Date in local time.
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateString).trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]); // 1-12
  const day = Number(match[3]);   // 1-31

  if (
    !Number.isFinite(year) || year < 1 ||
    !Number.isFinite(month) || month < 1 || month > 12 ||
    !Number.isFinite(day) || day < 1 || day > 31
  ) {
    return null;
  }

  const date = new Date(year, month - 1, day);

  // Round-trip sanity check — catches Feb 30, Feb 29 in non-leap years,
  // April 31, etc. (JS Date silently rolls those forward, so we verify
  // the components came back identical.)
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  const dow = date.getDay(); // 0 = Sunday … 6 = Saturday
  const entry = kradin[dow];
  const language = kradinLanguages.find((l) => l.id === lang) ?? kradinLanguages[0];
  const allNames = kradinLanguages.map((l) => ({ ...l, names: entry.names[l.id][sex] }));
  return {
    ...entry,
    language,
    names: entry.names[language.id][sex],
    allNames,
    dateOfBirth: date,
    sex,
  };
}
