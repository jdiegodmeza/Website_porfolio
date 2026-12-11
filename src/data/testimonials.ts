/**
 * Client quotes. One entry shows a single quote; two or more show
 * previous/next buttons. Keep quotes short: they're set in large type.
 */
export interface Testimonial {
  quote: string;
  name: string;
  role: string; // e.g. "Manager, Band Name" or "Booker, Venue Name"
}

export const testimonials: Testimonial[] = [
  {
    quote: '[CLIENT QUOTE]',
    name: '[NAME]',
    role: '[ROLE, BAND / VENUE]',
  },
];
