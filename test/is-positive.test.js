import { describe, expect, it } from 'vitest'

import { isPositive } from '../src/is-positive.js'

describe('isPositive', () => {
  it('returns true for a positive number', () => {
    expect(isPositive(3)).toBe(true)
    expect(isPositive(0.5)).toBe(true)
  })
  it('returns false for zero and negative numbers', () => {
    expect(isPositive(0)).toBe(false)
    expect(isPositive(-2)).toBe(false)
  })
  it('refuses a non-number', () => {
    expect(() => isPositive('3')).toThrow(TypeError)
    expect(() => isPositive(NaN)).toThrow(TypeError)
    expect(() => isPositive(null)).toThrow(TypeError)
    expect(() => isPositive(undefined)).toThrow(TypeError)
  })
})
