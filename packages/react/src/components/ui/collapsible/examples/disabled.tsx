import type { CollapsibleProps } from '@yaniverse/react/components'
import { Collapsible } from '@yaniverse/react/components'

export default function Example(props: CollapsibleProps) {
  return (
    <Collapsible {...props} disabled className="w-72">
      <Collapsible.Trigger className="font-medium">展开/收起</Collapsible.Trigger>
      <Collapsible.Content className="px-1 pt-2 text-sm text-ink-dim">这里是折叠的正文内容。</Collapsible.Content>
    </Collapsible>
  )
}
