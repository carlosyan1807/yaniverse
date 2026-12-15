import { Badge } from '@yaniverse/react/components'

import { AnchorEl } from './shared.tsx'

export default function Example() {
  return (
    <div className="flex gap-6">
      {(['top-start', 'top-end', 'bottom-start', 'bottom-end'] as const).map((placement) => (
        <Badge.Anchor key={placement} placement={placement}>
          <AnchorEl />
          <Badge>5</Badge>
        </Badge.Anchor>
      ))}
    </div>
  )
}
