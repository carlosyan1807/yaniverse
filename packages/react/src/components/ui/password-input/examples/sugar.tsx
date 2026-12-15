import type { PasswordInputProps } from '@yaniverse/react/components'
import { PasswordInput } from '@yaniverse/react/components'

export default function Example(props: PasswordInputProps) {
  return (
    <div className="flex w-72 flex-col gap-2">
      <PasswordInput {...props} label="密码" placeholder="输入密码" />
      <PasswordInput {...props} label="带前置装饰" leading={<span>🔒</span>} placeholder="带前置装饰" />
    </div>
  )
}
