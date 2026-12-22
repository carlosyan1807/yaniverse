import type { Decorator } from '@storybook/react-vite'

import { StorySection } from './section.tsx'

export const withLayout: Decorator = (Story, context) => {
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
