import { describe, expect, it } from 'vitest'

import { unique } from '../src/unique.js'

describe('unique', () => {
  it('keeps the first time each value appears', () => {
    expect(unique([1, 2, 2, 3, 1])).toEqual([1, 2, 3])
  })
  it('returns an empty array for an empty array', () => {
    expect(unique([])).toEqual([])
  })
  it('refuses anything but an array', () => {
    expect(() => unique('abc')).toThrow(TypeError)
  })
})
