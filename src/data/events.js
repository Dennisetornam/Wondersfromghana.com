/**
 * Bookable Wonders events. Each card renders in the Events section
 * and opens the EventBookingModal on click.
 *
 *   id          unique key
 *   title       card heading
 *   image       hero image path
 *   imageSrcSet optional smaller widths for the ≤ 400px card
 *   description short blurb shown on the card
 *   shortDates  one-line date for the card chip
 *   location    short location string for the card chip
 *   color       accent colour for the card (used in pill + modal header)
 *   multiLeg    true → modal shows a leg selector (rarely used now that each
 *               leg has its own card)
 *
 * Order: chronological so the page reads forward in time.
 */
export const events = [
  {
    id: 'naming-ceremony-tour',
    title: 'Wonders Naming Ceremony and Cultural Immersion Tour',
    image: '/images/discover/usa-2.webp', // Statue of Liberty — New York hosts the next ceremony
    imageSrcSet: '/images/discover/usa-2-768.webp 768w, /images/discover/usa-2-1280.webp 1280w',
    description:
      'Families receive their Akan day-name (kradin) from a Queenmother — a traditional naming ceremony brought to the diaspora across the United States and Canada.',
    shortDates: 'Mass Naming Ceremony · NYC · 14 Feb 2027',
    location: 'USA · Canada',
    color: '#E63946', // volta red
    multiLeg: false,
  },
  {
    id: 'volta-river-expedition-ghana',
    title: 'Volta River Expedition · Ghana Launch',
    image: '/images/discover/volta-2.webp',
    description:
      'The official Ghana launch — an immersive expedition along the Volta River where the Wonders series was born.',
    shortDates: 'Pick your group date',
    location: 'Volta River · Ghana',
    color: '#F4B400', // volta gold
    multiLeg: false,
  },
  {
    id: 'volta-river-expedition-usa',
    title: 'Volta River Expedition · USA Launch',
    image: '/images/discover/usa-1.webp',
    imageSrcSet: '/images/discover/usa-1-768.webp 768w, /images/discover/usa-1-1280.webp 1280w',
    description:
      'The diaspora chapter — bringing the Wonders series and its naming traditions to Wonder Families across the United States.',
    shortDates: 'Pick your group date',
    location: 'Across the United States',
    color: '#0F7A2E', // volta green
    multiLeg: false,
  },
  {
    id: 'wonders-premier-ghana',
    title: 'Wonders Premier — Heritage Family Retreat in Ghana',
    image: '/images/discover/ada.webp',
    imageSrcSet: '/images/discover/ada-768.webp 768w, /images/discover/ada.webp 1200w',
    description:
      'The grand premier of the Wonders series held in Ghana, paired with the Heritage Family Retreat: Royal Family Adoption and Language Immersion Program — for diaspora families ready to step into a living tradition.',
    shortDates: 'Pick your group date',
    location: 'Ghana',
    color: '#6B3A8A', // prayer aubergine — regal, royal-family theme
    multiLeg: false,
  },
];
