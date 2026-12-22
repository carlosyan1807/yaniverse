import type { State } from 'storybook/manager-api'
import { addons } from 'storybook/manager-api'

import { pascalCase } from '@yaniverse/toolkit/string'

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
      if (type === 'component') return `${pascalCase(name)}`
      if (type === 'root' && name === 'components') return 'Components'
      return name
    },
  },
})
