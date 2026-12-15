import type { ColorPickerProps } from '@yaniverse/react/components'
import { ColorPicker, parseColor } from '@yaniverse/react/components'

export default function Example(props: ColorPickerProps) {
  return (
    <ColorPicker {...props} inline defaultValue={parseColor('#3b82f6')}>
      <ColorPicker.Area>
        <ColorPicker.AreaBackground />
        <ColorPicker.AreaThumb />
      </ColorPicker.Area>
    </ColorPicker>
  )
}
