import { Checkbox } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

export default function Example() {
  return (
    <StoryRow className="gap-6">
      {['全选当前页', '选择该行', '通知'].map((label) => (
        <Checkbox.Root key={label} defaultChecked>
          <Checkbox.Control>
            <Checkbox.Indicator />
          </Checkbox.Control>
          <Checkbox.Label className="sr-only">{label}</Checkbox.Label>
        </Checkbox.Root>
      ))}
    </StoryRow>
  )
}
