import type { ItemContentProps } from '@yaniverse/react/components'
import { IconCopy, ItemContent, Kbd } from '@yaniverse/react/components'

export default function Example(props: ItemContentProps) {
  return (
    <div className="w-72 rounded-md border border-edge p-1">
      <ItemContent
        {...props}
        before={<IconCopy />}
        leading={<IconCopy />}
        trailing={<Kbd.Group keyValues={['mod', 'c']} />}
        after={<IconCopy />}
      />
    </div>
  )
}
