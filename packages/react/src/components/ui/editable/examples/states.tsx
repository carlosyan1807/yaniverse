import type { EditableProps } from '@yaniverse/react/components'
import { Editable } from '@yaniverse/react/components'

export default function Example(props: EditableProps) {
  return (
    <>
      <Editable {...props} defaultValue="点击编辑" disabled>
        <Editable.Label>昵称（禁用）</Editable.Label>
        <Editable.Area>
          <Editable.Input />
          <Editable.Preview />
        </Editable.Area>
      </Editable>
      <Editable {...props} defaultValue="点击编辑" invalid>
        <Editable.Label>昵称（无效）</Editable.Label>
        <Editable.Area>
          <Editable.Input />
          <Editable.Preview />
        </Editable.Area>
      </Editable>
    </>
  )
}
