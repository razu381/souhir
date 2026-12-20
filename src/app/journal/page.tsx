import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import ClosingCard from '@/components/sf/ClosingCard';
import CollectionHero from '@/components/sf/CollectionHero';
import { Interlude } from '@/components/sf/HomeSections';
import Picture from '@/components/sf/Picture';
import Reveal from '@/components/sf/Reveal';
import { client, urlFor } from '@/sanity/client';
import { ARTICLE_CARDS } from '@/sanity/queries';
import { cta, type Plate } from '@/content/seed';
import {
  author, essays, heading, introduction, journalHero, journalQuote, perspectives, readingMinutes,
} from '@/content/journal';

export const revalidate = 600;

export const metadata: Metadata = { title: 'The Journal', description: introduction };

type Card = { slug: string; category?: string; title: string; desc?: string; minutes?: number; image?: Plate };

/** Essays written in the studio join the grid; the supplied five keep their own copy. */
async function getStudioEssays(): Promise<Card[]> {
  const rows = await client
    .fetch<{ slug: string; category?: string; title: string; excerpt?: string; heroImage?: { asset?: unknown; alt?: string } }[]>(
      ARTICLE_CARDS, {}, { next: { tags: ['journal'] } },
    )
    .catch(() => []);
  return (rows ?? [])
    .filter((row) => !essays.some((essay) => essay.slug === row.slug))
    .map(({ heroImage, excerpt, ...row }) => ({
      ...row,
      desc: excerpt,
      image: heroImage?.asset
        ? { src: urlFor(heroImage).width(900).height(1125).fit('crop').auto('format').url(), width: 900, height: 1125, alt: heroImage.alt ?? '' }
        : undefined,
    }));
}

export default async function JournalPage() {
  const [featured, ...more] = essays;
  const cards: Card[] = [
    ...more.map((essay) => ({ ...essay, desc: essay.subtitle, minutes: readingMinutes(essay) })),
    ...(await getStudioEssays()),
  ];

  return (
    // The approved Editorial layout (plan 19, B); .sf-essays holds the differences.
    <main id="main" className="sf-inner sf-editorial sf-essays">
      <CollectionHero label="The Journal" title={heading} intro={introduction} image={journalHero} />

      <section className="sf-room sf-room--noir sf-press-feature sf-editorial-latest">
        <div className="sf-editorial-latest__shot">
          <Picture plate={{ ...featured.image, sizes: '(min-width: 900px) 50vw, 100vw' }} />
        </div>
        <div className="sf-editorial-latest__body">
          <p className="sf-cs-label">Featured essay</p>
          <p className="sf-press-feature__pub">{featured.category}</p>
          <Reveal as="h2" className="sf-press-feature__title">{featured.title}</Reveal>
          <p className="sf-press-feature__desc">{featured.subtitle}</p>
          <p className="sf-essays__by">By {author} <span aria-hidden="true">·</span> {readingMinutes(featured)} min read</p>
          <Link className="sf-btn" href={`/journal/${featured.slug}`}>
            Read Article <span aria-hidden="true">↗</span>
            <span className="sf-sr-only"> {featured.title}</span>
          </Link>
        </div>
      </section>

      <section className="sf-section sf-room sf-room--ivory sf-editorial-publications">
        <div className="sf-container">
          <div className="sf-chapter">
            <h2 className="sf-chapter__label">(Editorial Articles)</h2>
          </div>
          <div className="sf-editorial-grid">
            {cards.map((card) => (
              <article key={card.slug}>
                <Reveal className="sf-essays__plate">
                  {card.image && (
                    <Picture plate={{ ...card.image, sizes: '(min-width: 1025px) 22vw, (min-width: 768px) 44vw, 92vw' }} />
                  )}
                </Reveal>
                <p className="sf-cs-label">{card.category}</p>
                <h3>{card.title}</h3>
                <p className="sf-press-feature__desc">{card.desc}</p>
                <p className="sf-essays__by">
                  {card.minutes && <>By {author} <span aria-hidden="true">·</span> {card.minutes} min read</>}
                </p>
                <Link className="sf-service-block__more" href={`/journal/${card.slug}`}>
                  Read Article <span aria-hidden="true">↗</span>
                  <span className="sf-sr-only"> {card.title}</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Interlude image={journalQuote.image} quote={journalQuote.quote} cite={author} />

      <section className="sf-section sf-room sf-room--ivory">
        <div className="sf-container">
          <Reveal as="h2" className="sf-cs-head">Explore By Perspective</Reveal>
          <ol className="sf-cs-points" style={{ '--cs-cols': perspectives.length } as CSSProperties}>
            {perspectives.map(({ title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 60}>
                <span className="sf-cs-label" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="sf-cs-points__title">{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <ClosingCard rule={false} head={cta.head} text={cta.text} cta={cta.cta} />
    </main>
  );
}
