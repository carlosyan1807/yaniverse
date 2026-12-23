import type { Decorator } from '@storybook/react-vite'
import { useEffect } from 'react'

import { createContext } from '#/utils/index.ts'

type ThemeContext = {
  mode: 'light' | 'dark'
}

export const [ThemeContext, useTheme] = createContext<ThemeContext>({ name: 'ThemeContext' })

export const withTheme: Decorator = (Story, context) => {
  const mode = context.globals.theme

  useEffect(() => {
    document.documentElement.dataset.appearance = mode
  }, [mode])

  return (
    <ThemeContext value={{ mode }}>
      <Story />
    </ThemeContext>
  )
}
