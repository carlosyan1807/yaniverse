import { Switch } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

export default function Example() {
  return (
    <StoryRow className="gap-6">
      {['斑马纹', '网格线', '撑满高度'].map((label) => (
        <Switch.Root key={label} defaultChecked>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          <Switch.Label className="sr-only">{label}</Switch.Label>
        </Switch.Root>
      ))}
    </StoryRow>
  )
}
