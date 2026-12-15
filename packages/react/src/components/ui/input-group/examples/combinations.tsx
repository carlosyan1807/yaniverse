import type { InputGroupProps } from '@yaniverse/react/components'
import { Button, IconButton, InputGroup, NumberInput, PasswordInput, Textarea } from '@yaniverse/react/components'

import {
  IconBell,
  IconCopy,
  IconFileTypeJs,
  IconLock,
  IconPlus,
  IconRefresh,
  IconStar,
} from '#/components/icons/index.ts'

export default function Example(props: InputGroupProps) {
  return (
    <>
      <InputGroup {...props}>
        <PasswordInput defaultValue="iampassword" />
        <InputGroup.Addon>
          密码
          <IconLock />
        </InputGroup.Addon>
      </InputGroup>
      <InputGroup {...props}>
        <NumberInput defaultValue="5">
          <NumberInput.Control>
            <NumberInput.Input />
            <NumberInput.IncrementTrigger />
            <NumberInput.DecrementTrigger />
          </NumberInput.Control>
        </NumberInput>
        <InputGroup.Addon>
          <IconStar />
        </InputGroup.Addon>
        <InputGroup.Addon align="inline-end">
          <IconBell />
        </InputGroup.Addon>
      </InputGroup>
      <TextareaDemo variant="subtle" />
      <TextareaDemo variant="subtle" aria-invalid />
      <TextareaDemo variant="outline" />
    </>
  )
}

function TextareaDemo({ 'aria-invalid': ariaInvalid, ...props }: InputGroupProps) {
  return (
    <InputGroup {...props}>
      <Textarea placeholder="请输入" className="min-h-48" aria-invalid={ariaInvalid} />
      <InputGroup.Addon align="block-start" className="border-b border-b-seam">
        <span className="inline-flex items-center gap-1 text-sm text-ink-dim">
          <IconFileTypeJs /> <span className="font-mono">filename.js</span>
        </span>
        <IconButton className="ml-auto" size="sm" variant="ghost" aria-label="复制">
          <IconCopy />
        </IconButton>
      </InputGroup.Addon>
      <InputGroup.Addon align="block-end">
        <IconButton variant="subtle" size="sm" intent="neutral" aria-label="添加">
          <IconPlus />
        </IconButton>
        <div className="ms-auto flex items-center gap-1.5">
          <IconButton variant="subtle" size="sm" intent="neutral" aria-label="刷新">
            <IconRefresh />
          </IconButton>
          <Button size="sm" variant="solid" intent="primary">
            按钮
          </Button>
        </div>
      </InputGroup.Addon>
    </InputGroup>
  )
}
