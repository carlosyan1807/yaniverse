import { Input } from '@yaniverse/react/components'

export default function Example() {
  return (
    <Input.Root className="w-64" size="md">
      <Input.Control>
        <Input.Input placeholder="用户名" />
        <Input.ClearTrigger />
        <Input.CopyTrigger />
      </Input.Control>
    </Input.Root>
  )
}
