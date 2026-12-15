import { Textarea } from '@yaniverse/react/components'

export default function Example() {
  return (
    <>
      <Textarea label="禁用" disabled defaultValue="不可编辑的内容" />
      <Textarea label="错误态" aria-invalid defaultValue="非法输入" />
    </>
  )
}
