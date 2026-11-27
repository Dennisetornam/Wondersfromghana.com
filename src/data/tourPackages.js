/**
 * Wonders Tour — shared package pricing, inclusions, exclusions, and cancellation
 * policy. The same four family tiers apply across every event (Naming Ceremony
 * Tour, Volta River Expedition — Ghana + USA legs, Wonders Premier), so this
 * lives in a single file instead of being duplicated on each event record.
 *
 * Prices are USD, quoted per family package (not per person). Each tier links
 * to its own Paystack SKU for a direct-buy checkout.
 */
export const tourPackages = [
  {
    id: 'duo',
    composition: '1 Adult + 1 Child',
    price: 'US$5,000',
    priceValue: 5000,
    paystack: 'https://paystack.shop/pay/tour-package-5k',
    tagline: 'Small family, one-and-one',
  },
  {
    id: 'trio-plus',
    composition: '1 Adult + 2 Children',
    price: 'US$7,500',
    priceValue: 7500,
    paystack: 'https://paystack.shop/pay/tour-package-7-5k',
    tagline: 'Solo parent, two little ones',
  },
  {
    id: 'quartet',
    composition: '2 Adults + 1 Child',
    price: 'US$10,000',
    priceValue: 10000,
    paystack: 'https://paystack.shop/pay/tour-package-10k',
    tagline: 'Both parents, one child',
  },
  {
    id: 'big-family',
    composition: '2 Adults + 3+ Children',
    price: 'US$15,000',
    priceValue: 15000,
    paystack: 'https://paystack.shop/pay/tour-package-15k',
    tagline: 'The whole crew — bigger families welcome',
  },
];

export const tourInclusions = [
  '4-star hotel accommodation for the duration of the leg',
  'Daily breakfast at the hotel',
  'Daily dinner',
  'All on-land transport (airport transfers + scheduled programme transport)',
  'Curated excursions at each destination',
  'Entry to the Wonders Speech & Awards',
  'Visa support & coordination',
  'Official meetings & ceremonies',
];

export const tourExclusions = [
  'International flights',
  'Travel insurance (strongly recommended)',
  'Lunch',
  'Personal spending, optional add-on excursions, room upgrades',
];

export const tourCancellationPolicy = [
  'A deposit or full payment will be charged at the time of booking.',
  'Payments and deposits are non-refundable if the package is cancelled.',
  'A final payment is required to confirm your package booking.',
  'Packages are non-transferable.',
];
