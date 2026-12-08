import type { State } from 'storybook/manager-api'
import { addons } from 'storybook/manager-api'

import { capitalize } from '@yaniverse/toolkit/string'

addons.setConfig({
  layoutCustomisations: {
    showPanel(state: State, defaultValue: boolean) {
      const tags = state.index?.[state.storyId]?.tags ?? []

      if (tags.includes('noPanel')) {
        return false
      }

      return defaultValue
    },
  },
  sidebar: {
    renderLabel: ({ name, type }) => {
      if (type === 'group' && name === 'ui') return `${name.toUpperCase()}`
      if (type === 'component') return `${capitalize(name)}`
      // if (type === 'docs') return '📚 文档'
      if (type === 'root' && name === 'components') return 'Components 组件'
      return name
    },
  },
})
