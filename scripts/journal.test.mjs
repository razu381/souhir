import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { essayClosing, essays, journalHero, journalQuote, readingMinutes } from '../src/content/journal.ts';
import { journal } from '../src/content/seed.ts';
import { services } from '../src/content/services.ts';

test('Every essay is complete, and its service link lands on a real service', () => {
  assert.equal(new Set(essays.map((e) => e.slug)).size, 5);
  const anchors = services.map((s) => `/services#${s.id}`);
  for (const essay of essays) {
    assert(essay.sections.length && essay.sections.every((s) => s.blocks.length), essay.slug);
    assert(readingMinutes(essay) >= 5, essay.slug);
    assert(anchors.includes(essay.perspective.link.href), essay.slug);
  }
});

test("Home's article cards open essays with the same title", () => {
  for (const { title, href } of [journal.featured, ...journal.rows]) {
    assert.equal(essays.find((e) => `/journal/${e.slug}` === href)?.title, title);
  }
});

test('Every Journal image and responsive width matches its generated file', async () => {
  const banners = [journalHero, journalQuote.image, essayClosing];
  for (const image of [...banners, ...banners.map((b) => b.mobile), ...essays.map((e) => e.image)]) {
    assert(image.alt.trim());
    for (const candidate of image.srcSet.split(', ')) {
      const [src, width] = candidate.split(' ');
      const file = await sharp(fileURLToPath(new URL(`../public${src}`, import.meta.url))).metadata();
      assert.equal(file.width, parseInt(width), src);
      assert(Math.abs(file.width / file.height - image.width / image.height) < 0.01, src);
    }
  }
});
