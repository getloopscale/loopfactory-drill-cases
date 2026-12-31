/** Adds the values in an array. Throws a TypeError for anything but an array. */
export function sum(numbers) {
  if (!Array.isArray(numbers)) throw new TypeError('sum expects an array')
  return numbers.reduce((total, number) => total + number, 0)
}
