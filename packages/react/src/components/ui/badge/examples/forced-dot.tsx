import { Badge } from '@yaniverse/react/components'

import { AnchorEl, intentOptions } from './shared.tsx'

export default function Example() {
  return (
    <div className="flex gap-6">
      {intentOptions.map((intent) => (
        <Badge.Anchor key={intent} intent={intent}>
          <AnchorEl />
          <Badge dot>5</Badge>
        </Badge.Anchor>
      ))}
    </div>
  )
}
