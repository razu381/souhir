import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { editorial, editorialFeatures } from '../src/content/seed.ts';

test('Editorial follows the content master (v4 §05)', () => {
  assert.equal(editorial.head.join(''), 'Editorial Recognition & Creative Perspectives.');
  const publications = editorialFeatures.map((f) => f.publication).join(' ');
  for (const name of ['Artego', 'Quadro', 'Moevir']) assert.match(publications, new RegExp(name));
  // Every link has a label; every feature names its publication and issue.
  for (const f of editorialFeatures) {
    assert.equal(Boolean(f.href), Boolean(f.read), f.title);
    assert.deepEqual(f.credits.filter(([role]) => role !== 'Photography').map(([role]) => role), ['Publication', 'Issue']);
  }
});

test('Every Editorial cover matches its generated files', async () => {
  for (const { image } of editorialFeatures) {
    assert(image.alt.trim());
    for (const candidate of image.srcSet.split(', ')) {
      const [file, width] = candidate.split(' ');
      const meta = await sharp(fileURLToPath(new URL(`../public${file}`, import.meta.url))).metadata();
      assert.equal(meta.width, Number(width.slice(0, -1)), file);
      assert(Math.abs(meta.width * image.height / image.width - meta.height) <= 1, file); // the baker floors
    }
  }
});
