// @vitest-environment jsdom

import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import TranslationsExample from '../examples/translations.tsx'

it('close trigger 使用自定义文案', () => {
  render(<TranslationsExample />)

  expect(screen.getByRole('button', { name: 'Remove tag' })).toBeTruthy()
})
