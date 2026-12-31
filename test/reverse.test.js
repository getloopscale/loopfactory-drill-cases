import { describe, expect, it } from 'vitest'

import { reverse } from '../src/reverse.js'

describe('reverse', () => {
  it('reverses a string', () => {
    expect(reverse('abc')).toBe('cba')
  })
  it('returns an empty string for an empty string', () => {
    expect(reverse('')).toBe('')
  })
  it('keeps a surrogate pair whole', () => {
    expect(reverse('a😀b')).toBe('b😀a')
  })
  it('refuses a non-string', () => {
    expect(() => reverse(7)).toThrow(TypeError)
    expect(() => reverse(null)).toThrow(TypeError)
    expect(() => reverse(['a'])).toThrow(TypeError)
  })
})
