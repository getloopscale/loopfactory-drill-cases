import { describe, expect, it } from 'vitest'

import { average } from '../src/average.js'

describe('average', () => {
  it('returns the arithmetic mean of an array', () => {
    expect(average([2, 4, 6])).toBe(4)
  })
  it('throws a RangeError for an empty array', () => {
    expect(() => average([])).toThrow(RangeError)
  })
  it('refuses anything but an array', () => {
    expect(() => average('12')).toThrow(TypeError)
  })
})
