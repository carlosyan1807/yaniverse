import { Kbd } from '@yaniverse/react/components'

export default function Example() {
  return (
    <>
      <Kbd.Group keyValues={['mod', 'enter']} useGlyphs />
      <Kbd.Group keyValues={['mod', 'enter']} useGlyphs={false} />
    </>
  )
}
