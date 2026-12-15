import { Badge } from '@yaniverse/react/components'

import { intentOptions } from './shared.tsx'

export default function Example() {
  return (
    <div className="flex gap-6">
      {intentOptions.map((intent) => (
        <Badge key={intent} intent={intent} />
      ))}
    </div>
  )
}
