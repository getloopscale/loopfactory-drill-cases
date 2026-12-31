/** Limits value to the range from min to max. Throws a RangeError when min is above max. */
export function clamp(value, min, max) {
  if (min > max) throw new RangeError(`min ${min} is above max ${max}`)
  return Math.min(Math.max(value, min), max)
}
