import type { Decorator } from '@storybook/react-vite'
import { useEffect } from 'react'

import { StorySection } from '#/stories/components/index.ts'
import { createContext } from '#/utils/index.ts'

export type ThemeContext = {
  mode: 'light' | 'dark'
}

export const [ThemeContext, useTheme] = createContext<ThemeContext>({ name: 'ThemeContext' })

export const ThemeDecorator: Decorator = (Story, context) => {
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

export type StoryLayoutConfig = false | { description?: string }

export const StoryLayout: Decorator = (Story, context) => {
  const config = context.parameters.storyLayout
  if (config === false) return <Story />

  const description =
    (typeof config === 'object' ? config.description : undefined) ?? context.parameters.docs?.description?.story

  return (
    <StorySection description={context.viewMode === 'story' ? description : undefined}>
      <Story />
    </StorySection>
  )
}
