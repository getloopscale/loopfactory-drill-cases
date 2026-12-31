/** Upper-cases the first character (code point) of text and leaves the rest unchanged. Throws a TypeError for anything but a string. */
export function capitalize(text) {
  if (typeof text !== 'string') throw new TypeError('capitalize expects a string')
  if (text === '') return ''
  const first = String.fromCodePoint(text.codePointAt(0))
  return first.toUpperCase() + text.slice(first.length)
}
