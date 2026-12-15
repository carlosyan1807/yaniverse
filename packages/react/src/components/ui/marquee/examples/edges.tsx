import type { MarqueeProps } from '@yaniverse/react/components'

import { Demo } from './shared.tsx'

export default function Example(props: MarqueeProps) {
  return <Demo {...props} edges className="w-96" />
}
