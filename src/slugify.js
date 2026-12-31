/** Lowercases text and joins its words with single hyphens. Throws a TypeError for anything but a string. */
export function slugify(text) {
  if (typeof text !== 'string') throw new TypeError('slugify expects a string')
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
