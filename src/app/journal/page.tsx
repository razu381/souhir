import type { Metadata } from 'next';
import PageTitle, { HeaderSentinel } from '@/components/sf/PageTitle';
import { JournalIndex } from '@/components/sf/HomeSections';
import ClosingCard from '@/components/sf/ClosingCard';
import { getHomeData } from '@/sanity/fetch';
import * as seed from '@/content/seed';

export const revalidate = 600;

export const metadata: Metadata = {
  title: 'The Journal',
  description:
    'Perspectives on luxury, creativity, hospitality, branding, and the evolving relationship between culture, technology, and human experience.',
};

export default async function JournalPage() {
  const data = await getHomeData();
  const journal = {
    ...data.journal,
    featured: {
      ...data.journal.featured,
      image: seed.journalImage(data.journal.featured.title, data.journal.featured.image),
    },
    rows: data.journal.rows.map((row) => ({ ...row, image: seed.journalImage(row.title, row.image) })),
  };

  return (
    <main id="main" className="sf-inner">
      <PageTitle
        label="(The Journal)"
        title={['Ideas, Atmosphere & ', 'Creative Intelligence.']}
        intro={data.journal.statement}
        num="01"
      />
      <HeaderSentinel />

      <JournalIndex data={journal} className="sf-room sf-room--ivory" />

      <ClosingCard
        head={seed.cta.head}
        text={seed.cta.text}
        cta={seed.cta.cta}
      />
    </main>
  );
}
