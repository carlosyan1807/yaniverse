import type { ColorPickerProps } from '@yaniverse/react/components'
import { ColorPicker, parseColor } from '@yaniverse/react/components'

import { IconCheck } from '#/components/icons/index.ts'

const swatches = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#8b5cf6']

export default function Example(props: ColorPickerProps) {
  return (
    <ColorPicker {...props} inline defaultValue={parseColor('#3b82f6')}>
      <ColorPicker.SwatchGroup>
        {swatches.map((color) => (
          <ColorPicker.SwatchTrigger key={color} value={color} aria-label={color}>
            <ColorPicker.Swatch value={color}>
              <ColorPicker.SwatchIndicator>
                <IconCheck />
              </ColorPicker.SwatchIndicator>
            </ColorPicker.Swatch>
          </ColorPicker.SwatchTrigger>
        ))}
      </ColorPicker.SwatchGroup>
    </ColorPicker>
  )
}
