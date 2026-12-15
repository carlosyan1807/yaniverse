import type { EditableProps } from '@yaniverse/react/components'
import { Editable } from '@yaniverse/react/components'

export default function Example(props: EditableProps) {
  return (
    <Editable defaultValue="点击编辑" {...props}>
      <Editable.Label>昵称</Editable.Label>
      <Editable.Area>
        <Editable.Input />
        <Editable.Preview />
      </Editable.Area>
      <Editable.Control>
        <Editable.EditTrigger>编辑</Editable.EditTrigger>
        <Editable.SubmitTrigger>保存</Editable.SubmitTrigger>
        <Editable.CancelTrigger>取消</Editable.CancelTrigger>
      </Editable.Control>
    </Editable>
  )
}
