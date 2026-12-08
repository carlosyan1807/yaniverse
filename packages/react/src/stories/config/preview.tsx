import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import addonOnboarding from '@storybook/addon-onboarding'
import addonVitest from '@storybook/addon-vitest'
import { definePreview } from '@storybook/react-vite'
import { ensure, themes } from 'storybook/theming'

import { ThemeDecorator } from './decorators.tsx'

import '../styles/tailwindcss.entry.css'

export default definePreview({
  addons: [addonA11y, addonDocs, addonOnboarding, addonVitest],
  decorators: [ThemeDecorator],
  tags: ['autodocs'],
  globalTypes: {
    theme: {
      defaultValue: 'light',
      toolbar: {
        title: ' 主题',
        icon: 'paintbrush',
        items: [
          { value: 'light', title: '浅色主题' },
          { value: 'dark', title: '深色主题' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  parameters: {
    docs: { codePanel: true, theme: ensure(themes.dark) },
    backgrounds: { disable: true },
    options: {
      storySort: {
        method: 'alphabetical',
        // order: ['笔记', '设计', '组件', '*', 'WIP'],
        includeNames: true,
      },
    },
    controls: { sort: 'requiredFirst', expanded: true, matchers: { color: /(background|color)$/i, date: /Date$/i } },
  },
})
