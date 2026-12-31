import { describe, expect, it } from 'vitest'

import { isEven } from '../src/is-even.js'

describe('isEven', () => {
  it('returns true for an even integer', () => {
    expect(isEven(2)).toBe(true)
  })
  it('returns false for an odd integer', () => {
    expect(isEven(3)).toBe(false)
  })
  it('handles zero and negative integers', () => {
    expect(isEven(0)).toBe(true)
    expect(isEven(-2)).toBe(true)
    expect(isEven(-3)).toBe(false)
  })
  it('refuses a non-integer', () => {
    expect(() => isEven(1.5)).toThrow(TypeError)
    expect(() => isEven('2')).toThrow(TypeError)
    expect(() => isEven(NaN)).toThrow(TypeError)
  })
})
