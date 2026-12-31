import { describe, expect, it } from 'vitest'

import { sum } from '../src/sum.js'

describe('sum', () => {
  it('adds the numbers in an array', () => {
    expect(sum([1, 2, 3])).toBe(6)
  })
  it('returns 0 for an empty array', () => {
    expect(sum([])).toBe(0)
  })
  it('refuses anything but an array', () => {
    expect(() => sum('12')).toThrow(TypeError)
  })
})
