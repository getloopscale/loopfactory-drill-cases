import { describe, expect, it } from 'vitest'

import { last } from '../src/last.js'

describe('last', () => {
  it('returns the last item of an array', () => {
    expect(last([4, 5])).toBe(5)
    expect(last([7])).toBe(7)
  })
  it('returns undefined for an empty array', () => {
    expect(last([])).toBeUndefined()
  })
  it('refuses anything but an array', () => {
    expect(() => last('ab')).toThrow(TypeError)
    expect(() => last(null)).toThrow(TypeError)
  })
})
