import type { Metadata } from 'next';
import CollectionHero from '@/components/sf/CollectionHero';
import ClosingCard from '@/components/sf/ClosingCard';
import Reveal from '@/components/sf/Reveal';
import Picture from '@/components/sf/Picture';
import { client, urlFor } from '@/sanity/client';
import { PRESS_FEATURES } from '@/sanity/queries';
import * as seed from '@/content/seed';
import { editorialQuote, gallery, galleryCredits, parisHero } from '@/content/editorial';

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

function FeatureCover({ feature, sizes }: { feature: seed.EditorialFeature; sizes: string }) {
  const cover = <Picture plate={{ ...feature.image, sizes }} />;
  return (
    <Reveal className="sf-press-feature__cover">
      {feature.href ? (
        <a href={feature.href} target="_blank" rel="noopener noreferrer">
          {cover}
          <span className="sf-sr-only"> (opens {feature.publication} in a new tab)</span>
        </a>
      ) : cover}
    </Reveal>
  );
}

function FeatureCredits({ credits }: { credits: seed.EditorialFeature['credits'] }) {
  return (
    <dl className="sf-press-feature__credits">
      {credits.map(([role, name]) => (
        <div className="sf-press-feature__credit" key={role}>
          <dt>{role}</dt>
          <dd>{name}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function EditorialPage() {
  const features = await getFeatures();
  const [latest, ...publications] = seed.editorialFeatures;

  return (
    <main id="main" className="sf-inner sf-editorial">
      <CollectionHero
        title={seed.editorial.head}
        intro={seed.editorial.intro}
        image={parisHero}
        cta={{ label: 'View Selected Work', href: '/portfolio' }}
      />

      <section className="sf-room sf-room--noir sf-press-feature sf-editorial-latest" id="latest-feature">
        <div className="sf-editorial-latest__shot">
          <FeatureCover feature={latest} sizes="(min-width: 768px) 432px, 86vw" />
        </div>
        <div className="sf-editorial-latest__body">
          <p className="sf-chapter__label">{latest.label}</p>
          <p className="sf-press-feature__pub">{latest.publication}</p>
          <Reveal as="h2" className="sf-press-feature__title">{latest.title}</Reveal>
          <p className="sf-press-feature__desc">{latest.desc}</p>
          <FeatureCredits credits={latest.credits} />
          {latest.href && (
            <a className="sf-btn" href={latest.href} target="_blank" rel="noopener noreferrer">
              {latest.read} <span aria-hidden="true">↗</span>
              <span className="sf-sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </section>

      <section className="sf-section sf-room sf-room--ivory sf-editorial-publications">
        <div className="sf-container">
          <div className="sf-chapter">
            <h2 className="sf-chapter__label">(Selected Publications)</h2>
          </div>
          <div className="sf-editorial-grid">
            {publications.map((feature) => (
              <article key={feature.image.src}>
                <FeatureCover feature={feature} sizes="(min-width: 1025px) 22vw, (min-width: 768px) 44vw, 85vw" />
                <p className="sf-chapter__label">{feature.label}</p>
                <h3>{feature.publication}{' '}<em>{feature.title}</em></h3>
                <p className="sf-press-feature__desc">{feature.desc}</p>
                <FeatureCredits credits={feature.credits.filter(([role]) => role !== 'Publication')} />
                {feature.href && (
                  <a className="sf-service-block__more" href={feature.href} target="_blank" rel="noopener noreferrer">
                    {feature.read} <span aria-hidden="true">↗</span>
                    <span className="sf-sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sf-section sf-room sf-room--noir sf-editorial-gallery">
        <div className="sf-container">
          <div className="sf-chapter">
            <h2 className="sf-chapter__label">(Editorial Gallery)</h2>
          </div>
          <div className="sf-editorial-grid">
            {gallery.map(({ story, image }) => (
              <Reveal as="figure" key={image.src}>
                <Picture plate={image} />
                <figcaption><strong>{story.title}</strong>{' '}{story.publication}</figcaption>
              </Reveal>
            ))}
          </div>
          <div className="sf-editorial-gallery__credits">
            {galleryCredits.map(({ title, publication, photography }) => (
              <p key={title}><strong>{title}</strong> {publication}. Photography: {photography}.</p>
            ))}
          </div>
        </div>
      </section>

      <section className="sf-section sf-room sf-room--ivory sf-editorial-quote">
        <div className="sf-container">
          <blockquote>{editorialQuote}</blockquote>
          <Picture plate={{ ...seed.founder.signature, sizes: '(min-width: 900px) 240px, 60vw', alt: 'Souhir Fhima, signature' }} />
        </div>
      </section>

      {features.length > 0 && (
        <section className="sf-section sf-room sf-room--ivory sf-press">
          <div className="sf-container">
            <div className="sf-chapter">
              <h2 className="sf-chapter__label">(The Archive)</h2>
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
        rule={false}
        head={seed.cta.head}
        text={seed.cta.text}
        cta={seed.cta.cta}
      />
    </main>
  );
}
