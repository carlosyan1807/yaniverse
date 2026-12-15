import type { ItemContentProps } from '@yaniverse/react/components'
import { ItemContent } from '@yaniverse/react/components'

export default function Example(props: ItemContentProps) {
  return (
    <>
      {/* inherit 行包一层 text-sm：验证跟随宿主字号（与 sm 行同貌） */}
      <div className="rounded-md border border-edge p-1 text-sm">
        <ItemContent {...props} size="inherit" />
      </div>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div key={size} className="rounded-md border border-edge p-1">
          <ItemContent {...props} size={size} />
        </div>
      ))}
    </>
  )
}
