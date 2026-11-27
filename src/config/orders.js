/**
 * Book ordering switch.
 *
 * Ordering is paused while the series changes (now four books). Set a flag
 * back to `true` to bring that product's bulk pre-order button and form
 * back exactly as before — nothing else needs to change.
 */
export const ordersOpen = {
  series: false, // the 4-book Wonders series (Bulk Pre-order button + form)
  colouring: false, // the Just One Wish colouring books
};

export const ordersPaused = {
  label: 'Ordering paused',
  title: 'New editions are on the way.',
  text: 'We\'re updating the series to four books, so ordering is paused for now. Join the community to be the first to know when orders reopen.',
};
