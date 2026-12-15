import { Kbd } from '@yaniverse/react/components'

export default function Example() {
  return (
    <>
      <Kbd.Group keyValues={['mod', 'k']} />
      <Kbd.Group keyValues={['ctrl', 'shift', 'p']} size="sm" />
      <Kbd.Group separator=" 或 ">
        <Kbd>shift</Kbd>
        <Kbd>o</Kbd>
      </Kbd.Group>
    </>
  )
}
