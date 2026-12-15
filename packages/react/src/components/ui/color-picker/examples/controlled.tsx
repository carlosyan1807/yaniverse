import { useState } from 'react'

import type { ColorPickerProps } from '@yaniverse/react/components'
import { ColorPicker, parseColor } from '@yaniverse/react/components'

export default function Example(props: ColorPickerProps) {
  const [value, setValue] = useState(() => parseColor('#3b82f6'))
  return (
    <>
      <ColorPicker {...props} value={value} onValueChange={(details) => setValue(details.value)}>
        <ColorPicker.Label>主题色</ColorPicker.Label>
        <ColorPicker.Control>
          <ColorPicker.ChannelInput channel="hex" />
          <ColorPicker.Trigger>
            <ColorPicker.ValueSwatch />
          </ColorPicker.Trigger>
        </ColorPicker.Control>
        <ColorPicker.Content>
          <ColorPicker.Area>
            <ColorPicker.AreaBackground />
            <ColorPicker.AreaThumb />
          </ColorPicker.Area>
        </ColorPicker.Content>
      </ColorPicker>
      <output className="text-sm text-ink-dim">当前值：{value.toString('hex')}</output>
    </>
  )
}
