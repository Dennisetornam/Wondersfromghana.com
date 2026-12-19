/**
 * Wonders certificates — bought via Paystack. Each maps to a button on
 * the page (RegisterFamilyModal / SoulName / TrilogyBundle).
 *
 * On click, the button opens Paystack in a new tab AND triggers the
 * CertificateCelebration modal on the original tab — guiding the buyer
 * through next steps (print, photo with the printout, signing ceremony).
 */
export const certificates = {
  village: {
    id: 'village',
    name: 'Wonders Village Certificate',
    short: 'Wonders Village',
    paystack: 'https://paystack.com/buy/wonders-village-certificate',
    blurb:
      'Welcome the next generation into the Wonders Village — a token of belonging to the series’ growing community of families.',
    color: '#F4B400', // gold
  },
  kradin: {
    id: 'kradin',
    name: 'Certified Ghanaian Name (Kradin) · Child',
    short: 'Kradin Certificate',
    audience: 'Child',
    price: 'GHS 55.50',
    paystack: 'https://paystack.com/buy/wonders-certified-ghanaian-name-certificate',
    blurb:
      'A printable, sign-ready certificate bestowing your Ghanaian soul name — designed to be witnessed and held for generations.',
    color: '#FF8FA3', // friday rose
  },
  kradinAdult: {
    id: 'kradinAdult',
    name: 'Certified Ghanaian Name (Kradin) · Adult',
    short: 'Kradin Certificate',
    audience: 'Adult',
    price: 'US$3',
    paystack: 'https://paystack.shop/pay/wonders-ghanaian-name',
    blurb:
      'A printable, sign-ready certificate bestowing your Ghanaian soul name — designed to be witnessed and held for generations.',
    color: '#FF8FA3',
  },
  membership: {
    id: 'membership',
    name: 'Wonders Membership Certificate',
    short: 'Wonders Membership',
    paystack: 'https://paystack.com/buy/wonders-membership-certificate',
    blurb:
      'Membership of the wider Wonders fellowship — perks across launches, retreats, and the diaspora tour.',
    color: '#7DD3D8', // shallow
  },
};
