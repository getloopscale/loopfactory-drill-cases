/** Reverses text. Throws a TypeError for anything but a string. */
export function reverse(text) {
  if (typeof text !== 'string') throw new TypeError('reverse expects a string')
  return [...text].reverse().join('')
}
