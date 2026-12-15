import { Kbd } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

export default function Example() {
  return (
    <StoryRow className="gap-3">
      <Kbd>A</Kbd>
      <Kbd keyValue="mod" />
      <Kbd keyValue="ctrl">Ctrl</Kbd>
    </StoryRow>
  )
}
