import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'

test('la toolchain RTL/jsdom renderiza jsx', () => {
  render(<h1>ministore</h1>)
  expect(screen.getByRole('heading', { level: 1, name: 'ministore' })).toBeDefined()
})
