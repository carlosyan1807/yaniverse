import type { StepsProps } from '@yaniverse/react/components'

import { Wizard } from './shared.tsx'

export default function Example(props: StepsProps) {
  return <Wizard {...props} orientation="vertical" />
}
