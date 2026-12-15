import { Badge } from '@yaniverse/react/components'

import { AnchorEl } from './shared.tsx'

export default function Example() {
  return (
    <Badge.Anchor>
      <AnchorEl />
      <Badge visible={false}>5</Badge>
    </Badge.Anchor>
  )
}
