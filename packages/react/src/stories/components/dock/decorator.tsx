import type { Decorator } from '@storybook/react-vite'
import type { ReactNode } from 'react'

import { StoryDock } from './dock.tsx'

export function withDock(widget?: ReactNode): Decorator {
  return (Story, { parameters }) => (
    <>
      <Story />
      {parameters?.storyDock !== false && widget ? <StoryDock>{widget}</StoryDock> : null}
    </>
  )
}
