/** Repeats text the given number of times. Throws a TypeError for text that is not a string, and a RangeError for a count that is not a non-negative integer. */
export function repeat(text, times) {
  if (typeof text !== 'string') throw new TypeError('repeat expects a string')
  if (!Number.isInteger(times) || times < 0) {
    throw new RangeError(`times ${times} is not a non-negative integer`)
  }
  return text.repeat(times)
}
