import { notFound } from 'next/navigation';
import { PortableText } from 'next-sanity';
import Link from 'next/link';
import type { Metadata } from 'next';
import PageTitle, { HeaderSentinel } from '@/components/sf/PageTitle';
import Reveal from '@/components/sf/Reveal';
import Picture from '@/components/sf/Picture';
import ClosingCard from '@/components/sf/ClosingCard';
import {
  ChapterNumber,
  SectionBlock,
  numberSections,
  type Section,
} from '@/components/sf/Sections';
import { client, urlFor } from '@/sanity/client';
import { CASE_STUDY, CASE_STUDY_SLUGS } from '@/sanity/queries';
import { projects } from '@/content/portfolio';
import { cta } from '@/content/seed';

export const revalidate = 600;

type Props = { params: Promise<{ slug: string }> };

async function getProject(slug: string): Promise<Record<string, any> | null> {
  const supplied = projects.find((project) => project.slug === slug);
  if (supplied) return supplied;
  return client.fetch<Record<string, any> | null>(CASE_STUDY, { slug }).catch(() => null);
}

export async function generateStaticParams() {
  const rows = await client
    .withConfig({ useCdn: false })
    .fetch<{ slug: string }[]>(CASE_STUDY_SLUGS)
    .catch(() => []);
  return [...new Set([...projects.map((p) => p.slug), ...rows.map((r) => r.slug)])]
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return {
    title: project.brand ? `${project.brand} — ${project.title}` : project.title,
    description: project.tagline,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const supplied = projects.find((project) => project.slug === slug);
  const project = await getProject(slug);
  if (!project) notFound();

  const details = project.projectDetails ?? {};
  const plaque: [string, string][] = [
    ['Industry', details.industry],
    ['Project type', details.projectType],
    ['Services', (details.services ?? []).join(' · ')],
    ['Location', details.location],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  const sections = ((project.sections ?? []) as Section[]).filter(Boolean);
  const numbered = numberSections(sections);
  const finalChapterN = numbered.filter(({ n }) => n !== null).length + 1;

  const title = project.brand ? `${project.brand} — ${project.title}` : project.title as string;

  return (
    <main id="main" className="sf-inner sf-case-study">
      <PageTitle
        label={`(Case Study — ${project.category ?? 'SF Muse'})`}
        title={[title, '']}
        intro={project.tagline}
        num={supplied ? '01' : project.category ?? '01'}
      />
      <HeaderSentinel />

      {supplied && (
        <figure className="sf-plate sf-case-study__hero">
          <Picture plate={supplied.image} loading="eager" />
        </figure>
      )}

      {project.heroImage?.asset && (
        <figure className="sf-plate">
          <img
            src={urlFor(project.heroImage).width(2000).height(1125).fit('crop').auto('format').url()}
            alt={project.heroImage.alt ?? ''}
            width={2000}
            height={1125}
            fetchPriority="high"
            decoding="async"
          />
        </figure>
      )}

      <div className="sf-container sf-reading">
        <div className="sf-sections">
          {supplied && (
            <>
              <section>
                <ChapterNumber label="Brief" n={1} />
                <div className="sf-prose">
                  {supplied.brief.map((text) => <p key={text}>{text}</p>)}
                </div>
              </section>
              <section>
                <ChapterNumber label="Creative approach" n={2} />
                <div className="sf-prose">
                  {supplied.approach.map((text) => <p key={text}>{text}</p>)}
                </div>
              </section>
              <section>
                <ChapterNumber label={supplied.collaborators.length ? 'Scope and founder role' : 'Scope'} n={3} />
                <div className="sf-prose">
                  <ul>{supplied.scope.map((text) => <li key={text}>{text}</li>)}</ul>
                </div>
              </section>
              {supplied.collaborators.length > 0 && (
                <section>
                  <ChapterNumber label="Collaborators / photography" n={4} />
                  <dl className="sf-plaque">
                    {supplied.collaborators.map(([role, name]) => (
                      <div className="sf-plaque__item" key={role}>
                        <dt className="sf-plaque__key">{role}</dt>
                        <dd className="sf-plaque__val">{name}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}
              <section>
                <ChapterNumber label="Deliverables" n={supplied.collaborators.length ? 5 : 4} />
                <div className="sf-prose">
                  <ul>{supplied.deliverables.map((text) => <li key={text}>{text}</li>)}</ul>
                </div>
              </section>
              <section>
                <ChapterNumber label="Selected gallery" n={supplied.collaborators.length ? 6 : 5} />
                <figure className="sf-plate">
                  <Picture plate={supplied.image} />
                </figure>
              </section>
            </>
          )}

          {!supplied && Array.isArray(project.overview) && project.overview.length > 0 && (
            <section>
              <div className="sf-chapter">
                <span className="sf-chapter__label">Overview</span>
                <span className="sf-chapter__num">01</span>
              </div>
              <div className="sf-prose">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <PortableText value={project.overview} />
              </div>
            </section>
          )}

          {numbered.map(({ section, n }) => (
            <SectionBlock key={section._key} section={section} n={n} />
          ))}

          {plaque.length > 0 && (
            <section>
              <div className="sf-chapter">
                <span className="sf-chapter__label">Project details</span>
                <span className="sf-chapter__num">
                  {String(finalChapterN).padStart(2, '0')}
                </span>
              </div>
              <div className="sf-plaque">
                {plaque.map(([key, val]) => (
                  <div key={key} className="sf-plaque__item">
                    <span className="sf-plaque__key">{key}</span>
                    <span className="sf-plaque__val">{val}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {project.closingQuote?.quote && (
            <Reveal>
              <div className="sf-pull">
                <p className="sf-pull__text">&ldquo;{project.closingQuote.quote}&rdquo;</p>
                {project.closingQuote.attribution && (
                  <span className="sf-pull__by">{project.closingQuote.attribution}</span>
                )}
              </div>
            </Reveal>
          )}

          <Reveal>
            <Link className="sf-btn" href="/portfolio">
              All Work <span aria-hidden="true">&#8599;</span>
            </Link>
          </Reveal>
        </div>
      </div>
      {supplied && <ClosingCard head={cta.head} text={cta.text} cta={cta.cta} />}
    </main>
  );
}

