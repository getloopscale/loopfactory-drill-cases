/** Pads text on the left with spaces up to width; text already at least width long comes back unchanged. Throws a TypeError for anything but a string. */
export function padLeft(text, width) {
  if (typeof text !== 'string') throw new TypeError('padLeft expects a string')
  return text.padStart(width, ' ')
}
