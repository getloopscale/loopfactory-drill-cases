import { describe, expect, it } from 'vitest'

import { slugify } from '../src/slugify.js'

describe('slugify', () => {
  it('lowercases and joins words with a hyphen', () => {
    expect(slugify('Hello World')).toBe('hello-world')
  })
  it('folds runs of spaces and punctuation and trims hyphens', () => {
    expect(slugify('  A, b!  ')).toBe('a-b')
  })
  it('refuses anything but a string', () => {
    expect(() => slugify(42)).toThrow(TypeError)
  })
})
