import { Kbd } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

export default function Example() {
  return (
    <>
      <StoryRow title="组合键里混排 samp：用户自己的语义元素原样透传">
        <Kbd.Group>
          <Kbd>Ctrl</Kbd>
          <Kbd.Separator />
          <Kbd>
            <samp>Alt</samp>
          </Kbd>
          <Kbd.Separator />
          <Kbd>Del</Kbd>
        </Kbd.Group>
      </StoryRow>
      <StoryRow title="abbr 同理：展开由用户自己给 title">
        <Kbd>
          <abbr title="Control">Ctrl</abbr>
        </Kbd>
      </StoryRow>
    </>
  )
}
