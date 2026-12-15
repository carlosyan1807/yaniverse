import { Portal } from '@yaniverse/react/components'

export default function Example() {
  return (
    <div>
      <span>锚点（canvas 内）</span>
      <Portal>
        <span>传送门内容（body 上）</span>
      </Portal>
    </div>
  )
}
