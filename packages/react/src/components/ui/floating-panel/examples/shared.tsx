import { FloatingPanel } from '@yaniverse/react/components'

import { IconGripVertical, IconMaximize, IconMinimize, IconX } from '#/components/icons/index.ts'

const axes = ['n', 'e', 'w', 's', 'ne', 'se', 'sw', 'nw'] as const

export function PanelChrome() {
  return (
    <FloatingPanel.Content>
      <FloatingPanel.DragTrigger>
        <FloatingPanel.Header>
          <FloatingPanel.Title>
            <IconGripVertical />
            浮动面板
          </FloatingPanel.Title>
          <FloatingPanel.Control>
            <FloatingPanel.StageTrigger stage="minimized" aria-label="最小化">
              <IconMinimize />
            </FloatingPanel.StageTrigger>
            <FloatingPanel.StageTrigger stage="maximized" aria-label="最大化">
              <IconMaximize />
            </FloatingPanel.StageTrigger>
            <FloatingPanel.CloseTrigger aria-label="关闭">
              <IconX />
            </FloatingPanel.CloseTrigger>
          </FloatingPanel.Control>
        </FloatingPanel.Header>
      </FloatingPanel.DragTrigger>
      <FloatingPanel.Body>
        <p>面板正文：拖拽标题栏移动，八向手柄缩放。</p>
      </FloatingPanel.Body>
      {axes.map((axis) => (
        <FloatingPanel.ResizeTrigger key={axis} axis={axis} aria-label={`${axis} 向缩放`} />
      ))}
    </FloatingPanel.Content>
  )
}
