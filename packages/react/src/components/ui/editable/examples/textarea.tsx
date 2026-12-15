import type { EditableProps } from '@yaniverse/react/components'
import { Editable } from '@yaniverse/react/components'

export default function Example(props: EditableProps) {
  return (
    <Editable {...props} defaultValue="多行简介：第一行" autoResize>
      <Editable.Label>简介</Editable.Label>
      <Editable.Area>
        <Editable.Input asChild>
          <textarea rows={3} />
        </Editable.Input>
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
