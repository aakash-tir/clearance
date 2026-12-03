import { describe, expect, it } from 'vitest'
import config from './vite.config.ts'

describe('Vite dev server', () => {
  it('runs on fixed port 5500 and refuses to fall back to another port', () => {
    // 5500 is this app's slot in the machine-wide port plan. Without strictPort, Vite
    // would quietly pick 5501 when 5500 is busy, and the collision would go unnoticed.
    expect(config.server?.port).toBe(5500)
    expect(config.server?.strictPort).toBe(true)
  })
})
