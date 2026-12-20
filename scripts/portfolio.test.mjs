import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import {
  projects, selectedWork, portfolioFilters, portfolioHero, portfolioClosing,
} from '../src/content/portfolio.ts';

test('Every card links to a complete project, and the grid has no hole', () => {
  const routes = projects.map((project) => `/portfolio/${project.slug}`);
  assert.equal(new Set(routes).size, projects.length);
  assert.deepEqual(selectedWork.map((item) => item.href), routes);
  const cells = selectedWork.length + selectedWork.filter((item) => item.wide).length;
  assert.equal(cells % 3, 0);
  const rooms = new Set(selectedWork.map((item) => item.category));
  assert.deepEqual(rooms, new Set(portfolioFilters.slice(1).map((filter) => filter.slug)));
  for (const { slug, status, subtitle, closing, sections, details } of projects) {
    assert(status && subtitle && closing && details.length, slug);
    assert(sections.length && sections.every((section) => section.blocks.length), slug);
    assert.equal(new Set(sections.map((section) => section.title)).size, sections.length, slug);
  }
});

test('Every Portfolio image and responsive width matches its generated file', async () => {
  const images = [portfolioHero, portfolioHero.mobile, portfolioClosing, portfolioClosing.mobile,
    ...projects.map((project) => project.image), ...selectedWork.map((item) => item.image)];
  for (const image of images) {
    assert(image.alt.trim());
    const full = await sharp(fileURLToPath(new URL(`../public${image.src}`, import.meta.url))).metadata();
    assert.equal(full.width, image.width, image.src);
    assert.equal(full.height, image.height, image.src);
    for (const candidate of image.srcSet.split(', ')) {
      const [file, width] = candidate.split(' ');
      const rendition = await sharp(fileURLToPath(new URL(`../public${file}`, import.meta.url))).metadata();
      assert.equal(rendition.width, Number(width.slice(0, -1)), file);
    }
  }
});
