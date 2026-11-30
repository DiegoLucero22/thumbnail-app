'use strict';

const path = require('node:path');
const { Jimp } = require('jimp');

const DEFAULT_WIDTH = 200;

/**
 * Resize an image to the given width, preserving aspect ratio.
 * Pure with respect to the outside world: buffer in, buffer out (no fs, no Electron).
 *
 * @param {Buffer} input - Encoded image (PNG, JPEG, BMP, GIF, TIFF).
 * @param {{ width?: number }} [options]
 * @returns {Promise<Buffer>} Encoded thumbnail in the same format as the input.
 */
async function createThumbnail(input, { width = DEFAULT_WIDTH } = {}) {
  if (!Number.isInteger(width) || width <= 0) {
    throw new RangeError(`width must be a positive integer, got ${width}`);
  }
  const image = await Jimp.fromBuffer(input);
  image.resize({ w: width });
  return image.getBuffer(image.mime);
}

/**
 * Path where the thumbnail of `originalPath` should be saved:
 * /dir/photo.jpg -> /dir/photo.thumb.jpg
 *
 * @param {string} originalPath
 * @returns {string}
 */
function thumbnailPathFor(originalPath) {
  const { dir, name, ext } = path.parse(originalPath);
  return path.join(dir, `${name}.thumb${ext}`);
}

module.exports = { createThumbnail, thumbnailPathFor, DEFAULT_WIDTH };
