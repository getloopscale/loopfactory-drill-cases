/** Returns the first item of an array, or undefined for an empty array. Throws a TypeError for anything but an array. */
export function first(values) {
  if (!Array.isArray(values)) throw new TypeError('first expects an array')
  return values[0]
}
