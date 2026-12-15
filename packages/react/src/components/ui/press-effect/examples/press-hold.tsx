import type { PressEffectProps } from '@yaniverse/react/components'
import { PressEffect } from '@yaniverse/react/components'

export default function Example(props: PressEffectProps) {
  return (
    <button type="button" className="relative rounded-lg bg-primary px-6 py-3 font-medium text-on-primary">
      <PressEffect {...props} />
      按我
    </button>
  )
}
