import { describe, expect, it } from 'vitest'

import { repeat } from '../src/repeat.js'

describe('repeat', () => {
  it('repeats text the given number of times', () => {
    expect(repeat('ab', 3)).toBe('ababab')
  })
  it('returns an empty string for zero times', () => {
    expect(repeat('ab', 0)).toBe('')
  })
  it('refuses a negative count', () => {
    expect(() => repeat('ab', -1)).toThrow(RangeError)
  })
  it('refuses a non-integer count', () => {
    expect(() => repeat('ab', 1.5)).toThrow(RangeError)
    expect(() => repeat('ab', Infinity)).toThrow(RangeError)
    expect(() => repeat('ab', NaN)).toThrow(RangeError)
  })
  it('refuses a non-string', () => {
    expect(() => repeat(7, 2)).toThrow(TypeError)
    expect(() => repeat(null, 2)).toThrow(TypeError)
  })
})
