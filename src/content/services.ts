/**
 * The Services page — copy and plates.
 *
 * The copy is the client's final website copy
 * (SF_Muse_Website_Copy_Services_Updated.docx, SERVICES PAGE, Oct 2026),
 * with the hero and service leads revised in Pastel on 17 November.
 * Each service's paragraph runs its packages
 * together in one sentence chain ("Signature Story — from £550 per session:
 * a creative brief, …"); here they are split into lead, packages and note,
 * the words unchanged but for the capital that now starts each piece. The plates are baked from the client's delivery (Services/) by
 * scripts/home-assets.mjs into public/assets/services.
 *
 * There is no Services-page document in Sanity yet, so the page renders this
 * alone. (The homepage's service tiles keep their own copy — the doc gives
 * the homepage its own titles and summaries.)
 */
import type { Head, Plate } from './seed';

/** A Services rendition set — widths as baked by scripts/home-assets.mjs. */
function plate(
  slug: string,
  widths: number[],
  [width, height]: [number, number],
  sizes: string,
  alt: string,
): Plate {
  const at = (w: number) => `/assets/services/${slug}-${w}.webp`;
  return {
    src: at(widths[widths.length - 1]),
    srcSet: widths.map((w) => `${at(w)} ${w}w`).join(', '),
    sizes,
    width,
    height,
    alt,
  };
}

const HERO_ALT = 'A behind-the-scenes photography shoot with a camera operator and model under studio lighting, in black and white.';

export const hero = {
  title: ['Shaping Perception ', 'Through Experience'] as Head,
  texts: [
    'A Distinctive Vision. A Connected Brand Presence.',
    'SF Muse combines four complementary disciplines for luxury and premium brands. From the first idea and visual language to the website, campaign and channels that carry it into the world, we create coherent experiences guided by artistic judgement and commercial purpose. Commission one service, or combine several around a clear brief.',
  ],
  image: {
    ...plate('hero', [1600, 2400, 3000], [3000, 1621], '100vw', HERO_ALT),
    mobile: plate('hero-mobile', [800, 1081], [1081, 1621], '100vw', HERO_ALT),
  } as Plate,
};

export const create = {
  label: 'What we create',
  head: ['One Brand Story. ', 'A Clear Path To Action.'] as Head,
  /** The doc's paragraph: its first sentence is the invitation, the rest the
   *  terms every price below is read against. */
  text: 'Choose a focused package within one of our four service areas, or combine them in a tailored project.',
  terms: 'Prices shown are starting rates. Your final quote depends on project scope, deliverables and production requirements. Collaborator fees and usage rights are confirmed before booking, with additional costs itemised in your proposal.',
};

const servicePlate = (slug: string, alt: string) =>
  plate(slug, [480, 800, 1200], [1200, 1500], '(min-width: 1025px) 36vw, 92vw', alt);

/** A package and its starting rate, as the doc names them. */
export type Package = {
  name: string;
  price: string;
  text: string;
};

export type Service = {
  /** The anchor — the homepage tiles' slugs; their Learn More lands on /services#<slug>. */
  id: string;
  label: string;
  title: string;
  /** The paragraph's opening sentence. */
  text: string;
  packages: Package[];
  /** The paragraph's closing terms. */
  note: string;
  includesLabel: string;
  includes: string[];
  image: Plate;
};

export const services: Service[] = [
  {
    id: 'luxury-visual-storytelling',
    label: 'Service 1',
    title: 'The Art of Brand Presence',
    text: 'Imagery with intention. From campaign concepts to editorial photography, film and social content, we create visual stories that express a brand’s character and invite an emotional response.',
    packages: [
      { name: 'Signature Story', price: 'From £550 per session', text: 'A creative brief, visual direction and 15 edited photographs from a two-hour shoot.' },
      { name: 'Campaign World', price: 'From £1,250 per project', text: 'One campaign concept, 25 photographs and three short reels from a four-hour production session.' },
      { name: 'Muse Collaborations', price: 'Tailored quote', text: 'Photographer coordination, model sourcing or influencer partnerships for an agreed brief.' },
    ],
    note: 'Production, talent and usage requirements are confirmed before booking.',
    includesLabel: 'Includes:',
    includes: ['Brand, product & hospitality photography', 'Campaign concepts & art direction', 'Video & reels', 'Ad creative', 'Photographer coordination', 'Model sourcing', 'Influencer partnerships', 'AI-assisted visual concepts'],
    image: servicePlate('service-storytelling', 'Hands arranging visual references beside a laptop and an open editorial magazine, in black and white.'),
  },
  {
    id: 'creative-direction',
    label: 'Service 2',
    title: 'Creative Direction & Identity',
    text: 'An identity people can recognise and a story they can believe in. We develop the creative language, positioning and visual consistency that help a brand feel unmistakably itself.',
    packages: [
      { name: 'Brand Essence', price: 'From £750', text: 'Positioning, audience insight, messaging, voice and a visual direction board.' },
      { name: 'Signature Identity', price: 'From £1,850', text: 'Brand Essence plus a logo system, colour and typography guidance, four social templates and a concise brand guide.' },
      { name: 'Creative Direction Atelier', price: 'From £950', text: 'A concept, moodboard, storyboard or shot list, and production brief for one campaign; production is quoted separately.' },
    ],
    note: 'Printed brand materials, including business cards, brochures, flyers, menus, posters, signage, labels and packaging, are quoted individually. Design, paper quality and texture, size, shape, finishes and quantity determine the final price.',
    includesLabel: 'Includes:',
    includes: ['Positioning & brand storytelling', 'Audience & competitor insight', 'Logo & visual identity', 'Brand guidelines', 'Naming & packaging direction', 'Campaign creative direction', 'Print design & production coordination'],
    image: servicePlate('service-creative-direction', 'A creative director crouched over editorial prints and an open magazine spread on the floor, in black and white.'),
  },
  {
    id: 'digital-experiences',
    label: 'Service 3',
    title: 'Digital Experiences',
    text: 'A brand’s digital presence deserves the same care as its physical one. We shape websites and online journeys that balance elegance and usability, with a clear path from discovery to enquiry or purchase.',
    packages: [
      { name: 'Experience Website', price: 'From £2,250', text: 'A five-page website with copy, design, developer build and a clear enquiry journey.' },
      { name: 'Search & Discovery', price: 'From £650', text: 'An SEO audit, keyword map and agreed on-page improvements for priority pages.' },
      { name: 'App Concept', price: 'From £1,250', text: 'User journeys, a clickable prototype and a developer brief for one core use case.' },
    ],
    note: 'App development, e-commerce and complex integrations receive a tailored quote.',
    includesLabel: 'Includes:',
    includes: ['Websites & landing pages', 'Enquiry & booking journeys', 'E-commerce', 'SEO & local visibility', 'Website optimisation', 'App discovery & prototypes', 'Scoped app development'],
    image: servicePlate('service-digital', 'A sculptural black rabbit beside a laptop and smartphone on a desk, in black and white.'),
  },
  {
    id: 'intelligent-brand-growth',
    label: 'Service 4',
    title: 'Intelligent Brand Growth',
    text: 'Beautiful work deserves a purposeful route to its audience. We connect creative assets with marketing strategy, campaign planning and ongoing optimisation, so it is clear how a brand is discovered, experienced and remembered.',
    packages: [
      { name: 'Market Opportunity', price: 'From £850', text: 'Focused market research, customer insight, competitor analysis and opportunity recommendations.' },
      { name: 'Sales & Marketing Blueprint', price: 'From £1,450', text: 'A coordinated strategy with tailored customer journey, channel, lead qualification, follow-up and measurement frameworks, plus a 90-day action plan.' },
      { name: 'Business Launch Plan', price: 'From £1,100', text: 'A business plan, offer and business model, launch roadmap and a 12-month forecast built from agreed assumptions.' },
    ],
    note: 'Ongoing content starts from £450/month and social media management from £850/month; advertising and campaign delivery are scoped separately.',
    includesLabel: 'Includes:',
    includes: ['Market research', 'Sales & marketing strategy', 'Tailored frameworks', 'Business plans & startup support', 'Content creation & optimisation', 'Social media management', 'Email marketing', 'Paid advertising', 'Campaign planning, delivery & reporting'],
    image: servicePlate('service-growth', 'A person leaning over printed typography and brand-planning documents, in black and white.'),
  },
];
