import type { DialogProps } from '@yaniverse/react/components'
import { Dialog } from '@yaniverse/react/components'

export default function Example(props: DialogProps) {
  return (
    <Dialog {...props} modal={false} defaultOpen>
      <Dialog.Trigger className="rounded-md border border-edge px-3 py-1.5">打开对话框</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>对话框标题</Dialog.Title>
        <Dialog.Description>这是对话框内容区域。</Dialog.Description>
        <Dialog.CloseTrigger>×</Dialog.CloseTrigger>
      </Dialog.Content>
    </Dialog>
  )
}
