import { describe, expect, it } from 'vitest'

import { first } from '../src/first.js'

describe('first', () => {
  it('returns the first element of an array', () => {
    expect(first([4, 5])).toBe(4)
  })
  it('returns undefined for an empty array', () => {
    expect(first([])).toBeUndefined()
  })
  it('refuses anything but an array', () => {
    expect(() => first('ab')).toThrow(TypeError)
    expect(() => first(null)).toThrow(TypeError)
  })
})
