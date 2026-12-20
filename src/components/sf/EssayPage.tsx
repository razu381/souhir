import Link from 'next/link';
import { author, essayClosing, readingMinutes, type Essay } from '@/content/journal';
import { cta } from '@/content/seed';
import ClosingCard from './ClosingCard';
import CollectionHero from './CollectionHero';
import Reveal from './Reveal';

/** One of the client's essays, on the case studies' frame (case-study.css). */
export default function EssayPage({ essay }: { essay: Essay }) {
  const { perspective } = essay;
  return (
    <main id="main" className="sf-inner sf-case-study sf-case-study--portrait sf-essay">
      <CollectionHero
        label={`The Journal — ${essay.category}`}
        title={[essay.title, '']}
        subtitle={essay.subtitle}
        intro={essay.note}
        image={{ ...essay.image, sizes: '(min-width: 768px) 52vw, 100vw' }}
      />

      <article className="sf-section sf-room sf-room--ivory">
        <div className="sf-container">
          {essay.sections.map(({ title, blocks }, i) => (
            <section className="sf-cs-section" key={title ?? i}>
              {title ? (
                <h2 className="sf-cs-head">{title}</h2>
              ) : (
                <dl className="sf-plaque sf-essay__meta">
                  <div className="sf-plaque__item">
                    <dt className="sf-plaque__key">Written by</dt>
                    <dd className="sf-plaque__val">{author}</dd>
                  </div>
                  <div className="sf-plaque__item">
                    <dt className="sf-plaque__key">Reading time</dt>
                    <dd className="sf-plaque__val">{readingMinutes(essay)} minutes</dd>
                  </div>
                </dl>
              )}
              <div className="sf-cs-text">
                {blocks.map((block) =>
                  typeof block === 'string' ? (
                    <p key={block}>{block}</p>
                  ) : (
                    <p className="sf-essay__lines" key={block.lines[0]}>
                      {block.lines.map((line) => <span key={line}>{line} </span>)}
                    </p>
                  ),
                )}
              </div>
            </section>
          ))}
        </div>
      </article>

      <div className="sf-section sf-room sf-room--noir">
        <section className="sf-container sf-cs-section">
          <div>
            <Reveal as="h2" className="sf-cs-head">An SF Muse perspective</Reveal>
            <p className="sf-cs-label sf-essay__field">{perspective.title}</p>
          </div>
          <Reveal className="sf-cs-text" delay={90}>
            <p>{perspective.text}</p>
            <div className="sf-cs-actions">
              <Link className="sf-btn" href={perspective.link.href}>
                {perspective.link.label} <span aria-hidden="true">&#8599;</span>
              </Link>
              <Link className="sf-btn" href="/journal">
                The Journal <span aria-hidden="true">&#8599;</span>
              </Link>
            </div>
          </Reveal>
        </section>
      </div>

      <ClosingCard head={cta.head} text={cta.text} cta={cta.cta} image={essayClosing} />
    </main>
  );
}
