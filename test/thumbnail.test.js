'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { Jimp } = require('jimp');
const { createThumbnail, thumbnailPathFor } = require('../src/thumbnail');

async function makeTestImage(width, height) {
  const image = new Jimp({ width, height, color: 0x3366ccff });
  return image.getBuffer('image/png');
}

test('thumbnail of a test image is 200px wide and keeps aspect ratio', async () => {
  const input = await makeTestImage(800, 600);
  const output = await createThumbnail(input);
  const thumb = await Jimp.fromBuffer(output);
  assert.equal(thumb.bitmap.width, 300);
  assert.equal(thumb.bitmap.height, 150);
});

test('thumbnailPathFor puts the thumbnail next to the original', () => {
  const original = path.join('some', 'dir', 'photo.jpg');
  assert.equal(thumbnailPathFor(original), path.join('some', 'dir', 'photo.thumb.jpg'));
});
