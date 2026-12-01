import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { projects, selectedWork, concepts } from '../src/content/portfolio.ts';

test('Every featured card links to a supplied project; concepts stay separate', () => {
  const routes = projects.map((project) => `/portfolio/${project.slug}`);
  assert.equal(new Set(routes).size, projects.length);
  assert.deepEqual(selectedWork.map((item) => item.href), routes);
  assert(concepts.every((item) => item.href === null));
  assert(projects.every((project) => project.brief.length && project.approach.length && project.deliverables.length));
});

test('Every Portfolio image and responsive width matches its generated file', async () => {
  const images = [...projects.flatMap((project) => [project.card, project.image]), ...concepts.map((item) => item.image)];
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
