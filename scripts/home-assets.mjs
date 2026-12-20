/**
 * home-assets — bakes the homepage and About plates from the client's SF Muse
 * delivery.
 *
 * `images/` is gitignored (the originals stay local), so the renditions are
 * derived into public/assets/<page> and committed, exactly as the hero plates
 * are. Run:
 *
 *     npm run assets:home
 *     npm run assets:home -- home/work-   (only the plates under that prefix)
 *     npm run assets:about                (= -- about/)
 *     npm run assets:services             (= -- services/)
 *
 * The rules (the same as hero-lab-v2-assets.mjs, plus crops):
 *
 *   · NEVER upscale. Steps above the crop's own width are dropped, and the
 *     native width takes their place only if it beats the largest kept step
 *     by >15%.
 *   · Each plate is cropped HERE to the ratio the layout renders, around a
 *     focal point chosen by eye — not left to object-fit, which can only
 *     centre. `focus` is the point (0–1 of the source) the crop is centred
 *     on, clamped so the box stays inside the frame.
 *   · The banners are 6–9:1 strips. A band taller than a strip, filled with
 *     object-fit: cover, picks its srcset candidate by WIDTH and then blows
 *     the strip up by height — soft on every screen. So each band gets its
 *     own art-directed crops at the band's ratio: `desktop` and `mobile`,
 *     served through <picture>.
 *   · `grayscale` exists for one plate: the final copy describes Lifestyle —
 *     The Art of Slowing Down as black-and-white photography, and the copy
 *     is the spec.
 *   · `tone` lifts the midtones with a per-channel power curve (out = in^tone,
 *     tone < 1 brightens). Black stays black and white stays white, so it
 *     never clips the way a brightness multiply would. Round 2 (Oct 2026): the
 *     client asked for her photographs without "heavy dark overlays" — the
 *     overlays came off in CSS, and the two darkest deliveries (the hero, the
 *     closing banner) are lifted here, never with a CSS filter.
 *   · The signature is her own file, used as supplied: a transparent PNG of
 *     champagne strokes (#CCB597, the site's champagne), only cropped and
 *     resized. Its hidden colour channels hold a grey "wall" under alpha 0;
 *     never drop the alpha and key that (it printed the signature blurred
 *     until Oct 2026). `tint` refills the strokes in one colour and keeps her
 *     alpha exactly, for a ground her champagne can't hold (About's ivory).
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
// The delivery's folder names carry a double space and trailing spaces.
const DELIVERY = join(ROOT, 'images', 'SF images  latest v3');
const PAGES = {
  home:  { src: join(DELIVERY, 'Home page '),  out: join(ROOT, 'public', 'assets', 'home') },
  about: { src: join(DELIVERY, 'About page '), out: join(ROOT, 'public', 'assets', 'about') },
  services: { src: join(DELIVERY, 'Services'), out: join(ROOT, 'public', 'assets', 'services') },
  portfolio: { src: join(DELIVERY, 'Portfolio '), out: join(ROOT, 'public', 'assets', 'portfolio') },
  journal: { src: join(DELIVERY, 'Journal '), out: join(ROOT, 'public', 'assets', 'journal') },
};

const QUALITY = 76;
const NATIVE_MARGIN = 1.15;

/**
 * page (default home), slug, source (relative to the page's folder), crop
 * ratio [w, h] or null (keep the frame), width steps, focus [x, y].
 */
const PLATES = [
  // Portfolio (Dec 2026, SF_Muse_Portfolio_Razu.docx): a 4:3 card and the full frame per project.
  // "v5/" holds the document's own photographs; the rest are larger originals of the same pictures.
  ...[
    ['reeva-identity', 'v5/reeva-identity.jpg', [0.5, 0.5]],
    ['reeva-intelligence-platform', 'v5/reeva-platform.jpg', [0.5, 0.5]],
    ['paris-couture-editorial', 'Campaign_Paris.jpg', [0.55, 0.5]],
    ['eternal-reflections', 'v5/eternal-reflections.jpg', [0.5, 0.3]],
    ['the-art-of-vision', 'Brand_Strategy.jpg', [0.55, 0.5]],
    ['velocity-noir', '../Home page /Featured work/Auto&Luxury lifestyle.JPG', [0.5, 0.36]],
    ['halden-orthodontics', 'v5/halden.jpg', [0.5, 0.5]],
    ['syxoria', 'v5/syxoria.jpg', [0.5, 0.5]],
  ].flatMap(([slug, src, focus]) => [
    { page: 'portfolio', slug: `${slug}-tile`, src, ratio: [4, 3], steps: [600, 1000], focus },
    { page: 'portfolio', slug: `${slug}-story`, src, ratio: null, steps: [800, 1600, 2400] },
  ]),
  // The hero is her homepage Fashion photograph in black and white.
  { page: 'portfolio', slug: 'selected-hero', src: '../Home page /Featured work/Fashion and luxury.jpeg', ratio: [1, 1], steps: [1000, 1600, 2400], focus: [0.5, 0.41], grayscale: true },
  { page: 'portfolio', slug: 'selected-hero-mobile', src: '../Home page /Featured work/Fashion and luxury.jpeg', ratio: [6, 7], steps: [800, 1200], focus: [0.5, 0.4], grayscale: true },
  { page: 'portfolio', slug: 'selected-close', src: 'v5/closing-banner.jpg', ratio: null, steps: [1000, 1500] },
  { page: 'portfolio', slug: 'selected-close-mobile', src: 'v5/closing-banner.jpg', ratio: [6, 5], steps: [600], focus: [0.85, 0.5] },

  // ROUND 2 (Oct 2026) — docs/plans/11-homepage-round-2.md §2.3.
  // The hero, from the delivery's own file, midtones lifted so her figure
  // reads without a dimmer over it.
  { slug: 'hero',            src: 'Hero photo .jpg',     ratio: null,   steps: [800, 1200, 1600, 1920], tone: 0.86 },
  // Explore — ONE photograph (the client: two photos for a slot were
  // alternatives). The studio wall, hung 4:5.
  { slug: 'explore-studio',  src: 'Explore SF Muse.jpg', ratio: [4, 5], steps: [800, 1200, 1600] },
  // What We Create — the four as tall cards (3:4).
  { slug: 'service-card-brand-presence',     src: 'services /Art_of_Brand.jpg',             ratio: [3, 4], steps: [480, 800, 1200] },
  { slug: 'service-card-creative-direction', src: 'services /Creative_Direction.jpg',       ratio: [3, 4], steps: [480, 800, 1200], focus: [0.5, 0.45] },
  // v4 (Nov 2026): her retouch of the same shot, 5000×7500 (a PNG at the delivery's root).
  { slug: 'service-card-digital',            src: '../Digital Experience .png',              ratio: [3, 4], steps: [480, 800, 1200] },
  { slug: 'service-card-growth',             src: 'services /Intelligent Growth .jpeg',      ratio: [3, 4], steps: [480, 800, 1200] },
  // About SF Muse — her supplied signature, as is (champagne on transparency).
  { slug: 'signature', src: 'ChatGPT Image May 13, 2026 at 08_02_28 PM.png', alpha: true,
    box: { left: 290, top: 320, width: 1010, height: 395 }, steps: [640, 1280] },
  // Journal — the copy's note: "use the same images … for the journal page",
  // so the homepage preview reads from the Journal delivery.
  { slug: 'journal-card-invisible-luxury',      src: '../Journal /Invisible_Luxury.jpg',      ratio: [4, 5], steps: [600, 900, 1200, 1600], focus: [0.5, 0.42] },
  // v4 (Nov 2026): her checkerboard gallery replaces Luxury_Culture; centred, so the perspective stays symmetric.
  { slug: 'journal-card-luxury-gallery',        src: '../Why luxury is not about price .png', ratio: [4, 5], steps: [600, 900, 1600] },
  { slug: 'journal-card-visual-desire',         src: '../Journal /Visual_Desire.jpg',         ratio: [4, 5], steps: [600, 900, 1600] },
  { slug: 'journal-card-creative-intelligence', src: '../Journal /Creative_Intelligence.jpg', ratio: [4, 5], steps: [600, 900, 1600], focus: [0.5, 0.4] },
  { slug: 'journal-card-atmosphere',            src: '../Journal /Architecture_of atmosphere.jpg', ratio: [4, 5], steps: [600, 900, 1600] },
  // The Journal page (Dec 2026): her banners already fade to black at the left.
  { page: 'journal', slug: 'hero',         src: 'hero photo.jpg',   ratio: [3, 2], steps: [1000, 1600, 2400], focus: [1, 0.5] },
  { page: 'journal', slug: 'hero-mobile',  src: 'hero photo.jpg',   ratio: [1, 1], steps: [800, 1200], focus: [1, 0.5] },
  { page: 'journal', slug: 'quote',        src: 'quote banner.jpg', ratio: null,   steps: [1600, 2400, 3200] },
  { page: 'journal', slug: 'quote-mobile', src: 'quote banner.jpg', ratio: [1, 1], steps: [800, 1200], focus: [0.75, 0.5] },
  { page: 'journal', slug: 'close',        src: 'newspaper.jpg',    ratio: null,   steps: [1000, 2000, 3000] },
  { page: 'journal', slug: 'close-mobile', src: 'newspaper.jpg',    ratio: [6, 5], steps: [800, 1200], focus: [1, 0.5] },

  // 01 Explore — the studio wall (main) and the shoot in motion (inset).
  // Round 1; the /home-v* labs still hang them.
  { slug: 'explore-wall',    src: 'Explore SF Muse.jpg', ratio: [2, 3], steps: [800, 1200, 1800] },
  { slug: 'explore-shoot',   src: 'Explore SF_.jpg',     ratio: [4, 5], steps: [480, 800, 1200] },

  // 02 What We Create — the four visual blocks.
  { slug: 'service-brand-presence',    src: 'services /Art_of_Brand.jpg',             ratio: [4, 5], steps: [480, 800, 1200] },
  { slug: 'service-creative-direction', src: 'services /Creative_Direction.jpg',      ratio: [4, 5], steps: [480, 800, 1200] },
  { slug: 'service-digital',           src: 'services /Digital Experience .jpeg',      ratio: [4, 5], steps: [480, 800, 1200] },
  { slug: 'service-growth',            src: 'services /Intelligent Growth .jpeg',      ratio: [4, 5], steps: [480, 800, 1200] },

  // 04 About — the founder on the grand staircase.
  { slug: 'founder-staircase', src: 'about jpg.jpg', ratio: [2, 3], steps: [480, 800, 1200, 1800] },

  // 05 The Art of Brand Presence (v3, Oct 2026) — six studies, one per world,
  // all hung in one 2:3 frame. The two Instagram exports (Auto, Beauty_) are
  // small; stepsFor stops their steps at native width.
  { slug: 'work-fashion',     src: 'Featured work/Fashion and luxury.jpeg',       ratio: [2, 3], steps: [800, 1200], focus: [0.4, 0.5] },
  { slug: 'work-beauty',      src: 'Featured work/Beauty_.jpeg',                  ratio: [2, 3], steps: [800, 1200] },
  { slug: 'work-hospitality', src: '../Pastel 2026-11-17/1028085.jpg',            ratio: [2, 3], steps: [800, 1200] },
  { slug: 'work-wellness',    src: '../Pastel 2026-11-17/1028159.jpg',            ratio: [2, 3], steps: [800, 1200] },
  { slug: 'work-automotive',  src: 'Featured work/Auto&Luxury lifestyle.JPG',     ratio: [2, 3], steps: [800, 1200] },
  { slug: 'work-travel',      src: '../Pastel 2026-11-17/1028161.jpg',            ratio: [2, 3], steps: [800, 1200] },

  // 06 Editorial Recognition — covers keep their printed frame.
  { slug: 'press-artego-feb', src: 'Editorial features /Artego 1.jpg', ratio: null, steps: [600, 900] },
  { slug: 'press-artego-dec', src: 'Editorial features /Artego.jpg',   ratio: null, steps: [600, 900] },
  { slug: 'press-quadro-dec', src: 'Editorial features /Quadro.jpg',   ratio: null, steps: [600, 900] },
  // v4 (Nov 2026): MALVIE Digital, for /editorial only (the homepage keeps
  // three). Her PNG sets the cover on a white margin; the box is the cover.
  { slug: 'press-malvie', src: '../Souhir_Malvie_Photoshop-2.png', box: { left: 66, top: 79, width: 1733, height: 2259 }, steps: [600, 900] },
  // Content master v4 §05: Moevir, June 2026 — the feature's opening page.
  { slug: 'press-moevir', src: '../Editorial features /1 Moevir Magazine June Issue 202678.jpg', ratio: null, steps: [600, 900] },

  // 07 Journal — the featured editorial and the three additional articles.
  { slug: 'journal-invisible-luxury', src: 'Articles /Invisible_Luxury.jpg',         ratio: [4, 5], steps: [600, 900, 1200], focus: [0.5, 0.6] },
  { slug: 'journal-luxury-price',     src: 'Articles /why luxury is not ...jpg',     ratio: [3, 4], steps: [600] },
  { slug: 'journal-visual-desire',    src: 'Articles /Visual_Desire.jpg',            ratio: [3, 4], steps: [600] },
  { slug: 'journal-ai-creativity',    src: 'Articles /When_AI_Meets_Creativity.jpg', ratio: [3, 4], steps: [600] },

  // Bands — art-directed desktop/mobile pairs.
  { slug: 'journal-banner',        src: 'Journal banner_home page .jpg', ratio: null,     steps: [1600, 2400, 3200] },
  { slug: 'journal-banner-mobile', src: 'Journal banner_home page .jpg', ratio: [3, 1],   steps: [800, 1200], focus: [0.55, 0.5] },
  // Pastel #13: the full-resolution portrait, kept whole beside the quote.
  { slug: 'quote',                 src: '../Pastel 2026-11-17/1028168.png', ratio: null,   steps: [1600, 2400, 3200] },
  { slug: 'quote-mobile',          src: '../Pastel 2026-11-17/1028168.png', ratio: [4, 5], steps: [800, 1200], focus: [0.25, 0.5] },
  { slug: 'newsletter',            src: 'Newsletters _ home page .jpg',  ratio: [12, 5],  steps: [1600, 2400], focus: [0.765, 0.5] },
  { slug: 'newsletter-mobile',     src: 'Newsletters _ home page .jpg',  ratio: [4, 3],   steps: [800, 1200], focus: [0.75, 0.5] },
  // Pastel #14: her bright studio scene; mobile retains the moving figures.
  { slug: 'cta',                   src: '../Pastel 2026-11-17/1028170.jpg', ratio: null,   steps: [1600, 2400, 3200] },
  { slug: 'cta-mobile',            src: '../Pastel 2026-11-17/1028170.jpg', ratio: [3, 4], steps: [800, 1200], focus: [0.7, 0.5] },

  // About, November 2026: the client's three new photographs.
  { page: 'about', slug: 'presence-hero', src: '../Pastel 2026-11-17/1027107.png', ratio: null, steps: [800, 1200, 1600, 2400, 3200] },
  { page: 'about', slug: 'presence-quote', src: '../Quote banner ab v4.png', ratio: null, steps: [800, 1200, 1600, 2400, 3200] },
  { page: 'about', slug: 'presence-quote-mobile', src: '../Quote banner ab v4.png', ratio: [1, 1], steps: [800, 1200], focus: [0.75, 0.5] },
  { page: 'about', slug: 'presence-cta', src: '../CTA 1 ab v4.png', ratio: null, steps: [800, 1200, 1600, 2400, 3200] },
  { page: 'about', slug: 'presence-cta-mobile', src: '../CTA 1 ab v4.png', ratio: [1, 1], steps: [800, 1200], focus: [0.75, 0.5] },
  { page: 'about', slug: 'founder',     src: 'Founder_Story.jpg', ratio: null,   steps: [480, 800, 1200, 1600, 2000] },
  // Her signature again, keyed in bronze for the ivory ground, where the
  // champagne key reads 1.8 : 1.
  { page: 'about', slug: 'signature-ink', src: '../Home page /ChatGPT Image May 13, 2026 at 08_02_28 PM.png', alpha: true,
    tint: [0x6b, 0x56, 0x38],   // --bronze-wall
    box: { left: 290, top: 320, width: 1010, height: 395 }, steps: [640, 1280] },

  // Services: the supplied studio shoot, full-frame and a camera/model mobile crop.
  { page: 'services', slug: 'hero',        src: '../hero image  services.png', ratio: null,    steps: [1600, 2400, 3200] },
  { page: 'services', slug: 'hero-mobile', src: '../hero image  services.png', ratio: [2, 3], steps: [800, 1200], focus: [0.66, 0.5] },
  // The four services, hung 4:5.
  { page: 'services', slug: 'service-storytelling',       src: '../Pastel 2026-11-17/1028186.jpg', ratio: [4, 5], steps: [480, 800, 1200] },
  { page: 'services', slug: 'service-creative-direction', src: 'Creative_Direction.jpg',          ratio: [4, 5], steps: [480, 800, 1200], focus: [0.5, 0.6] },
  { page: 'services', slug: 'service-digital',            src: '../Pastel 2026-11-17/1028191.png', ratio: [4, 5], steps: [480, 800, 1200] },
  { page: 'services', slug: 'service-growth',             src: '../Pastel 2026-11-17/1028193.jpg', ratio: [4, 5], steps: [480, 800, 1200] },
];

/** The largest box of `ratio` inside w×h, centred on `focus`, kept in frame. */
function cropBox(w, h, ratio, [fx, fy] = [0.5, 0.5]) {
  if (!ratio) return { left: 0, top: 0, width: w, height: h };
  const target = ratio[0] / ratio[1];
  const width = w / h > target ? Math.round(h * target) : w;
  const height = w / h > target ? h : Math.round(w / target);
  const clamp = (v, max) => Math.min(Math.max(Math.round(v), 0), max);
  return {
    left: clamp(fx * w - width / 2, w - width),
    top: clamp(fy * h - height / 2, h - height),
    width,
    height,
  };
}

/** The native width stands in for a step only when the source was too narrow
 *  to reach one — a 7650px cover must not ship as a 2MB top step. */
function stepsFor(width, steps) {
  const out = steps.filter((s) => s < width);
  const largest = out.at(-1) ?? 0;
  if (out.length < steps.length && width > largest * NATIVE_MARGIN) out.push(width);
  return out;
}

/** The power-curve LUT for `tone` (see the header). */
function toneLut(tone) {
  const lut = new Uint8Array(256);
  for (let v = 0; v < 256; v++) lut[v] = Math.round(255 * (v / 255) ** tone);
  return lut;
}

/** Re-encode a sharp pipeline's pixels through a per-byte transform. */
async function throughRaw(pipe, transform) {
  const { data, info } = await pipe.raw().toBuffer({ resolveWithObject: true });
  const out = transform(data, info);
  return sharp(out.data, { raw: { width: info.width, height: info.height, channels: out.channels } });
}

const lift = (tone) => (data, info) => {
  const lut = toneLut(tone);
  for (let i = 0; i < data.length; i++) data[i] = lut[data[i]];
  return { data, channels: info.channels };
};

/** `tint`: every pixel takes the one colour; the alpha is left untouched. */
const tint = (rgb) => (data, info) => {
  for (let p = 0; p < data.length; p += info.channels) {
    data[p] = rgb[0];
    data[p + 1] = rgb[1];
    data[p + 2] = rgb[2];
  }
  return { data, channels: info.channels };
};

let total = 0;
let count = 0;

// `npm run assets:home -- home/work-` re-bakes only the plates whose
// page/slug starts with that prefix.
const only = process.argv[2];

for (const plate of PLATES) {
  const page = plate.page ?? 'home';
  if (only && !`${page}/${plate.slug}`.startsWith(only)) continue;
  const { src: SRC, out: OUT } = PAGES[page];
  await mkdir(OUT, { recursive: true });
  const buf = await readFile(join(SRC, plate.src));
  // Bake EXIF orientation first so the crop is planned on the upright frame.
  const upright = await sharp(buf).rotate().toBuffer();
  const { width: w, height: h } = await sharp(upright).metadata();
  const box = plate.box ?? cropBox(w, h, plate.ratio, plate.focus);

  const emitted = [];
  for (const step of stepsFor(box.width, plate.steps)) {
    let pipe = sharp(upright).extract(box);
    // A photo PNG (v4) carries a near-opaque alpha (≥ 222); only the signature keeps one.
    if (!plate.alpha) pipe = pipe.removeAlpha();
    if (plate.grayscale) pipe = pipe.grayscale();
    pipe = pipe.resize({ width: step });
    if (plate.tone) pipe = await throughRaw(pipe.removeAlpha(), lift(plate.tone));
    if (plate.tint) pipe = await throughRaw(pipe.ensureAlpha(), tint(plate.tint));
    pipe = plate.format === 'jpg'
      ? pipe.jpeg({ quality: 82, mozjpeg: true })
      : pipe.webp(plate.alpha ? { quality: 90, alphaQuality: 100 } : { quality: QUALITY });
    const { data, info } = await pipe.toBuffer({ resolveWithObject: true });
    if (info.width > box.width) throw new Error(`upscaled ${plate.slug} to ${info.width} from ${box.width}`);
    await writeFile(join(OUT, `${plate.slug}-${info.width}.${plate.format ?? 'webp'}`), data);
    emitted.push(`${info.width}×${info.height} ${Math.round(data.length / 1024)}k`);
    total += data.length;
    count += 1;
  }
  console.log(`${`${page}/${plate.slug}`.padEnd(33)} ${w}×${h} → crop ${box.width}×${box.height}  →  ${emitted.join('  ')}`);
}

console.log(`\n${count} files, ${(total / 1024 / 1024).toFixed(2)} MB → public/assets/`);
