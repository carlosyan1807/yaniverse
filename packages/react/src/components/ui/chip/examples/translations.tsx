import type { ChipProps } from '@yaniverse/react/components'
import { Chip } from '@yaniverse/react/components'

export default function Example(props: ChipProps) {
  return (
    <Chip {...props} translations={{ closeTrigger: 'Remove tag' }}>
      <Chip.Label>Tag</Chip.Label>
      <Chip.CloseTrigger />
    </Chip>
  )
}
