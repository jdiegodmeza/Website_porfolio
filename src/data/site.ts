/**
 * EVERY piece of personal text lives here. Edit this file, rebuild, done.
 * Anything still in [BRACKETS] is a placeholder you need to fill in.
 * (The site URL lives in astro.config.mjs because the sitemap needs it.)
 */
export const site = {
  name: 'Juan Diego Diaz',
  logo: 'Juan Diego Diaz Photo',
  businessName: 'Juan Diego Diaz Photography',
  city: 'Lima',
  country: 'Peru',
  countryCode: 'PE',

  /** Edited selects delivery time, shown in the hero and services. */
  turnaround: '3 days',

  email: '[EMAIL]',
  /** Instagram handle without the @ */
  instagram: '[INSTAGRAM]',
  /** WhatsApp number, international format, digits only, no + or spaces (e.g. 51987654321). */
  phone: '[PHONE]',
  /** Message pre-filled when someone taps the WhatsApp button. */
  whatsappMessage: "Hi Juan Diego, I have a show coming up and I'd like to check your availability.",

  seo: {
    title: 'Juan Diego Diaz | Concert Photographer in Lima',
    description:
      'Concert and live music photographer in Lima, Peru. Live coverage for artists, venues and promoters, with edited selects delivered in 3 days.',
  },

  /** "Recently shot" strip under the hero. Add or remove freely. */
  recentlyShot: ['[ARTIST 1]', '[ARTIST 2]', '[VENUE]', '[FESTIVAL / EVENT]'],
};

/** True once a value no longer contains a [PLACEHOLDER]. */
export const isSet = (value: string) => !!value && !/\[.*\]/.test(value);

export const links = {
  email: `mailto:${site.email}`,
  instagram: `https://instagram.com/${site.instagram}`,
  whatsapp: `https://wa.me/${site.phone}?text=${encodeURIComponent(site.whatsappMessage)}`,
};
