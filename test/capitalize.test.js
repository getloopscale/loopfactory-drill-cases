import { describe, expect, it } from 'vitest'

import { capitalize } from '../src/capitalize.js'

describe('capitalize', () => {
  it('capitalize upper-cases only the first character', () => {
    expect(capitalize('hello world')).toBe('Hello world')
    expect(capitalize('hELLO')).toBe('HELLO')
  })
  it('returns an empty string for an empty string', () => {
    expect(capitalize('')).toBe('')
  })
  it('keeps a leading surrogate pair whole', () => {
    expect(capitalize('😀abc')).toBe('😀abc')
  })
  it('refuses a non-string', () => {
    expect(() => capitalize(42)).toThrow(TypeError)
    expect(() => capitalize(null)).toThrow(TypeError)
    expect(() => capitalize(['a'])).toThrow(TypeError)
  })
})
