/** Returns the largest number in an array. Throws a TypeError for anything but an array, and a RangeError for an empty array. */
export function max(numbers) {
  if (!Array.isArray(numbers)) throw new TypeError('max expects an array')
  if (numbers.length === 0) throw new RangeError('max of an empty array is undefined')
  return numbers.reduce((largest, n) => (n > largest ? n : largest))
}
