/** Counts the words in a string; any run of whitespace is one separator. Throws a TypeError for anything but a string. */
export function countWords(text) {
  if (typeof text !== 'string') throw new TypeError('countWords expects a string')
  const trimmed = text.trim()
  return trimmed === '' ? 0 : trimmed.split(/\s+/).length
}
