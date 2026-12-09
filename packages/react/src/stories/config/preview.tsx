import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import addonVitest from '@storybook/addon-vitest'
import { definePreview } from '@storybook/react-vite'
import { themes } from 'storybook/theming'

import { ThemeDecorator } from './decorators.tsx'

import '../styles/tailwindcss.entry.css'

export default definePreview({
  // v11：preview 侧 addon 需调用工厂拿到 PreviewAddon（不再是直接传默认导出函数）
  addons: [addonA11y(), addonDocs(), addonVitest()],
  decorators: [ThemeDecorator],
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
    // v11：docs.theme 的类型收窄为 ThemeVars，theme-data helper（ensure/create）由 addon-docs 内部处理
    docs: { codePanel: true, theme: themes.dark },
    backgrounds: { disable: true },
    controls: { sort: 'requiredFirst', expanded: true, matchers: { color: /(background|color)$/i, date: /Date$/i } },
  },
})
