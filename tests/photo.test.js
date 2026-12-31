import { describe, expect, test } from 'vitest'
import { cropRect } from '../src/logic/photo.js'

describe('crop coordinates', () => {
  test('converts fractions to pixels', () => {
    expect(cropRect(1000, 800, { x: .1, y: .25, width: .7, height: .5 }))
      .toEqual({ x: 100, y: 200, width: 700, height: 400 })
  })
  test('keeps the crop within the image', () => {
    expect(cropRect(100, 80, { x: .9, y: .9, width: .5, height: .5 }))
      .toEqual({ x: 90, y: 72, width: 10, height: 8 })
  })
})

