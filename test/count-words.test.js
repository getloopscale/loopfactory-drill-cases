import { describe, expect, it } from 'vitest'

import { countWords } from '../src/count-words.js'

describe('countWords', () => {
  it('treats runs of spaces as one separator', () => {
    expect(countWords('one two  three')).toBe(3)
    expect(countWords('  leading and trailing  ')).toBe(3)
  })
  it('returns 0 for empty or blank text', () => {
    expect(countWords('')).toBe(0)
    expect(countWords('   ')).toBe(0)
  })
  it('refuses anything but a string', () => {
    expect(() => countWords(5)).toThrow(TypeError)
    expect(() => countWords(null)).toThrow(TypeError)
    expect(() => countWords(undefined)).toThrow(TypeError)
  })
})
