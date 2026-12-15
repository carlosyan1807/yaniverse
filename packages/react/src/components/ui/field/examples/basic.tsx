import type { FieldProps } from '@yaniverse/react/components'
import { Field } from '@yaniverse/react/components'

export default function Example(props: FieldProps) {
  return (
    <Field
      {...props}
      className="w-64"
      label={
        <>
          邮箱
          <Field.RequiredIndicator>*</Field.RequiredIndicator>
        </>
      }
      hint="我们不会公开你的邮箱"
      error="邮箱格式不正确">
      <Field.Input placeholder="you@example.com" />
    </Field>
  )
}
