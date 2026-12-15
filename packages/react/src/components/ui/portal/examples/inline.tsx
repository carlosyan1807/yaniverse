import { Portal } from '@yaniverse/react/components'

export default function Example() {
  return (
    <div>
      <span>锚点（canvas 内）</span>
      <Portal portal={false}>
        <span>就地内容（canvas 内）</span>
      </Portal>
    </div>
  )
}
