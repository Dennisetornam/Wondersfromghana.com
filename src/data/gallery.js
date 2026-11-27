/**
 * Wonders Gallery — community-submitted photos & videos of families
 * signing / framing their Wonders certificates.
 *
 * Workflow:
 *   1. A visitor submits via GallerySubmitModal (Web3Forms attachment).
 *   2. Email arrives at finance@soslabour.com with the image attached.
 *   3. Editor saves the image to /public/images/gallery/ and appends
 *      an entry below — the grid picks it up on the next deploy.
 *
 * Each entry:
 *   id        unique key
 *   src       image path
 *   alt       short description
 *   caption   shown under the image on hover
 *   credit    optional attribution
 *   type      'photo' | 'video' (only photo for now)
 */
export const galleryItems = [
  // Example — replace with real submissions once they arrive
  // {
  //   id: 'g1',
  //   src: '/images/gallery/family-1.webp',
  //   alt: 'A family holding their Wonders Village certificate',
  //   caption: 'The Mensah family · Brooklyn, NY',
  //   credit: 'Submitted by Akua',
  // },
];
