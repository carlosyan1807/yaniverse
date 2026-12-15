import type { MarqueeProps } from '@yaniverse/react/components'

import { Demo } from './shared.tsx'

export default function Example(props: MarqueeProps) {
  return (
    <>
      {([25, 50, 100] as const).map((speed) => (
        <Demo key={speed} {...props} speed={speed} className="w-96" />
      ))}
    </>
  )
}
