import { useState } from 'react'

import type { EditableProps } from '@yaniverse/react/components'
import { Editable } from '@yaniverse/react/components'

export default function Example(props: EditableProps) {
  const [value, setValue] = useState('点击编辑')
  return (
    <>
      <Editable {...props} value={value} onValueChange={(details) => setValue(details.value)}>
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
      <output className="text-sm text-ink-dim">当前值：{value || '空'}</output>
    </>
  )
}
