import { describe, expect, it } from 'vitest'

import { padLeft } from '../src/pad-left.js'

describe('padLeft', () => {
  it('pads short text on the left with spaces', () => {
    expect(padLeft('7', 3)).toBe('  7')
    expect(padLeft('', 2)).toBe('  ')
  })
  it('leaves text at or beyond the width unchanged', () => {
    expect(padLeft('abcd', 2)).toBe('abcd')
    expect(padLeft('abc', 3)).toBe('abc')
  })
  it('refuses anything but a string', () => {
    expect(() => padLeft(7, 3)).toThrow(TypeError)
    expect(() => padLeft(null, 3)).toThrow(TypeError)
    expect(() => padLeft(undefined, 3)).toThrow(TypeError)
  })
})
