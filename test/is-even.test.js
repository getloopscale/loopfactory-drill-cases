import { describe, expect, it } from 'vitest'

import { isEven } from '../src/is-even.js'

describe('isEven', () => {
  it('returns true for an even integer', () => {
    expect(isEven(2)).toBe(true)
  })
  it('returns false for an odd integer', () => {
    expect(isEven(3)).toBe(false)
  })
  it('refuses non-integers', () => {
    expect(() => isEven(1.5)).toThrow(TypeError)
  })
})
