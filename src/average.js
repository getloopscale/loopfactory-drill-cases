/** Returns the arithmetic mean of an array of numbers. Throws a TypeError for anything but an array and a RangeError for an empty array. */
export function average(numbers) {
  if (!Array.isArray(numbers)) throw new TypeError('average expects an array')
  if (numbers.length === 0) throw new RangeError('average expects a non-empty array')
  return numbers.reduce((total, n) => total + n, 0) / numbers.length
}
