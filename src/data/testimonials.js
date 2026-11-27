/**
 * Video testimonials shown in the Testimonial section.
 * Add more entries and they appear automatically (one is featured at a time).
 *
 * Each entry:
 *   id           unique key
 *   video        path to mp4 in /public/videos
 *   poster       still frame for loading state
 *   aspect       'portrait' | 'landscape' | 'square'  (controls frame styling)
 *   quote        pull-quote text
 *   author       reviewer name
 *   location     short attribution line (city, role, etc.)
 *   rating       1–5 star rating shown above the quote
 */
export const testimonials = [
  {
    id: 'testimonial-2',
    video: '/videos/testimonial-2.mp4?v=2026-11-02',
    poster: '/videos/testimonial-2-poster.webp',
    aspect: 'portrait',
    quote:
      'Holding the bilingual edition felt like holding a piece of home for the very first time — my daughter read her Dangme name out loud.',
    author: 'A Wonder Family',
    location: 'With the Dangme bilingual edition',
    rating: 5,
  },
  {
    id: 'testimonial-1',
    video: '/videos/testimonial-1.mp4?v=2026-11-02',
    poster: '/videos/testimonial-1-poster.webp',
    aspect: 'portrait',
    quote:
      'A story that opened my daughter\'s world to Ghana — she now asks for her kradin every morning. We pre-ordered all three.',
    author: 'A Wonder Family',
    location: 'Brooklyn · New York',
    rating: 5,
  },
];
