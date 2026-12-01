import type { Metadata } from 'next';
import PageTitle, { HeaderSentinel } from '@/components/sf/PageTitle';
import WorkGrid from '@/components/sf/WorkGrid';
import ClosingCard from '@/components/sf/ClosingCard';
import * as seed from '@/content/seed';
import * as content from '@/content/portfolio';

export const revalidate = 600;

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'A curated collection of visual stories and brand experiences shaped through atmosphere, perception, and creative intelligence.',
};

export default function PortfolioPage() {
  return (
    <main id="main" className="sf-inner sf-portfolio">
      <PageTitle
        label="(Selected Work)"
        title={content.heading}
        intro={content.introduction}
        num="01"
      />
      <HeaderSentinel />

      <section className="sf-section sf-room sf-room--ivory sf-work" id="work">
        <div className="sf-container">
          <div className="sf-chapter">
            <h2 className="sf-chapter__label">(Brand Work)</h2>
            <span className="sf-chapter__num">01</span>
          </div>
          <WorkGrid
            statement=""
            filters={[]}
            items={content.selectedWork}
          />
        </div>
      </section>

      <section className="sf-section sf-room sf-room--ivory sf-work" id="concepts">
        <div className="sf-container">
          <div className="sf-chapter">
            <h2 className="sf-chapter__label">(Editorial &amp; Concept Gallery)</h2>
            <span className="sf-chapter__num">02</span>
          </div>
          <WorkGrid
            statement={content.conceptIntroduction}
            filters={[]}
            items={content.concepts}
          />
        </div>
      </section>

      <ClosingCard
        head={seed.cta.head}
        text={seed.cta.text}
        cta={seed.cta.cta}
      />
    </main>
  );
}
