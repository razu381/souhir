import type { Metadata } from 'next';
import PageTitle, { HeaderSentinel } from '@/components/sf/PageTitle';
import ClosingCard from '@/components/sf/ClosingCard';
import Reveal from '@/components/sf/Reveal';
import Picture from '@/components/sf/Picture';
import { client, urlFor } from '@/sanity/client';
import { PRESS_FEATURES } from '@/sanity/queries';
import * as seed from '@/content/seed';

export const revalidate = 600;

export const metadata: Metadata = {
  title: 'Editorial Recognition',
  description:
    'Selected editorial features and creative collaborations exploring visual identity, fashion, atmosphere and contemporary luxury.',
};

type Feature = { publication?: string; date?: string; caption?: string; cover?: { asset?: unknown; alt?: string } };

async function getFeatures(): Promise<Feature[]> {
  try {
    return (await client.fetch<Feature[]>(PRESS_FEATURES, {}, { next: { tags: ['press'] } })) ?? [];
  } catch {
    return [];
  }
}

const num = (n: number) => String(n).padStart(2, '0');

export default async function EditorialPage() {
  const features = await getFeatures();
  const spreads = seed.editorialFeatures;

  return (
    <main id="main" className="sf-inner">
      <PageTitle
        label="(Editorial Recognition)"
        title={seed.editorial.head}
        intro={seed.editorial.intro}
        num="01"
      />
      <HeaderSentinel />

      {/* Content master v4 §05: each publication with its title, credits and
          link; the rooms alternate champagne and noir. */}
      {spreads.map((feature, i) => (
        <section
          className={`sf-section sf-room ${i % 2 ? 'sf-room--noir' : 'sf-room--ivory'} sf-press sf-press-feature`}
          id={i === 0 ? 'latest-feature' : undefined}
          key={feature.image.src}
        >
          <div className="sf-container">
            <div className="sf-chapter">
              <span className="sf-chapter__label">({feature.label})</span>
              <span className="sf-chapter__num">{num(i + 1)}</span>
            </div>
            <div className="sf-press-feature__grid">
              <Reveal className="sf-press-feature__cover">
                {feature.href ? (
                  <a href={feature.href} target="_blank" rel="noopener noreferrer">
                    <Picture plate={feature.image} />
                    <span className="sf-sr-only"> (opens {feature.publication} in a new tab)</span>
                  </a>
                ) : (
                  <Picture plate={feature.image} />
                )}
              </Reveal>
              <div className="sf-press-feature__body">
                <Reveal as="p" className="sf-press-feature__pub">{feature.publication}</Reveal>
                <Reveal as="h2" className="sf-press-feature__title">{feature.title}</Reveal>
                <Reveal as="p" className="sf-press-feature__desc">{feature.desc}</Reveal>
                <Reveal>
                  <dl className="sf-press-feature__credits">
                    {feature.credits.map(([role, name]) => (
                      <div className="sf-press-feature__credit" key={role}>
                        <dt>{role}</dt>
                        <dd>{name}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
                {feature.href && (
                  <Reveal>
                    <a className="sf-btn" href={feature.href} target="_blank" rel="noopener noreferrer">
                      {feature.read} <span aria-hidden="true">&#8599;</span>
                    </a>
                  </Reveal>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

      {features.length > 0 && (
        <section className={`sf-section sf-room ${spreads.length % 2 ? 'sf-room--noir' : 'sf-room--ivory'} sf-press`}>
          <div className="sf-container">
            <div className="sf-chapter">
              <span className="sf-chapter__label">(The Archive)</span>
              <span className="sf-chapter__num">{num(spreads.length + 1)}</span>
            </div>
            <div className="sf-press__covers">
              {features
                .filter((f) => f.cover?.asset)
                .map((f, i) => (
                  <Reveal as="figure" className="sf-press__cover" key={i} delay={(i % 3) * 90}>
                    <img
                      src={urlFor(f.cover).width(600).height(776).fit('crop').auto('format').url()}
                      alt={f.cover?.alt ?? ''}
                      width={600}
                      height={776}
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption className="sf-press__caption">
                      {f.caption ?? `Cover Feature — ${f.publication}${f.date ? `, ${f.date}` : ''}`}
                    </figcaption>
                  </Reveal>
                ))}
            </div>
          </div>
        </section>
      )}

      <ClosingCard
        head={seed.cta.head}
        text={seed.cta.text}
        cta={seed.cta.cta}
      />
    </main>
  );
}
