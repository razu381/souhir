import type { Head, Plate } from './seed';
import type { WorkItem } from '../sanity/fetch';

// The copy is SF_Muse_Portfolio_Razu.docx (December 2026), word for word.
export const heading: Head = ['Crafted for Brands ', 'That Desire Distinction.'];
export const introduction =
  'A curated selection of work exploring the intersection of luxury, culture, storytelling and modern brand experience.';

function plate(slug: string, widths: number[], [width, height]: [number, number], sizes: string, alt: string): Plate {
  const at = (w: number) => `/assets/portfolio/${slug}-${w}.webp`;
  return {
    src: at(widths[widths.length - 1]),
    srcSet: widths.map((w) => `${at(w)} ${w}w`).join(', '),
    sizes, width, height, alt,
  };
}

const cardSizes = '(min-width: 1025px) 30vw, (min-width: 768px) 45vw, 90vw';
const wideSizes = '(min-width: 1025px) 62vw, (min-width: 768px) 45vw, 90vw';
const landscapeSizes = '(min-width: 768px) 62vw, 100vw';
const portraitSizes = '(min-width: 768px) 52vw, 100vw';

export type Block =
  | string
  | { list: string[] }
  /** Numbered 01, 02… unless a point carries its own label. */
  | { items: { label?: string; title: string; text: string[] }[] };

export type PortfolioProject = {
  slug: string;
  /** One of `portfolioFilters`, by label. */
  category: string;
  title: string;
  cardTitle: string;
  tagline: string;
  subtitle: string;
  /** The client requires this wording, so a concept never reads as client work. */
  status: string;
  sections: { title: string; blocks: Block[] }[];
  closing: Head;
  details: [string, string][];
  link?: { label: string; href: string };
  image: Plate;
  /** Where the hero crop holds, as an object-position; centred unless the subject needs it. */
  focus?: string;
};

export const projects: PortfolioProject[] = [
  {
    slug: 'reeva-identity',
    category: 'Brand Strategy & Identity',
    title: 'Reeva™ — The Identity of Intelligence',
    cardTitle: 'Reeva™ — The Identity of Intelligence',
    tagline: 'A distinctive brand identity translating strategic intelligence, technological innovation and commercial ambition into a refined visual language.',
    subtitle: 'Strategic Clarity. Visual Distinction.',
    status: 'Founder-led brand development project.',
    sections: [
      {
        title: 'Overview',
        blocks: [
          'Reeva™ is a consulting-led marketing and sales business operating at the intersection of artificial intelligence, business strategy and commercial growth.',
          'The brand was founded on the belief that sustainable growth requires structure, intelligence and strategic clarity.',
          'The creative ambition was to translate this philosophy into a distinctive identity that communicates authority, innovation and expertise while retaining a sophisticated, human dimension.',
        ],
      },
      {
        title: 'The Challenge',
        blocks: [
          'Within an increasingly competitive consulting and technology landscape, many businesses rely on conventional visual identities and complex technical messaging.',
          'The challenge was to establish a brand capable of communicating sophisticated expertise with clarity, differentiating Reeva™ from conventional AI consultancies and building a consistent presence across physical and digital environments.',
          'The objective extended beyond visual recognition. It was to establish a distinctive identity aligned with the business’s strategic positioning and commercial ambitions.',
        ],
      },
      {
        title: 'The Strategy',
        blocks: [
          'The brand strategy was developed around four complementary dimensions.',
          { items: [
            { title: 'Brand Positioning', text: ['Establishing Reeva™ as a consulting-led growth partner, where artificial intelligence supports strategic thinking rather than replaces it.'] },
            { title: 'Brand Narrative', text: ['Developing a confident, considered tone of voice that communicates the value of structured and intelligent business growth.'] },
            { title: 'Visual Differentiation', text: ['Moving beyond predictable technology aesthetics to establish a contemporary identity defined by precision, authority and refinement.'] },
            { title: 'Brand Consistency', text: ['Creating a coherent visual and verbal language capable of supporting the business across multiple touchpoints as it evolves.'] },
          ] },
        ],
      },
      {
        title: 'The Visual Identity',
        blocks: [
          'The visual language reflects the principles at the heart of Reeva™: intelligence, precision and clarity.',
          { items: [
            { title: 'The Wordmark', text: ['A distinctive geometric wordmark creates a recognisable visual signature. Its minimalist construction reflects structure, progression and forward thinking.'] },
            { title: 'Colour Direction', text: ['A deep navy palette communicates authority, stability and intelligence, complemented by lighter tones that introduce clarity and balance.'] },
            { title: 'Typography', text: ['The contrast between refined editorial serif typography and contemporary sans-serif type creates a balance between strategic sophistication and modern functionality.'] },
            { title: 'Art Direction', text: ['Architectural influences, restrained compositions, refined materials and geometric forms establish a visual environment that reflects the brand’s structured approach to growth.'] },
          ] },
        ],
      },
      {
        title: 'Brand Applications',
        blocks: [
          'The identity extends across physical and digital touchpoints, creating a consistent expression of the brand through:',
          { list: [
            'Corporate stationery and business cards',
            'Digital brand environments',
            'Corporate communications',
            'Strategic presentations',
            'Editorial and marketing materials',
          ] },
          'Each application reinforces the relationship between the brand’s strategic positioning and its visual expression.',
        ],
      },
      {
        title: 'The Outcome',
        blocks: [
          'The result is a contemporary brand identity that brings together strategic authority, technological intelligence and visual distinction.',
          'Through a considered combination of positioning, messaging and design, Reeva™ establishes a coherent identity capable of communicating a complex business proposition with clarity and confidence.',
        ],
      },
    ],
    closing: ['An identity designed not simply to be recognised, ', 'but to communicate the intelligence behind the business.'],
    details: [
      ['Industry', 'AI, Consulting & Professional Services'],
      ['Project Type', 'Brand Strategy & Visual Identity'],
      ['Scope', 'Brand Positioning · Brand Narrative · Visual Identity · Art Direction · Brand Applications'],
      ['Brand', 'Reeva™'],
      ['Project Status', 'Founder-led Brand Development'],
    ],
    image: plate('reeva-identity-story', [800, 1500], [1500, 1000], landscapeSizes,
      'Reeva stationery in navy and stone: a presentation box, letterhead, envelope, business cards and pen.'),
  },
  {
    slug: 'reeva-intelligence-platform',
    category: 'AI & Innovation',
    title: 'Reeva™ Intelligence Platform',
    cardTitle: 'Reeva™ — Growth Intelligence Interface Concept',
    tagline: 'An intelligent growth architecture concept exploring how artificial intelligence, data and strategic insight can transform business complexity into commercial clarity.',
    subtitle: 'AI-Powered Growth Architecture',
    status: 'Founder-led innovation project. The dashboard presented is an interface concept using illustrative data. The proposed capabilities reflect the design vision rather than a fully operational software platform.',
    sections: [
      {
        title: 'Overview',
        blocks: [
          'Reeva™ is a consulting-led marketing and sales business exploring the intersection of artificial intelligence, commercial strategy and executive decision-making.',
          'The Growth Intelligence Interface Concept was developed to explore how fragmented business information could be transformed into meaningful intelligence through a unified digital environment.',
          'The project reflects a fundamental belief: the value of technology lies not in the volume of information it produces, but in the clarity and direction it provides.',
        ],
      },
      {
        title: 'The Challenge',
        blocks: [
          'Modern businesses generate significant volumes of information across marketing, sales, customer relationships and operational systems.',
          'Yet disconnected platforms, inconsistent reporting and fragmented workflows often prevent decision-makers from developing a clear understanding of business performance.',
          'The challenge was to conceptualise an intelligence environment that could bring these different dimensions together, simplifying complexity without losing strategic depth.',
        ],
      },
      {
        title: 'The Strategy',
        blocks: [
          'The concept was developed around four complementary pillars.',
          { items: [
            { title: 'AI-Powered Analytics', text: ['Exploring how advanced analysis and predictive modelling could transform business data into actionable intelligence.'] },
            { title: 'Decision Intelligence', text: ['Structuring information around meaningful commercial indicators to support informed executive decision-making.'] },
            { title: 'Growth Architecture', text: ['Connecting marketing, sales and operational performance within a coherent framework designed to identify opportunities for sustainable growth.'] },
            { title: 'Intelligent Automation', text: ['Exploring how AI-supported workflows could reduce operational friction, improve consistency and enable more efficient business processes.'] },
          ] },
        ],
      },
      {
        title: 'The Intelligence Interface',
        blocks: [
          'The visual concept translates complex business information into a refined, accessible executive environment.',
          'Rather than overwhelming users with data, the interface prioritises information hierarchy, intuitive navigation and strategic relevance.',
          'The proposed environment explores:',
          { list: [
            'Executive performance dashboards',
            'Marketing and sales intelligence',
            'Predictive growth forecasting',
            'Customer behaviour analysis',
            'Revenue and opportunity visualisation',
            'Intelligent reporting and workflow automation',
          ] },
          'Each element is conceived to support a clearer understanding of business performance and the relationship between strategic decisions and commercial outcomes.',
        ],
      },
      {
        title: 'Design Direction',
        blocks: [
          'The interface extends Reeva’s visual identity into an intelligence-led digital environment.',
          { items: [
            { title: 'Visual Language', text: ['A restrained navy palette, geometric structures and precise visual compositions communicate intelligence, stability and technological sophistication.'] },
            { title: 'Information Architecture', text: ['A structured hierarchy organises complex information around strategic priorities, making key performance indicators easier to interpret.'] },
            { title: 'User Experience', text: ['The proposed experience prioritises clarity, accessibility and purposeful interaction, allowing technology to support rather than complicate decision-making.'] },
            { title: 'Human-Led Intelligence', text: ['Artificial intelligence is positioned as an enabler of human judgement, with strategic oversight remaining central to the experience.'] },
          ] },
        ],
      },
      {
        title: 'Intended Impact',
        blocks: [
          'The proposed intelligence environment explores how businesses could:',
          { list: [
            'Improve strategic visibility across marketing and sales.',
            'Identify commercial opportunities more proactively.',
            'Reduce operational inefficiencies.',
            'Strengthen the connection between data and decision-making.',
            'Establish a more structured foundation for sustainable growth.',
          ] },
        ],
      },
      {
        title: 'Concept Outcome',
        blocks: [
          'The result is a growth intelligence interface concept that brings together business strategy, technological innovation and considered digital design.',
          'Reeva™ explores a future in which intelligence is not simply reported, but structured around the decisions that shape business performance.',
        ],
      },
    ],
    closing: ['A vision of technology designed around ', 'human ambition, strategic clarity and intelligent growth.'],
    details: [
      ['Industry', 'Artificial Intelligence, Consulting & Professional Services'],
      ['Project Type', 'AI & Innovation'],
      ['Scope', 'AI Strategy · Growth Intelligence · Interface Concept · Information Architecture · Data Visualisation · Intelligent Automation'],
      ['Brand', 'Reeva™'],
      ['Project Status', 'Founder-led Innovation & Interface Concept'],
    ],
    image: plate('reeva-intelligence-platform-story', [800, 1500], [1500, 1000], landscapeSizes,
      'The Reeva website on a desktop screen, with the line “Growth, designed not improvised” beside a rising blue graph.'),
    focus: '80% 50%',
  },
  {
    slug: 'paris-couture-editorial',
    category: 'Campaign & Content',
    title: 'Parisian Reverie',
    cardTitle: 'Parisian Reverie',
    tagline: 'A luxury fashion editorial where Parisian architecture, couture-inspired silhouettes and contemporary femininity come together through considered visual storytelling.',
    subtitle: 'Paris Couture Editorial | Venus Collection',
    status: 'Luxury fashion editorial and creative brand collaboration.',
    sections: [
      {
        title: 'Overview',
        blocks: [
          'Set against the architectural elegance of Paris, Parisian Reverie explores the relationship between fashion, culture and feminine expression.',
          'Created in collaboration with Venus Collection, the editorial brings couture-inspired designs into an environment where heritage meets contemporary style.',
          'Through expressive silhouettes, sophisticated styling and carefully considered compositions, the project presents fashion as more than clothing — as an expression of identity, artistry and presence.',
        ],
      },
      {
        title: 'The Opportunity',
        blocks: [
          'Luxury fashion requires a visual language that extends beyond conventional product presentation.',
          'The objective was to create an editorial narrative that highlights the character and craftsmanship of the collection while communicating an aspirational brand aesthetic.',
          'Paris provided a natural setting for this vision, offering an architectural and cultural backdrop that complemented the designer’s creative expression.',
        ],
      },
      {
        title: 'Creative Direction',
        blocks: [
          'The concept was inspired by the dialogue between architectural grandeur and the fluidity of couture.',
          'Historic façades, grand staircases and elegant urban settings became integral elements of the visual narrative, creating a sense of scale, movement and sophistication.',
          'The creative direction focused on four complementary dimensions.',
          { items: [
            { title: 'Fashion as Expression', text: ['Presenting the collection through confident poses and expressive movement that communicate individuality and feminine strength.'] },
            { title: 'Architecture as Storytelling', text: ['Using the character of Paris to create atmosphere, depth and a distinctive sense of place.'] },
            { title: 'Editorial Styling', text: ['Developing a cohesive aesthetic through wardrobe styling, hair, makeup and considered attention to detail.'] },
            { title: 'Luxury Brand Representation', text: ['Translating the designer’s collection into an aspirational visual narrative while preserving its distinctive character.'] },
          ] },
        ],
      },
      {
        title: 'Creative Contribution',
        blocks: [
          'The project brought together concept development, styling, modelling and photographic collaboration.',
          'Souhir Fhima contributed to the creative concept, wardrobe styling, hair, makeup and modelling, working alongside Amek Production to translate the collection into a cohesive editorial story.',
          'Each visual element was considered in relation to the garments, their silhouettes and the surrounding architecture.',
          'The intention was to create imagery that communicates not only the beauty of the collection but also the atmosphere and identity associated with it.',
        ],
      },
      {
        title: 'Campaign Assets',
        blocks: [
          'The collaboration produced a collection of fashion editorial imagery suitable for:',
          { list: [
            'Luxury fashion campaigns',
            'Editorial and portfolio presentations',
            'Social media content',
            'Website and promotional materials',
            'Visual brand storytelling',
          ] },
          'The resulting imagery offers a consistent creative language that can support the collection across different brand communication channels.',
        ],
      },
      {
        title: 'The Outcome',
        blocks: [
          'Parisian Reverie brought the Venus Collection into a distinctive Parisian fashion narrative, combining contemporary femininity with the enduring character of the city.',
          'The project demonstrates how location, styling, creative collaboration and visual storytelling can work together to communicate the personality of a fashion brand.',
        ],
      },
    ],
    closing: ['An editorial where couture meets culture, ', 'and elegance becomes a form of expression.'],
    details: [
      ['Industry', 'Luxury Fashion & Couture'],
      ['Project Type', 'Fashion Editorial & Creative Collaboration'],
      ['Scope', 'Creative Concept · Editorial Styling · Visual Storytelling · Brand Representation · Modelling'],
      ['Location', 'Paris, France'],
      ['Concept, Styling, Hair, Makeup & Modelling', 'Souhir Fhima'],
      ['Photography', 'Amek Production'],
      ['Brand Collaboration', 'Venus Collection'],
    ],
    image: plate('paris-couture-editorial-story', [800, 1600, 2400], [2400, 1349], landscapeSizes,
      'Souhir Fhima in a black tulle dress seated on a Paris balustrade, with the Eiffel Tower beyond.'),
    focus: '14% 50%',
  },
  {
    slug: 'eternal-reflections',
    category: 'Campaign & Content',
    title: 'Eternal Reflections',
    cardTitle: 'Eternal Reflections',
    tagline: 'A luxury jewellery editorial exploring the relationship between adornment, personal identity and timeless femininity through refined visual storytelling.',
    subtitle: 'The Art of Adornment | Nucery Jewellery',
    status: 'Jewellery editorial and creative brand collaboration.',
    sections: [
      {
        title: 'Overview',
        blocks: [
          'Eternal Reflections explores jewellery as an intimate expression of personality, confidence and individual style.',
          'Featuring Nucery, the editorial moves beyond conventional product photography to present jewellery within a carefully considered visual narrative.',
          'Through understated styling, soft tones and refined compositions, the project captures the relationship between the wearer and the pieces she chooses to express herself.',
        ],
      },
      {
        title: 'The Opportunity',
        blocks: [
          'In a competitive jewellery market, craftsmanship and product beauty alone are not always enough to establish distinction.',
          'Visual storytelling offers brands an opportunity to create a deeper emotional connection with their audience, presenting jewellery not simply as an accessory but as something personal and meaningful.',
          'The objective was to develop editorial imagery that reflects the character of the collection while supporting a refined and aspirational brand presence.',
        ],
      },
      {
        title: 'Creative Direction',
        blocks: [
          'The creative concept centred on the ritual of adornment and the quiet confidence associated with personal style.',
          'Inspired by contemporary luxury editorials, the visual direction embraced simplicity, delicate details and an understated sense of elegance.',
          'Four complementary principles shaped the experience.',
          { items: [
            { title: 'The Beauty of Detail', text: ['Drawing attention to the jewellery through considered styling, composition and product presentation.'] },
            { title: 'Personal Expression', text: ['Exploring how jewellery becomes part of an individual’s identity, communicating character without words.'] },
            { title: 'Quiet Luxury', text: ['Creating a refined visual atmosphere through soft lighting, restrained styling and natural expression.'] },
            { title: 'Editorial Storytelling', text: ['Presenting the collection within a cohesive narrative that connects product aesthetics with emotion and lifestyle.'] },
          ] },
        ],
      },
      {
        title: 'Creative Contribution',
        blocks: [
          'Souhir Fhima developed the editorial concept, wardrobe styling, hair, makeup and modelling in photographic collaboration with Gil D’entrecasteaux.',
          'The creative approach focused on establishing a harmonious relationship between the jewellery, styling and feminine expression.',
          'Every detail was considered to complement the collection without distracting from its individual character.',
        ],
      },
      {
        title: 'Campaign Assets',
        blocks: [
          'The collaboration produced a curated collection of editorial and product-focused imagery suitable for:',
          { list: [
            'Jewellery brand storytelling',
            'Social media content',
            'Website and digital brand environments',
            'Editorial presentations',
            'Promotional and marketing communications',
          ] },
          'The visual consistency of the editorial allows the imagery to support different brand communication touchpoints while maintaining a recognisable aesthetic.',
        ],
      },
      {
        title: 'The Outcome',
        blocks: [
          'Eternal Reflections presents Nucery jewellery through an intimate visual narrative centred on individuality, elegance and self-expression.',
          'The resulting imagery demonstrates how thoughtful styling and editorial storytelling can transform product presentation into a more emotionally engaging brand experience.',
        ],
      },
    ],
    closing: ['An exploration of jewellery not simply as something we wear, ', 'but as something that reflects who we are.'],
    details: [
      ['Industry', 'Luxury Jewellery'],
      ['Project Type', 'Jewellery Editorial & Creative Collaboration'],
      ['Scope', 'Creative Concept · Editorial Styling · Product Presentation · Visual Storytelling · Modelling'],
      ['Location', 'London, United Kingdom'],
      ['Concept, Styling, Hair, Makeup & Modelling', 'Souhir Fhima'],
      ['Photography', 'Gil D’entrecasteaux'],
      ['Brand Collaboration', 'Nucery'],
    ],
    image: plate('eternal-reflections-story', [800, 1379], [1379, 2069], portraitSizes,
      'Souhir Fhima in a black beret with a net veil, statement earrings and a white tweed jacket, one hand against a stone column.'),
  },
  {
    slug: 'the-art-of-vision',
    category: 'Campaign & Content',
    title: 'The Art of Vision',
    cardTitle: 'The Art of Vision',
    tagline: 'A luxury eyewear editorial exploring individuality, freedom and contemporary elegance through aspirational lifestyle storytelling.',
    subtitle: 'A Perspective on Individuality | Miakistone Eyewear',
    status: 'Self-directed fashion and lifestyle editorial featuring a brand collaboration with Miakistone.',
    sections: [
      {
        title: 'Overview',
        blocks: [
          'The Art of Vision explores eyewear as an extension of personal identity and individual expression.',
          'Featuring Miakistone, the editorial brings together contemporary fashion, open-air driving and natural light to present eyewear within a refined lifestyle narrative.',
          'Rather than focusing exclusively on product functionality, the project explores the emotional and aesthetic significance of eyewear as a defining element of personal style.',
        ],
      },
      {
        title: 'The Opportunity',
        blocks: [
          'In an increasingly competitive eyewear market, visual differentiation plays an important role in shaping brand perception.',
          'Beyond functionality, eyewear offers consumers a way to express their personality, confidence and aesthetic preferences.',
          'The creative objective was to present the collection within an aspirational lifestyle environment, developing imagery that connects the product with a distinctive sense of identity and freedom.',
        ],
      },
      {
        title: 'Creative Direction',
        blocks: [
          'Inspired by luxury travel, contemporary fashion editorials and the freedom of the open road, the concept embraced natural light, clean compositions and effortless elegance.',
          'The visual direction was developed around four complementary principles.',
          { items: [
            { title: 'Eyewear as Identity', text: ['Presenting eyewear as a defining accessory that communicates individuality, character and confidence.'] },
            { title: 'Product-Led Storytelling', text: ['Integrating the collection into a lifestyle narrative while maintaining the eyewear as the central visual focus.'] },
            { title: 'Effortless Sophistication', text: ['Creating a refined aesthetic through considered styling, natural expression and understated elegance.'] },
            { title: 'The Freedom of Perspective', text: ['Using the open-air setting and automotive environment to evoke independence, discovery and movement.'] },
          ] },
        ],
      },
      {
        title: 'Creative Contribution',
        blocks: [
          'Souhir Fhima developed the creative concept, wardrobe styling, hair, makeup and modelling in photographic collaboration with Gorden Tant.',
          'The editorial was independently conceived, with Miakistone eyewear integrated into the creative narrative as part of a brand collaboration.',
          'The styling, environment and visual expression were considered in relation to the eyewear, allowing the product to retain its distinctive character within a broader lifestyle experience.',
        ],
      },
      {
        title: 'Campaign Assets',
        blocks: [
          'The collaboration produced a collection of editorial and lifestyle imagery suitable for:',
          { list: [
            'Eyewear brand campaigns',
            'Product and lifestyle storytelling',
            'Social media content',
            'Website and digital brand communications',
            'Editorial and promotional materials',
          ] },
          'The resulting imagery offers a cohesive visual language that connects product presentation with aspirational lifestyle communication.',
        ],
      },
      {
        title: 'The Outcome',
        blocks: [
          'The Art of Vision presents Miakistone eyewear through a visual narrative shaped by freedom, confidence and contemporary style.',
          'The project demonstrates how considered creative direction and lifestyle storytelling can communicate the emotional appeal of a fashion accessory beyond its functional purpose.',
        ],
      },
    ],
    closing: ['Because eyewear is not simply about how we see the world, ', 'but how we choose to be seen.'],
    details: [
      ['Industry', 'Eyewear, Fashion & Luxury Accessories'],
      ['Project Type', 'Eyewear Editorial & Creative Collaboration'],
      ['Scope', 'Creative Concept · Editorial Styling · Product Presentation · Lifestyle Storytelling · Modelling'],
      ['Concept, Styling, Hair, Makeup & Modelling', 'Souhir Fhima'],
      ['Photography', 'Gorden Tant'],
      ['Brand Collaboration', 'Miakistone Eyewear'],
    ],
    image: plate('the-art-of-vision-story', [800, 1600, 2400], [2400, 1610], landscapeSizes,
      'Souhir Fhima in dark sunglasses in an open-top car, with warm natural light on her face.'),
  },
  {
    slug: 'velocity-noir',
    category: 'Campaign & Content',
    title: 'Velocity Noir',
    cardTitle: 'Velocity Noir',
    tagline: 'A cinematic luxury lifestyle editorial exploring the intersection of automotive design, contemporary fashion and the freedom of self-expression.',
    subtitle: 'Where Style Meets Motion | Featuring Vessita',
    status: 'Self-directed automotive lifestyle editorial featuring a fashion brand collaboration with Vessita.',
    sections: [
      {
        title: 'Overview',
        blocks: [
          'Velocity Noir explores the relationship between automotive aesthetics, contemporary fashion and personal identity.',
          'Conceived as a cinematic editorial, the project brings together sculptural automotive lines, statement styling and the atmospheric warmth of the evening light.',
          'Featuring a piece from Vessita, the editorial explores how fashion can become part of a broader luxury lifestyle narrative, where confidence, freedom and individuality define the experience.',
        ],
      },
      {
        title: 'The Opportunity',
        blocks: [
          'Luxury automotive communication often centres on engineering, performance and technical excellence.',
          'Velocity Noir explores an alternative perspective — one that places human emotion, personal style and aspiration at the centre of the visual experience.',
          'The creative objective was to develop imagery that connects automotive design and fashion through a shared language of distinction, character and desire.',
        ],
      },
      {
        title: 'Creative Direction',
        blocks: [
          'Inspired by contemporary fashion editorials and cinematic automotive campaigns, the concept was built around the interplay between sculptural design and feminine presence.',
          'The visual direction embraced dramatic contrasts, architectural lines, sunset lighting and confident styling to establish a distinctive atmosphere.',
          'Four creative principles shaped the editorial.',
          { items: [
            { title: 'Sculptural Elegance', text: ['Exploring the relationship between automotive design, fashion silhouettes and visual composition.'] },
            { title: 'Cinematic Atmosphere', text: ['Using natural evening light, shadow and contrast to create depth, drama and emotional intensity.'] },
            { title: 'Fashion as Attitude', text: ['Integrating Vessita into a broader lifestyle narrative defined by confidence, individuality and contemporary femininity.'] },
            { title: 'Aspirational Storytelling', text: ['Presenting luxury through the emotions and experiences associated with it, rather than through product features alone.'] },
          ] },
        ],
      },
      {
        title: 'Creative Contribution',
        blocks: [
          'Souhir Fhima developed the creative concept, wardrobe styling, hair, makeup and modelling in photographic collaboration with Humberto Mayorga.',
          'The editorial was independently conceived, with a Vessita fashion piece integrated into the visual narrative as part of a brand collaboration.',
          'The creative approach focused on establishing a cohesive relationship between fashion, automotive aesthetics, lighting and personal expression.',
        ],
      },
      {
        title: 'Campaign Assets',
        blocks: [
          'The project produced a collection of cinematic lifestyle imagery suitable for:',
          { list: [
            'Luxury automotive and lifestyle communications',
            'Fashion editorial content',
            'Brand storytelling',
            'Social media and digital campaigns',
            'Editorial and portfolio presentations',
          ] },
          'The imagery explores a creative language that can be adapted across fashion, automotive and premium lifestyle sectors.',
        ],
      },
      {
        title: 'The Outcome',
        blocks: [
          'Velocity Noir demonstrates how different expressions of luxury can coexist within a single visual narrative.',
          'By combining automotive aesthetics with contemporary fashion and cinematic storytelling, the editorial presents an experience defined by character, confidence and emotional appeal.',
        ],
      },
    ],
    closing: ['A visual encounter between the elegance of design ', 'and the freedom of individuality.'],
    details: [
      ['Industry', 'Automotive, Fashion & Luxury Lifestyle'],
      ['Project Type', 'Self-Directed Lifestyle Editorial & Creative Collaboration'],
      ['Scope', 'Creative Concept · Art Direction · Wardrobe Styling · Cinematic Storytelling · Modelling'],
      ['Concept, Styling, Hair, Makeup & Modelling', 'Souhir Fhima'],
      ['Photography', 'Humberto Mayorga'],
      ['Brand Collaboration', 'Vessita'],
    ],
    image: plate('velocity-noir-story', [800, 1126], [1126, 1688], portraitSizes,
      'Souhir Fhima seated in a sports car beneath its raised door at dusk.'),
  },
  {
    slug: 'halden-orthodontics',
    category: 'Digital Experience',
    title: 'Halden Orthodontics',
    cardTitle: 'Halden Orthodontics — Intelligent Healthcare Experience',
    tagline: 'A patient-centred digital experience connecting clinical education, interactive storytelling and intelligent appointment booking through thoughtful design.',
    subtitle: 'Where Digital Innovation Meets Patient Experience',
    status: 'Demonstration website for a fictional orthodontic practice, exploring digital patient engagement and intelligent appointment booking.',
    sections: [
      {
        title: 'Overview',
        blocks: [
          'Halden Orthodontics explores a contemporary approach to healthcare communication, bringing together digital design, patient education and interactive technology.',
          'The concept moves beyond the conventional healthcare website to create an intuitive environment where patients can discover treatments, understand clinical processes and approach their first consultation with greater confidence.',
          'The experience is built around a simple principle: healthcare should feel understandable, approachable and personal from the very first interaction.',
        ],
      },
      {
        title: 'The Challenge',
        blocks: [
          'Healthcare websites often present complex clinical information through technical language, static content and fragmented navigation.',
          'For prospective patients, this can create uncertainty and unnecessary friction when exploring treatment options or considering a consultation.',
          'The challenge was to conceptualise a digital experience that balances clinical credibility with emotional reassurance, making information more accessible while establishing a clear pathway towards appointment enquiries.',
        ],
      },
      {
        title: 'The Strategy',
        blocks: [
          'The experience was developed around four complementary dimensions.',
          { items: [
            { title: 'Human-Centred Design', text: ['Structuring the digital journey around patient needs, concerns and expectations rather than clinical information alone.'] },
            { title: 'Interactive Storytelling', text: ['Transforming complex treatment processes into engaging visual narratives that make unfamiliar procedures easier to understand.'] },
            { title: 'Digital Trust & Transparency', text: ['Supporting informed decisions through clear communication, structured treatment information and consultation guidance.'] },
            { title: 'Intelligent Patient Engagement', text: ['Connecting treatment discovery with a conversational booking experience designed to simplify appointment enquiries.'] },
          ] },
        ],
      },
      {
        title: 'Creative & Digital Direction',
        blocks: [
          'The visual direction balances clinical precision with a contemporary, approachable aesthetic.',
          'A considered information hierarchy, refined compositions and purposeful visual elements create an environment designed to communicate professionalism without feeling impersonal.',
          'The experience prioritises three essential qualities: clarity, reassurance and ease of interaction.',
          'Every design element serves a purpose within the wider patient journey, connecting visual identity with functionality and communication.',
        ],
      },
      {
        title: 'The Digital Experience',
        blocks: [
          'A central feature of the demonstration is the interactive six-stage aligner manufacturing journey.',
          { items: [
            { title: 'Scan', text: [] },
            { title: 'Plan', text: [] },
            { title: 'Print', text: [] },
            { title: 'Form', text: [] },
            { title: 'Trim', text: [] },
            { title: 'Fit', text: [] },
          ] },
          'Through visual storytelling, the experience introduces patients to the technology and processes behind orthodontic treatment, making clinical information more approachable.',
          'The wider digital experience incorporates:',
          { list: [
            'Interactive treatment education',
            'Structured patient discovery journeys',
            'Treatment-specific enquiry pathways',
            'First-consultation guidance',
            'Conversational appointment booking',
            'Patient-centred content architecture',
            'Conversion-oriented calls to action',
          ] },
          'Together, these elements explore how digital design can support the transition from initial curiosity to an informed consultation enquiry.',
        ],
      },
      {
        title: 'Intelligent Patient Engagement',
        blocks: [
          'The conversational booking experience explores a more connected approach to patient interaction.',
          'Rather than treating appointment booking as an isolated function, the concept integrates it into the wider educational journey, allowing prospective patients to move naturally from treatment discovery towards their next step.',
          'The objective is to reduce unnecessary friction while maintaining a personal and reassuring experience.',
        ],
      },
      {
        title: 'Intended Impact',
        blocks: [
          'The demonstration explores how a thoughtfully designed digital experience could help healthcare practices:',
          { list: [
            'Improve patient understanding of treatment options.',
            'Build confidence before consultations.',
            'Encourage meaningful digital engagement.',
            'Simplify appointment enquiries.',
            'Strengthen digital brand perception.',
            'Create a more connected patient journey.',
          ] },
        ],
      },
      {
        title: 'Concept Outcome',
        blocks: [
          'Halden Orthodontics demonstrates how digital experiences can extend beyond aesthetics and functionality to become meaningful touchpoints between healthcare providers and prospective patients.',
          'By connecting education, interactive technology and human-centred design, the project explores a more intuitive approach to healthcare communication.',
        ],
      },
    ],
    closing: ['An experience where technology brings clarity, ', 'design builds confidence and every interaction has a purpose.'],
    details: [
      ['Industry', 'Healthcare & Wellness'],
      ['Project Type', 'Digital Experience & Website Demonstration'],
      ['Scope', 'Digital Art Direction · UX & UI Design · Patient Journey Architecture · Interactive Storytelling · Conversational Booking · Conversion-Oriented Design'],
      ['Featured Brand', 'Halden Orthodontics'],
      ['Project Status', 'Fictional Healthcare Practice & Digital Experience Demonstration'],
    ],
    link: { label: 'Explore the Digital Experience', href: 'https://smart-dental-booking.vercel.app/demos/halden/bd/' },
    image: plate('halden-orthodontics-story', [800, 1500], [1500, 1000], landscapeSizes,
      'The Halden Orthodontics website on a laptop and phone, with a clear aligner and the line “Your smile, made to measure.”'),
  },
  {
    slug: 'syxoria',
    category: 'Digital Experience',
    title: 'Syxoria',
    cardTitle: 'Syxoria — Where Technology Becomes an Experience',
    tagline: 'An immersive digital experience concept transforming complex business technology into a journey of discovery through cinematic storytelling, interactive design and digital artistry.',
    subtitle: 'Where Technology Becomes an Experience',
    status: 'Website design and development concept exploring immersive storytelling, interactive technology and digital product presentation.',
    sections: [
      {
        title: 'Overview',
        blocks: [
          'Syxoria explores a different approach to communicating the value of business management technology.',
          'Conceived at the intersection of art direction, digital innovation and interactive storytelling, the project reimagines how a software platform can engage its audience beyond conventional interfaces and feature-led websites.',
          'At the heart of the creative concept is a living tree — a visual metaphor for business growth, connectivity and operational intelligence.',
          'Through this metaphor, technology becomes something to explore, understand and experience.',
        ],
      },
      {
        title: 'The Challenge',
        blocks: [
          'Technology brands often face the challenge of communicating sophisticated capabilities without overwhelming their audiences with technical information.',
          'Traditional software websites frequently prioritise functionality over emotional engagement, making it difficult to establish a distinctive and memorable brand presence.',
          'The creative objective was to explore a digital experience capable of simplifying complex information, encouraging product discovery and connecting visual engagement with commercial purpose.',
          'The ambition was not simply to explain technology, but to make its value tangible through experience.',
        ],
      },
      {
        title: 'The Strategy',
        blocks: [
          'The creative strategy centres on the relationship between organic growth and technological intelligence.',
          'Rather than presenting the platform through a conventional sequence of features, the proposed experience unfolds through seven interconnected chapters.',
          'Four complementary dimensions shape the digital narrative.',
          { items: [
            { title: 'Narrative-Led Experience', text: ['Introducing the platform progressively through a structured journey connecting its origins, capabilities, integrations and commercial offering.'] },
            { title: 'Immersive Art Direction', text: ['Establishing a distinctive visual environment through sculptural forms, architectural lighting, organic textures and cinematic compositions.'] },
            { title: 'Interactive Product Discovery', text: ['Integrating proposed dashboard interactions and guided demonstrations into the narrative, allowing visitors to explore the platform’s capabilities.'] },
            { title: 'Experience-Led Conversion', text: ['Connecting emotional engagement with practical product understanding, creating a natural pathway towards pricing and account registration.'] },
          ] },
        ],
      },
      {
        title: 'The Creative Concept',
        blocks: [
          'Two distinct creative directions explore the same strategic narrative, each offering a different interpretation of the relationship between nature, growth and technology.',
          { items: [
            { label: 'Concept I', title: 'The Living World', text: ['An organic, immersive environment in which a living tree evolves as visitors progress through the digital experience.', 'Illuminated branches, interconnected roots and progressive growth represent the relationship between business operations, data, automation and technological intelligence.', 'The experience is conceived as a continuous cinematic journey through an evolving digital landscape.', 'Organic movement and visual transformation become a language through which the platform’s capabilities are progressively revealed.'] },
            { label: 'Concept II', title: 'The Exhibit', text: ['A more architectural interpretation, presenting the tree as a sculptural installation within an illuminated glass enclosure.', 'Inspired by contemporary galleries and exhibition spaces, this direction communicates precision, sophistication and technological craftsmanship.', 'Each layer of the sculpture reveals a different dimension of the platform, transforming complex product information into a carefully orchestrated visual experience.'] },
          ] },
          'Where The Living World expresses evolution and connectivity, The Exhibit explores structure, precision and controlled discovery.',
        ],
      },
      {
        title: 'The Digital Experience',
        blocks: [
          'The proposed experience brings together creative storytelling, interactive product presentation and immersive digital environments.',
          'Key experience elements include:',
          { list: [
            'Real-time 3D environments',
            'Scroll-driven cinematic storytelling',
            'Interactive product dashboards',
            'Guided product demonstrations',
            'Custom motion design and transitions',
            'Responsive desktop, tablet and mobile experiences',
            'Optional ambient sound and interactive lighting',
            'Reduced-motion accessibility considerations',
          ] },
          'Each interaction is conceived to support the narrative while maintaining a clear connection to the platform’s commercial purpose.',
          'The creative ambition is balanced with usability, ensuring that visual immersion supports rather than distracts from product understanding.',
        ],
      },
      {
        title: 'Technology & Innovation',
        blocks: [
          'The proposed technical architecture explores the possibilities of modern web development, real-time rendering and interactive animation.',
          'Technologies considered include:',
          { list: [
            'React and Next.js',
            'Three.js and WebGL',
            'GSAP and Lenis',
            'Tailwind CSS',
            'Custom shaders and animation systems',
          ] },
          'Within the design vision, technology serves the creative narrative, enabling a digital environment that responds dynamically to the visitor rather than relying exclusively on static imagery or prerecorded animation.',
        ],
      },
      {
        title: 'Intended Impact',
        blocks: [
          'The proposed digital experience explores how technology brands could:',
          { list: [
            'Establish a more distinctive digital presence.',
            'Make complex product capabilities easier to understand.',
            'Encourage deeper and more meaningful product exploration.',
            'Create a memorable connection between brand and audience.',
            'Support customer acquisition through a purposeful digital journey.',
          ] },
        ],
      },
      {
        title: 'Concept Outcome',
        blocks: [
          'Syxoria explores the potential of digital experiences to become an expression of brand identity rather than simply a functional interface.',
          'Through the combination of sculptural art direction, immersive storytelling and interactive technology, the concept presents a different perspective on how sophisticated software products can communicate their value.',
        ],
      },
    ],
    closing: ['An experience where technology is not simply explained, ', 'but discovered.'],
    details: [
      ['Industry', 'Technology & Business Management Software'],
      ['Project Type', 'Immersive Digital Experience Concept'],
      ['Scope', 'Digital Art Direction · Creative Concept Development · UX & UI Design · 3D & Motion Design Exploration · Interactive Storytelling · Product Experience Design'],
      ['Creative Directions', 'The Living World & The Exhibit'],
      ['Featured Brand', 'Syxoria'],
      ['Project Status', 'Website Design & Development Concept'],
    ],
    image: plate('syxoria-story', [800, 1280], [1280, 960], landscapeSizes,
      'The Syxoria website concept on a desktop screen and phone: an illuminated tree inside a glass case.'),
  },
];

const heroAlt = 'A black-and-white portrait of Souhir Fhima in round sunglasses, leaning against a dark wall.';

export const portfolioHero: Plate = {
  ...plate('selected-hero', [1000, 1600, 2400], [2400, 2400], '(min-width: 1025px) 52vw, 64vw', heroAlt),
  mobile: plate('selected-hero-mobile', [800, 1200], [1200, 1400], '100vw', heroAlt),
};

const closeAlt = 'A black-and-white portrait of a woman, her eyes hidden by folds of dark fabric.';

export const portfolioClosing: Plate = {
  ...plate('selected-close', [1000, 1500], [1500, 500], '100vw', closeAlt),
  mobile: plate('selected-close-mobile', [600], [600, 500], '100vw', closeAlt),
};

export const portfolioFilters = [
  { slug: 'all', label: 'All Work' },
  { slug: 'identity', label: 'Brand Strategy & Identity' },
  { slug: 'ai', label: 'AI & Innovation' },
  { slug: 'campaign', label: 'Campaign & Content' },
  { slug: 'digital', label: 'Digital Experience' },
];

export const selectedWork: WorkItem[] = projects.map((project, i) => {
  // One wide card among eight fills three rows of three.
  const wide = project.slug === 'the-art-of-vision';
  return {
    num: `01.${i + 1}`,
    title: project.cardTitle,
    category: portfolioFilters.find((filter) => filter.label === project.category)!.slug,
    categoryLabel: project.category,
    href: `/portfolio/${project.slug}`,
    desc: project.tagline,
    credits: [],
    wide,
    image: wide
      ? { ...project.image, sizes: wideSizes }
      : plate(`${project.slug}-tile`, [600, 1000], [1000, 750], cardSizes, project.image.alt),
  };
});
