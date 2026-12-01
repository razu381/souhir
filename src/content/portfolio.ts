import type { Head, Plate } from './seed';
import type { WorkItem } from '../sanity/fetch';

// v4 §04 sets the selection; the earlier client copy supplies the project stories.
export const heading: Head = ['Selected Work. ', 'A Clear Point of View.'];
export const introduction =
  'A selection of brand-led creative work, editorial collaborations and digital experiences. Each story names the brief, the role actually undertaken, the collaborators involved and the work delivered, so the thinking behind the image is as visible as the image itself.';

function plate(slug: string, widths: number[], [width, height]: [number, number], sizes: string, alt: string): Plate {
  const at = (w: number) => `/assets/portfolio/${slug}-${w}.webp`;
  return {
    src: at(widths[widths.length - 1]),
    srcSet: widths.map((w) => `${at(w)} ${w}w`).join(', '),
    sizes, width, height, alt,
  };
}

const cardSizes = '(min-width: 1025px) 30vw, (min-width: 768px) 45vw, 90vw';
const imageSizes = '(min-width: 1440px) 90rem, 100vw';

export type PortfolioProject = {
  slug: string;
  brand: string;
  title: string;
  category: string;
  tagline: string;
  brief: string[];
  approach: string[];
  scope: string[];
  collaborators: [string, string][];
  deliverables: string[];
  card: Plate;
  image: Plate;
};

export const projects: PortfolioProject[] = [
  {
    slug: 'eternal-reflections',
    brand: 'Nucery',
    title: 'Eternal Reflections',
    category: 'Jewellery Editorial',
    tagline: 'A luxury jewellery editorial exploring modern elegance through refined visual storytelling and timeless femininity.',
    brief: [
      'Eternal Reflections was created to elevate a jewellery collection beyond traditional product photography and transform it into a luxury visual experience.',
      'The campaign focused on capturing the intimate relationship between personal style, confidence, and adornment, positioning each piece as an expression of identity rather than a simple accessory.',
    ],
    approach: [
      'The campaign embraced clean compositions, soft natural light, and elegant styling to create a sense of effortless sophistication.',
      'The craftsmanship of the jewellery remained the focal point within an atmosphere of quiet luxury.',
    ],
    scope: [
      'Concept, wardrobe styling, hair, makeup and modelling — Souhir Fhima.',
      'The jewellery was integrated into a refined editorial look, with product presentation shaped by styling and personal expression.',
    ],
    collaborators: [
      ['Brand collaboration', 'Nucery'],
      ['Photography', 'Gil D’entrecasteaux'],
    ],
    deliverables: [
      'Editorial and product-focused jewellery imagery.',
      'Visual assets for social media, website content, brand communications and editorial presentation.',
    ],
    card: plate('eternal-reflections-card', [800, 1200], [1200, 1800], cardSizes,
      'A jewellery editorial portrait with statement earrings, a black hat and a white textured jacket.'),
    image: plate('eternal-reflections', [1600, 2400], [2400, 2663], imageSizes,
      'The Nucery jewellery editorial portrait, with statement earrings, a black hat and a white textured jacket.'),
  },
  {
    slug: 'the-art-of-vision',
    brand: 'Miakistone',
    title: 'The Art of Vision',
    category: 'Eyewear Editorial',
    tagline: 'Miakistone eyewear presented through a luxury editorial approach blending fashion, lifestyle and storytelling.',
    brief: [
      'The Art of Vision presents Miakistone eyewear through a luxury editorial approach blending fashion, lifestyle and storytelling.',
      'The campaign explored how eyewear becomes an extension of personal identity—communicating confidence, elegance, and individuality.',
    ],
    approach: [
      'Inspired by luxury travel, open-air driving experiences, and contemporary fashion editorials, the campaign embraced natural light, clean compositions, and understated elegance.',
      'The visual narrative centered on freedom, confidence, and modern sophistication, positioning the eyewear as a defining accessory within a luxury lifestyle.',
    ],
    scope: [
      'Concept, wardrobe styling, hair, makeup and modelling — Souhir Fhima.',
      'The Miakistone eyewear was presented as a defining accessory within an open-air driving narrative. Photography was a creative collaboration.',
    ],
    collaborators: [
      ['Brand collaboration', 'Miakistone'],
      ['Photography', 'Gorden Tant'],
    ],
    deliverables: [
      'Eyewear editorial and lifestyle imagery.',
      'Visual content for social media, website content, brand communications and editorial presentation.',
    ],
    card: plate('the-art-of-vision-card', [800, 1200], [1200, 1800], cardSizes,
      'A woman wearing dark sunglasses in an open-top car, with warm natural light on her face.'),
    image: plate('the-art-of-vision', [1600, 2400], [2400, 1610], imageSizes,
      'The Miakistone eyewear editorial: a woman in sunglasses seated in an open-top car in natural light.'),
  },
  {
    slug: 'velocity-noir',
    brand: 'Vessita',
    title: 'Velocity Noir',
    category: 'Self-Directed Editorial / Brand Collaboration',
    tagline: 'A self-directed fashion and automotive editorial, featuring a Vessita top within a cinematic lifestyle concept.',
    brief: [
      'Velocity Noir is a self-directed editorial shoot created with a photographer, designed to merge automotive aesthetics with contemporary fashion and lifestyle storytelling. A Vessita top was integrated into the concept as part of a brand collaboration.',
    ],
    approach: [
      'Inspired by luxury fashion publications and premium automotive campaigns, the visual concept combined modern elegance, strong feminine presence, architectural lines, sunset cinematic lighting and aspirational luxury lifestyle.',
      'The resulting imagery presented the Vessita top within a cinematic lifestyle concept, creating content suitable for portfolio, editorial and digital presentation.',
    ],
    scope: [
      'Concept, wardrobe styling, hair, makeup and modelling — Souhir Fhima.',
      'The Vessita top was presented within a cinematic fashion and automotive setting.',
    ],
    collaborators: [
      ['Brand collaboration', 'Vessita'],
      ['Photography', 'Humberto Mayorga'],
    ],
    deliverables: [
      'Fashion and automotive lifestyle editorial photography.',
      'Vessita product presentation within a styled visual narrative.',
      'Visual content for portfolio, editorial and digital presentation.',
    ],
    card: plate('velocity-noir-card', [800, 1200], [1200, 1800], cardSizes,
      'A fashion editorial with a woman seated beside the raised door of a sports car at dusk.'),
    image: plate('velocity-noir', [1600, 2400], [2400, 3606], imageSizes,
      'The full Vessita fashion and automotive editorial, with a woman beside the raised door of a sports car at dusk.'),
  },
  {
    slug: 'paris-couture-editorial',
    brand: 'Venus Collection',
    title: 'Paris Couture Editorial',
    category: 'Fashion Editorial Collaboration',
    tagline: 'A couture-inspired fashion collaboration combining expressive styling, editorial storytelling and the architecture of Paris.',
    brief: [
      'Paris Couture Editorial was a luxury fashion collaboration created to showcase a couture-inspired collection against the timeless elegance of Paris. The campaign combined sophisticated styling, dramatic silhouettes, and editorial storytelling to embody modern femininity and high-fashion artistry.',
      'The objective was to produce premium visual content that elevated the designer’s brand positioning, highlighted the craftsmanship of the collection, and communicated a refined luxury aesthetic.',
    ],
    approach: [
      'Historic landmarks, grand staircases, ornate façades, and dramatic cityscapes were carefully selected to complement the collection’s sophisticated silhouettes and luxurious detailing.',
      'The visual direction emphasized luxury fashion aesthetics, editorial storytelling, elegant femininity, architectural grandeur, modern couture styling and timeless sophistication.',
    ],
    scope: [
      'Featured model and creative collaborator — Souhir Fhima.',
      'Concept, styling, hair and makeup — Souhir Fhima.',
      'Expressive posing, visual storytelling and luxury brand representation, in collaboration with the creative team.',
    ],
    collaborators: [
      ['Brand collaboration', 'Venus Collection'],
      ['Photography', 'Amek Production'],
    ],
    deliverables: [
      'Editorial fashion photography and collection imagery.',
      'Social media content.',
      'Website, promotional and brand storytelling visuals.',
    ],
    card: plate('paris-couture-editorial-card', [800, 1200], [1200, 1800], cardSizes,
      'A woman in a black couture-inspired dress seated on a Paris terrace, with the Eiffel Tower beyond.'),
    image: plate('paris-couture-editorial', [1600, 2400], [2400, 1349], imageSizes,
      'The Venus Collection Paris editorial, with a black dress, architectural details and the Eiffel Tower in the distance.'),
  },
  {
    slug: 'lumiere-skin',
    brand: 'Lumiere Skin',
    title: 'Digital Experience',
    category: 'Skincare / Shopify & E-Commerce',
    tagline: 'A luxury skincare Shopify and e-commerce experience connecting refined brand presentation with a clear customer journey.',
    brief: [
      'A premium eCommerce experience created for a luxury skincare brand seeking to elevate its digital presence and create a seamless customer journey from discovery to purchase.',
      'The brand required a digital experience that communicated trust, elegance, and product quality, with an intuitive shopping experience across all devices.',
    ],
    approach: [
      'The project combined sophisticated visual design, strategic user experience and responsive Shopify development to reflect the brand’s refined positioning while supporting future growth and scalability.',
      'Key areas of focus included luxury-focused visual direction, product storytelling and content hierarchy, mobile, tablet and desktop responsiveness, and a clear navigation and purchasing flow.',
    ],
    scope: [
      'Digital experience design and luxury brand presentation.',
      'Shopify eCommerce development.',
      'UX and customer journey strategy.',
      'Responsive website design.',
    ],
    // Contributor attribution is deferred by the user; do not invent individual roles.
    collaborators: [],
    deliverables: [
      'Shopify storefront design.',
      'Responsive layouts for desktop, tablet and mobile.',
      'Product and collection page presentation.',
      'Navigation and customer purchasing journey structure.',
    ],
    card: plate('lumiere-skin-card', [800, 1200], [1200, 1800], cardSizes,
      'The Lumiere Skin skincare storefront presented on desktop, tablet and phone screens.'),
    image: plate('lumiere-skin', [1600, 2400], [2400, 1600], imageSizes,
      'The supplied Lumiere Skin digital experience presentation across desktop, tablet and mobile screens.'),
  },
];

export const selectedWork: WorkItem[] = projects.map((project, i) => ({
  num: `01.${i + 1}`,
  title: project.title,
  category: project.slug,
  categoryLabel: project.brand,
  href: `/portfolio/${project.slug}`,
  desc: project.tagline,
  credits: [['Project type', project.category], ...project.collaborators],
  image: project.card,
}));

export const conceptIntroduction =
  'Independent editorials and personal concepts exploring beauty, hospitality, strength, fashion and the art of slowing down.';

export const concepts: WorkItem[] = [
  {
    num: '02.1', title: 'Botanical Contrast', category: 'beauty', categoryLabel: 'Beauty', href: null,
    desc: 'A beauty portrait exploring the contrast between sculpted hair, expressive makeup and natural foliage. Dark styling and rich green tones create a mood of confidence and understated drama.',
    credits: [['Project type', 'Editorial Concept'], ['Photography', 'Clarence Gabriel']],
    image: plate('botanical-contrast', [800, 1200], [1200, 1800], cardSizes,
      'A beauty portrait with sculpted hair, dramatic makeup and rich green foliage.'),
  },
  {
    num: '02.2', title: 'A Moment in Residence', category: 'hospitality', categoryLabel: 'Hospitality', href: null,
    desc: 'A styled editorial set within a hotel lounge, bringing fashion into conversation with the interior. Colour, texture and setting come together to evoke the character of a refined stay.',
    credits: [['Project type', 'Editorial Concept'], ['Photography', 'Gil D’entrecasteaux']],
    image: plate('a-moment-in-residence', [800, 1200], [1200, 1800], cardSizes,
      'A fashion editorial in a hotel lounge with warm interiors, flowers and a styled outfit.'),
  },
  {
    num: '02.3', title: 'Strength & Expression', category: 'editorial', categoryLabel: 'Editorial', href: null,
    desc: 'An editorial portrait pairing dramatic beauty styling with boxing gloves. The concept explores strength and elegance, using a close composition and dark backdrop to create an assertive visual presence.',
    credits: [['Project type', 'Editorial Concept'], ['Photography', 'John Miller']],
    image: plate('strength-expression', [800, 1200], [1200, 1800], cardSizes,
      'An editorial beauty portrait with boxing gloves, dramatic eye makeup and a dark backdrop.'),
  },
  {
    num: '02.4', title: 'After Hours', category: 'fashion', categoryLabel: 'Fashion', href: null,
    desc: 'A fashion story framed by the sculptural lines of a luxury car. Statement styling, an evening setting and a confident pose create a bold, cinematic mood.',
    credits: [['Project type', 'Editorial Concept'], ['Photography', 'Humberto Mayorga']],
    image: plate('after-hours', [800, 1152], [1152, 1728], cardSizes,
      'An evening fashion editorial framed by the raised door and sculptural lines of a sports car.'),
  },
  {
    num: '02.5', title: 'The Art of Slowing Down', category: 'lifestyle', categoryLabel: 'Lifestyle', href: null,
    desc: 'A quiet lifestyle story centred on a moment of reading in a lounge. Black-and-white photography draws attention to light, texture and gesture, expressing luxury through ease and atmosphere.',
    credits: [['Project type', 'Editorial Concept'], ['Photography', 'Gil D’entrecasteaux']],
    image: plate('the-art-of-slowing-down', [800, 1200], [1200, 800],
      '(min-width: 768px) 62vw, 90vw', 'A black-and-white photograph of a woman reading beside a window in a lounge.'),
  },
];
