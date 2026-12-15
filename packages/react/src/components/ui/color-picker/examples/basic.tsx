import type { ColorPickerProps } from '@yaniverse/react/components'
import { ColorPicker, parseColor } from '@yaniverse/react/components'

export default function Example(props: ColorPickerProps) {
  return (
    <ColorPicker defaultValue={parseColor('#3b82f6')} {...props}>
      <ColorPicker.Control>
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
  )
}
