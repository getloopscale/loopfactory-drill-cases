import { describe, expect, it } from 'vitest'

import { reverse } from '../src/reverse.js'

describe('reverse', () => {
  it('reverses text', () => {
    expect(reverse('abc')).toBe('cba')
  })
  it('keeps empty text empty', () => {
    expect(reverse('')).toBe('')
  })
  it('refuses anything but a string', () => {
    expect(() => reverse(7)).toThrow(TypeError)
  })
})
