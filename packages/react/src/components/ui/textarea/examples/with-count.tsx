import type { TextareaProps } from '@yaniverse/react/components'
import { Textarea } from '@yaniverse/react/components'

export default function Example(props: TextareaProps) {
  return <Textarea {...props} className="w-72" label="简介" showCount maxLength={20} defaultValue="hello" />
}
