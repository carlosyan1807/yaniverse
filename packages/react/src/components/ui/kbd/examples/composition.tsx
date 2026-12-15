import { Kbd } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

export default function Example() {
  return (
    <>
      <StoryRow className="gap-3">
        <Kbd keyValue="mod" />
        <Kbd.Root>Ctrl</Kbd.Root>
      </StoryRow>
      <p>
        按 <Kbd keyValue="mod" /> 继续
      </p>
      <Kbd.Group keyValues={['mod', 'k']} />
    </>
  )
}
