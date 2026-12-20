import type { Plate } from './seed';

const parisAlt = 'Souhir Fhima in a black dress on a Paris balustrade, with the Eiffel Tower beyond.';

export const parisHero: Plate = {
  src: '/assets/editorial/paris-hero-1900.webp',
  width: 1900,
  height: 1319,
  alt: parisAlt,
  mobile: {
    src: '/assets/editorial/paris-hero-mobile-1000.webp',
    srcSet: '/assets/editorial/paris-hero-mobile-1000.webp 1000w',
    sizes: '100vw',
    width: 1000,
    height: 950,
    alt: parisAlt,
  },
};

const moevir = {
  title: 'Glamour and Sport',
  publication: 'Moevir, June 2026',
  photography: 'Peechstreetmodels, John Miller, Philip',
};

const quadro = {
  title: 'Glamour and Fashion',
  publication: 'Quadro, December 2025',
  photography: 'Philipkool6759, Terry Noonan, Eddie Stringer, Peechstreetmodels, Gordon Tant, Clarence Gabriel, Endless Dream, Amek Production',
};

export const galleryCredits = [moevir, quadro];

export const gallery = [
  { story: moevir, image: { src: '/assets/editorial/m79.webp', width: 1000, height: 1251, alt: 'A woman in a blue shirt, black tie and leather skirt seated against stone columns.' } },
  { story: quadro, image: { src: '/assets/editorial/q5.webp', width: 1000, height: 1165, alt: 'A woman in a dark suit, tie and leather gloves looking upward.' } },
  { story: moevir, image: { src: '/assets/editorial/m83.webp', width: 1000, height: 1139, alt: 'A black-and-white portrait of a woman in a white shirt pulling a chair along the shoreline.' } },
  { story: quadro, image: { src: '/assets/editorial/q4.webp', width: 1000, height: 1061, alt: 'A woman in a long black dress standing before tall iron gates.' } },
];

export const editorialQuote =
  'Every published editorial featured here represents a journey of collaboration between vision, creativity, storytelling and creative direction.';
