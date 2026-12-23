import { render, screen } from '@testing-library/react'
import { test, expect } from 'vitest'
import App from './App'

test('shows the heading', () => {
  render(<App />)
  expect(screen.getByText('Rayyan CI/CD Demo v1')).toBeTruthy()
})
