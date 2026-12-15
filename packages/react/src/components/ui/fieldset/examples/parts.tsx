import type { FieldsetRootProps } from '@yaniverse/react/components'
import { Fieldset } from '@yaniverse/react/components'

export default function Example(props: FieldsetRootProps) {
  return (
    <Fieldset.Root {...props}>
      <Fieldset.Legend>账户信息</Fieldset.Legend>
      <Fieldset.HelperText>请填写以下账户相关信息。</Fieldset.HelperText>
      <div className="h-10 rounded border border-edge" />
    </Fieldset.Root>
  )
}
