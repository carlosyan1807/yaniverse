import type { MarqueeProps } from '@yaniverse/react/components'

import { Demo } from './shared.tsx'

export default function Example(props: MarqueeProps) {
  return <Demo {...props} autoFill spacing="2rem" className="w-[28rem]" />
}
