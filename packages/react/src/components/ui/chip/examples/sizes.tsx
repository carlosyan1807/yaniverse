import type { ChipProps } from '@yaniverse/react/components'
import { Chip } from '@yaniverse/react/components'

export default function Example(props: ChipProps) {
  return (
    <div className="flex items-center gap-3">
      <Chip {...props} size="sm">
        <Chip.Label>small</Chip.Label>
      </Chip>
      <Chip {...props} size="md">
        <Chip.Label>medium</Chip.Label>
      </Chip>
      <Chip {...props} size="lg">
        <Chip.Label>large</Chip.Label>
      </Chip>
    </div>
  )
}
