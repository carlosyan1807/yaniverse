import type { FloatingPanelProps } from '@yaniverse/react/components'
import { FloatingPanel } from '@yaniverse/react/components'

import { PanelChrome } from './shared.tsx'

export default function Example(props: FloatingPanelProps) {
  return (
    <FloatingPanel {...props} defaultOpen>
      <FloatingPanel.Trigger>开关面板</FloatingPanel.Trigger>
      <PanelChrome />
    </FloatingPanel>
  )
}
