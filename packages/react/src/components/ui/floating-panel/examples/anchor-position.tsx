import type { FloatingPanelProps } from '@yaniverse/react/components'
import { FloatingPanel } from '@yaniverse/react/components'

import { PanelChrome } from './shared.tsx'

export default function Example(props: FloatingPanelProps) {
  return (
    <FloatingPanel
      {...props}
      defaultOpen
      getAnchorPosition={({ triggerRect }) => {
        if (!triggerRect) return { x: 0, y: 0 }
        return { x: triggerRect.x + triggerRect.width / 2, y: triggerRect.y + triggerRect.height / 2 }
      }}>
      <FloatingPanel.Trigger>开关面板</FloatingPanel.Trigger>
      <PanelChrome />
    </FloatingPanel>
  )
}
