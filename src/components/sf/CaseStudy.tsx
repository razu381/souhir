import type { CSSProperties } from 'react';
import Link from 'next/link';
import { portfolioClosing, type Block, type PortfolioProject } from '@/content/portfolio';
import { cta } from '@/content/seed';
import ClosingCard from './ClosingCard';
import CollectionHero from './CollectionHero';
import { Headed } from './HomeSections';
import Reveal from './Reveal';

type Section = PortfolioProject['sections'][number];
type Items = Extract<Block, { items: unknown }>;

const isItems = (block: Block): block is Items => typeof block !== 'string' && 'items' in block;

function Text({ blocks }: { blocks: Block[] }) {
  return (
    <Reveal className="sf-cs-text" delay={90}>
      {blocks.map((block) => {
        if (typeof block === 'string') return <p key={block}>{block}</p>;
        if (isItems(block)) return null;
        return (
          <ul className="sf-svc-service__list" key={block.list[0]}>
            {block.list.map((text) => <li key={text}>{text}</li>)}
          </ul>
        );
      })}
    </Reveal>
  );
}

/** Heading left, words right; numbered points hang full width beneath them. */
function StorySection({ section, status }: { section: Section; status?: string }) {
  const at = section.blocks.findIndex(isItems);
  const points = at < 0 ? null : (section.blocks[at] as Items).items;
  const after = points ? section.blocks.slice(at + 1) : [];
  return (
    <section className="sf-cs-section">
      <div>
        <Reveal as="h2" className="sf-cs-head">{section.title}</Reveal>
        {status && (
          <Reveal className="sf-cs-status" delay={60}>
            <p className="sf-cs-label">Project status</p>
            <p>{status}</p>
          </Reveal>
        )}
      </div>
      <Text blocks={points ? section.blocks.slice(0, at) : section.blocks} />
      {points && (
        // Six points read as two rows of three; two and four stay on one row.
        <ol className="sf-cs-points" style={{ '--cs-cols': points.length === 6 ? 3 : points.length } as CSSProperties}>
          {points.map(({ label, title, text }, i) => (
            <Reveal as="li" key={title} delay={(i % 4) * 60}>
              <span className="sf-cs-label">{label ?? String(i + 1).padStart(2, '0')}</span>
              <h3 className="sf-cs-points__title">{title}</h3>
              {text.map((line) => <p key={line}>{line}</p>)}
            </Reveal>
          ))}
        </ol>
      )}
      {after.length > 0 && <Text blocks={after} />}
    </section>
  );
}

/**
 * CaseStudy — a Portfolio project on the site's own frame: the photographic
 * entrance, then champagne and noir rooms, the closing line, the credits.
 * A section with numbered points hangs in noir; neighbours of one tone share a room.
 */
export default function CaseStudy({ project }: { project: PortfolioProject }) {
  const rooms: { dark: boolean; sections: Section[] }[] = [];
  for (const section of project.sections) {
    const dark = section.blocks.some(isItems);
    if (rooms.at(-1)?.dark === dark) rooms.at(-1)!.sections.push(section);
    else rooms.push({ dark, sections: [section] });
  }
  // "Where Style Meets Motion | Featuring Vessita": the line, then the brand.
  const [line, brand] = project.subtitle.split(' | ');
  const [name, rest] = project.title.split(' — ');
  const portrait = project.image.height > project.image.width;

  return (
    <main
      id="main"
      className={`sf-inner sf-case-study${portrait ? ' sf-case-study--portrait' : ''}`}
      style={project.focus ? { '--cs-focus': project.focus } as CSSProperties : undefined}
    >
      <CollectionHero
        label={`Case Study — ${project.category}`}
        title={
          <>
            {name}
            {rest && <> <span className="sf-cs-dash">—</span> {rest}</>}
          </>
        }
        subtitle={<>{line}{brand && <span className="sf-cs-label">{brand}</span>}</>}
        intro={project.tagline}
        image={project.image}
      />

      {rooms.map(({ dark, sections }) => (
        <div className={`sf-section sf-room sf-room--${dark ? 'noir' : 'ivory'}`} key={sections[0].title}>
          <div className="sf-container">
            {sections.map((section) => (
              <StorySection
                key={section.title}
                section={section}
                status={section === project.sections[0] ? project.status : undefined}
              />
            ))}
          </div>
        </div>
      ))}

      <div className="sf-section sf-room sf-room--noir">
        <div className="sf-container">
          <Reveal as="p" className="sf-cs-closing"><Headed head={project.closing} /></Reveal>
        </div>
      </div>

      <div className="sf-section sf-room sf-room--ivory">
        <section className="sf-container sf-cs-section">
          <Reveal as="h2" className="sf-cs-head">Project details</Reveal>
          <div>
            <dl className="sf-plaque">
              {project.details.map(([key, value]) => (
                <div className="sf-plaque__item" key={key}>
                  <dt className="sf-plaque__key">{key}</dt>
                  <dd className="sf-plaque__val">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="sf-cs-actions">
              {project.link && (
                <a className="sf-btn" href={project.link.href} target="_blank" rel="noreferrer">
                  {project.link.label} <span aria-hidden="true">&#8599;</span>
                </a>
              )}
              <Link className="sf-btn" href="/portfolio">
                All Work <span aria-hidden="true">&#8599;</span>
              </Link>
            </div>
          </div>
        </section>
      </div>

      <ClosingCard head={cta.head} text={cta.text} cta={cta.cta} image={portfolioClosing} />
    </main>
  );
}
