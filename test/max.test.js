import { describe, expect, it } from 'vitest'

import { max } from '../src/max.js'

describe('max', () => {
  it('returns the largest number in an array', () => {
    expect(max([3, 9, 2])).toBe(9)
  })
  it('handles negative numbers and a single item', () => {
    expect(max([-5, -1, -3])).toBe(-1)
    expect(max([4])).toBe(4)
  })
  it('refuses an empty array', () => {
    expect(() => max([])).toThrow(RangeError)
  })
  it('refuses anything but an array', () => {
    expect(() => max('12')).toThrow(TypeError)
    expect(() => max(null)).toThrow(TypeError)
  })
})
