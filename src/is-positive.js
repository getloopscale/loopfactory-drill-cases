/** Tells whether a number is greater than zero. Throws a TypeError for anything but a number, NaN included. */
export function isPositive(n) {
  if (typeof n !== 'number' || Number.isNaN(n)) throw new TypeError('isPositive expects a number')
  return n > 0
}
