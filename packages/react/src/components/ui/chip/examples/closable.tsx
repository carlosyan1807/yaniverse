import type { ChipProps } from '@yaniverse/react/components'
import { Chip } from '@yaniverse/react/components'

export default function Example(props: ChipProps) {
  return (
    <Chip {...props}>
      <Chip.Label>Tag</Chip.Label>
      <Chip.CloseTrigger />
    </Chip>
  )
}
