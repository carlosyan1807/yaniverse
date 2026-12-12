import type { DocsContainerProps } from '@storybook/addon-docs/blocks'
import { DocsContainer as DocsContainerBase } from '@storybook/addon-docs/blocks'
import type { PropsWithChildren } from 'react'
import { useEffect, useState } from 'react'
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events'
import { themes } from 'storybook/theming'

const docsThemes = {
  light: { ...themes.light, appContentBg: 'var(--color-surface)' },
  dark: { ...themes.dark, appContentBg: 'var(--color-surface)' },
}

export function DocsContainer({ context, children }: PropsWithChildren<DocsContainerProps>) {
  const [mode, setMode] = useState<'light' | 'dark'>(() => {
    try {
      const theme = context.getStoryContext(context.storyById()).globals?.theme
      return theme === 'dark' ? 'dark' : 'light'
    } catch {
      return context.projectAnnotations.initialGlobals?.theme === 'dark' ? 'dark' : 'light'
    }
  })

  useEffect(() => {
    const handler = (payload: { globals?: { theme?: string } }) => {
      setMode(payload.globals?.theme === 'dark' ? 'dark' : 'light')
    }

    context.channel.on(SET_GLOBALS, handler)
    context.channel.on(GLOBALS_UPDATED, handler)

    return () => {
      context.channel.off(SET_GLOBALS, handler)
      context.channel.off(GLOBALS_UPDATED, handler)
    }
  }, [context.channel])

  return (
    <DocsContainerBase context={context} theme={docsThemes[mode]}>
      {children}
    </DocsContainerBase>
  )
}
