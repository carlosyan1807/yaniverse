import type { FieldProps } from '@yaniverse/react/components'
import { Field } from '@yaniverse/react/components'

export default function Example(props: FieldProps) {
  return (
    <>
      <Field {...props} orientation="horizontal" label="邮箱" hint="我们不会公开你的邮箱" error="邮箱格式不正确">
        <Field.Input placeholder="you@example.com" />
      </Field>
      <Field {...props} orientation="horizontal">
        <Field.Input placeholder="无标签也钉第二列" aria-label="无标签输入" />
      </Field>
    </>
  )
}
