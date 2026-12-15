import { useState } from 'react'

import type { AngleSliderProps } from '@yaniverse/react/components'
import { AngleSlider } from '@yaniverse/react/components'

import { markers } from './shared.ts'

export default function Example(props: AngleSliderProps) {
  const [value, setValue] = useState(45)
  return (
    <>
      <AngleSlider {...props} value={value} onValueChange={(details) => setValue(details.value)}>
        <AngleSlider.Label>旋转角度</AngleSlider.Label>
        <AngleSlider.Control>
          <AngleSlider.MarkerGroup>
            {markers.map((marker) => (
              <AngleSlider.Marker key={marker} value={marker} />
            ))}
          </AngleSlider.MarkerGroup>
          <AngleSlider.Thumb />
        </AngleSlider.Control>
        <AngleSlider.ValueText />
      </AngleSlider>
      <output className="text-sm text-ink-dim">当前值：{value}°</output>
    </>
  )
}
