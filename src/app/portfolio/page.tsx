import type { Metadata } from 'next';
import CollectionHero from '@/components/sf/CollectionHero';
import WorkGrid from '@/components/sf/WorkGrid';
import ClosingCard from '@/components/sf/ClosingCard';
import * as seed from '@/content/seed';
import * as content from '@/content/portfolio';

export const revalidate = 600;

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'A curated selection of work exploring the intersection of luxury, culture, storytelling and modern brand experience.',
};

export default function PortfolioPage() {
  return (
    <main id="main" className="sf-inner sf-portfolio">
      <CollectionHero
        label="Selected Work"
        title={content.heading}
        intro={content.introduction}
        image={content.portfolioHero}
        cta={seed.cta.cta}
      />

      <section className="sf-section sf-room sf-room--noir sf-work sf-folio" id="work">
        <div className="sf-container">
          <h2 className="sf-sr-only">Projects</h2>
          <WorkGrid
            statement=""
            filters={content.portfolioFilters}
            items={content.selectedWork}
            cta="View Case Study"
          />
        </div>
      </section>

      <ClosingCard
        rule={false}
        head={seed.cta.head}
        text={seed.cta.text}
        cta={seed.cta.cta}
        image={content.portfolioClosing}
      />
    </main>
  );
}
