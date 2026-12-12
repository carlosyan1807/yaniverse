import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import addonVitest from '@storybook/addon-vitest'
import { definePreview } from '@storybook/react-vite'

import { DocsContainer } from '#/stories/components/index.ts'

import { StoryLayout, ThemeDecorator } from './decorators.tsx'

import '../styles/index.css'

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonVitest()],
  decorators: [ThemeDecorator, StoryLayout],
  tags: ['autodocs'],
  globalTypes: {
    theme: {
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
    layout: 'centered',
    docs: { codePanel: true, container: DocsContainer, canvas: { sourceState: 'none' }, toc: true },
    backgrounds: { disable: true },
    controls: { sort: 'requiredFirst', expanded: true, matchers: { color: /(background|color)$/i, date: /Date$/i } },
  },
})
