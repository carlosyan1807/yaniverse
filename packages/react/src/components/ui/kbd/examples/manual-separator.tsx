import { Kbd } from '@yaniverse/react/components'

export default function Example() {
  return (
    <Kbd.Group>
      <Kbd keyValue="shift" />
      <Kbd.Separator>/</Kbd.Separator>
      <Kbd keyValue="tab" />
    </Kbd.Group>
  )
}
