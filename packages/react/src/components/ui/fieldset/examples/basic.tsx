import type { FieldsetProps } from '@yaniverse/react/components'
import { Fieldset } from '@yaniverse/react/components'

export default function Example(props: FieldsetProps) {
  return (
    <Fieldset {...props} legend="账户信息" hint="请填写以下账户相关信息。" className="w-80">
      <div className="h-10 rounded border border-edge" />
    </Fieldset>
  )
}
