import { Input } from '@yaniverse/react/components'

export default function Example() {
  return (
    <Input
      className="w-72"
      defaultValue="示例内容"
      clearable
      copyable
      translations={{ clearTrigger: '清空内容', copyTrigger: '复制到剪贴板' }}
    />
  )
}
