import type { AngleSliderProps } from '@yaniverse/react/components'
import { AngleSlider } from '@yaniverse/react/components'

import { markers } from './shared.ts'

export default function Example(props: AngleSliderProps) {
  return (
    <AngleSlider {...props} defaultValue={90} step={15}>
      <AngleSlider.Label>旋转角度（15° 步进）</AngleSlider.Label>
      <AngleSlider.Control>
        <AngleSlider.MarkerGroup>
          {markers.map((value) => (
            <AngleSlider.Marker key={value} value={value} />
          ))}
        </AngleSlider.MarkerGroup>
        <AngleSlider.Thumb />
      </AngleSlider.Control>
      <AngleSlider.ValueText />
    </AngleSlider>
  )
}
