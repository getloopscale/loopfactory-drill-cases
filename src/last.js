/** Returns the last item of an array, or undefined for an empty array. Throws a TypeError for anything but an array. */
export function last(values) {
  if (!Array.isArray(values)) throw new TypeError('last expects an array')
  return values[values.length - 1]
}
