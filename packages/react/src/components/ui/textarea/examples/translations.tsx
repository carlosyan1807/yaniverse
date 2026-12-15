import { Textarea } from '@yaniverse/react/components'

export default function Example() {
  return (
    <Textarea
      className="w-72"
      defaultValue="多行内容"
      maxLength={200}
      showCount
      translations={{
        count: ({ length, maxLength }) => `${length} 字（上限 ${maxLength}）`,
      }}
    />
  )
}
