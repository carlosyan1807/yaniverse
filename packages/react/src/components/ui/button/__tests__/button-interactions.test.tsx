// @vitest-environment jsdom

import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import ClickResolvedExample from '../examples/click-resolved.tsx'
import ContentAndStatesExample from '../examples/content-and-states.tsx'
import IconButtonStatesExample from '../examples/icon-button-states.tsx'
import LoadingLayoutExample from '../examples/loading-layout.tsx'

it('loading and disabled states', () => {
  render(<ContentAndStatesExample />)

  const loading = screen.getByRole('button', { name: 'Saving' })
  expect(loading.getAttribute('aria-busy')).toBe('true')
  expect(loading.getAttribute('aria-disabled')).toBe('true')
  expect(loading.hasAttribute('disabled')).toBe(true)

  expect(screen.getByRole('button', { name: 'Disabled' }).hasAttribute('disabled')).toBe(true)
})

it('click keeps button out of busy state', async () => {
  render(<ClickResolvedExample />)

  const button = screen.getByRole('button', { name: 'Click me' })
  button.click()
  expect(button.getAttribute('aria-busy')).toBeNull()
})

it('icon buttons loading and disabled', () => {
  render(<IconButtonStatesExample />)

  const loading = screen.getByRole('button', { name: 'Loading' })
  expect(loading.getAttribute('aria-busy')).toBe('true')
  expect(loading.hasAttribute('disabled')).toBe(true)
  expect(screen.getByRole('button', { name: 'Disabled' }).hasAttribute('disabled')).toBe(true)
})

it('loading layout keeps indicator slots', () => {
  render(<LoadingLayoutExample />)

  const start = screen.getByRole('button', { name: 'Saving' })
  expect(start.querySelector('svg')).not.toBeNull()
  expect(start.firstElementChild?.tagName).toBe('svg')

  const end = screen.getByRole('button', { name: 'Next' })
  expect(end.querySelectorAll('svg').length).toBe(2)
  expect(end.lastElementChild?.tagName).toBe('svg')

  const none = screen.getByRole('button', { name: 'Plain text' })
  expect(none.querySelector('svg')).toBeNull()
})
