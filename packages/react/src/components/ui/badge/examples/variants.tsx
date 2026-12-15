import { Badge } from '@yaniverse/react/components'

import { AnchorEl, intentOptions, variantOptions } from './shared.tsx'

export default function Example() {
  return (
    <div className="flex flex-col gap-6">
      {variantOptions.map((variant) => (
        <div key={variant} className="flex gap-6">
          {intentOptions.map((intent) => (
            <Badge.Anchor key={intent} variant={variant} intent={intent}>
              <AnchorEl />
              <Badge>{intent}</Badge>
            </Badge.Anchor>
          ))}
        </div>
      ))}
    </div>
  )
}
