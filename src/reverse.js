/** Reverses text by code point, so characters outside the BMP stay whole. Throws a TypeError for anything but a string. */
export function reverse(text) {
  if (typeof text !== 'string') throw new TypeError('reverse expects a string')
  return Array.from(text).reverse().join('')
}
