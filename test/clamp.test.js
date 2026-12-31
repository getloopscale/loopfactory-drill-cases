import { describe, expect, it } from 'vitest'

import { clamp } from '../src/clamp.js'

describe('clamp', () => {
  it('keeps a value inside the range', () => {
    expect(clamp(5, 0, 10)).toBe(5)
  })
  it('raises a value below the range to min', () => {
    expect(clamp(-1, 0, 10)).toBe(0)
  })
  it('lowers a value above the range to max', () => {
    expect(clamp(11, 0, 10)).toBe(10)
  })
  it('refuses min above max', () => {
    expect(() => clamp(1, 10, 0)).toThrow(RangeError)
  })
})
