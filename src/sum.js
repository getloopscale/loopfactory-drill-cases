/** Adds up an array of numbers. Returns 0 for an empty array. Throws a TypeError for anything but an array. */
export function sum(numbers) {
  if (!Array.isArray(numbers)) throw new TypeError('sum expects an array')
  return numbers.reduce((total, n) => total + n, 0)
}
