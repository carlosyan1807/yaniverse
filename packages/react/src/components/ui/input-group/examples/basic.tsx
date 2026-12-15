import type { InputGroupProps } from '@yaniverse/react/components'
import { Input, InputGroup } from '@yaniverse/react/components'

import { IconUser } from '#/components/icons/index.ts'

export default function Example(props: InputGroupProps) {
  return (
    <>
      <InputGroup {...props}>
        <Input placeholder="请输入" />
        <InputGroup.Addon>
          <IconUser />
        </InputGroup.Addon>
      </InputGroup>
      <InputGroup {...props} variant="subtle">
        <Input placeholder="请输入" />
        <InputGroup.Addon align="inline-end">
          <IconUser />
        </InputGroup.Addon>
      </InputGroup>
    </>
  )
}
