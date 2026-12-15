import type { ItemContentProps } from '@yaniverse/react/components'
import { ItemContent } from '@yaniverse/react/components'

export default function Example(props: ItemContentProps) {
  return (
    <div className="w-72 rounded-md border border-edge p-1">
      <ItemContent {...props} />
    </div>
  )
}
