import type { TextareaProps } from '@yaniverse/react/components'
import { Textarea } from '@yaniverse/react/components'

export default function Example(props: TextareaProps) {
  return <Textarea {...props} className="w-72" label="备注" copyable defaultValue={'第一行\n第二行'} />
}
