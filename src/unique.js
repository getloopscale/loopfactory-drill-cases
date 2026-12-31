/** Returns the distinct values of an array, keeping the first time each appears. Throws a TypeError for anything but an array. */
export function unique(values) {
  if (!Array.isArray(values)) throw new TypeError('unique expects an array')
  return [...new Set(values)]
}
