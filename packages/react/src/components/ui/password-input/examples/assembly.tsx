import { PasswordInput } from '@yaniverse/react/components'

export default function Example() {
  return (
    <PasswordInput.Root>
      <PasswordInput.Label>密码</PasswordInput.Label>
      <PasswordInput.Control>
        <PasswordInput.Input placeholder="至少 6 位" defaultValue="我是密码" />
        <PasswordInput.VisibilityTrigger aria-label="切换显隐">
          <PasswordInput.Indicator fallback="😞">👀</PasswordInput.Indicator>
        </PasswordInput.VisibilityTrigger>
      </PasswordInput.Control>
    </PasswordInput.Root>
  )
}
