/** Tells whether an integer is even. Throws a TypeError for anything but an integer, since only integers have a parity. */
export function isEven(n) {
  if (!Number.isInteger(n)) throw new TypeError('isEven expects an integer')
  return n % 2 === 0
}
