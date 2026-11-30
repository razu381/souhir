import assert from 'node:assert/strict';
import test from 'node:test';
import { journal, journalImage } from '../src/content/seed.ts';

test('Home and Journal use the approved delivery for known articles', () => {
  const fallback = { src: '/cms-image.webp', width: 1200, height: 800, alt: 'CMS story' };
  for (const article of [journal.featured, ...journal.rows]) {
    assert.equal(journalImage(article.title, fallback), article.image);
  }
});

test('New CMS articles retain their own image and responsive candidates', () => {
  const fallback = { src: '/new.webp', srcSet: '/new.webp 1200w', width: 1200, height: 800, alt: 'New story' };
  assert.equal(journalImage('A new article', fallback), fallback);
});
