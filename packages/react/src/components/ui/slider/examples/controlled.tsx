import { useState } from 'react'

import type { SliderProps } from '@yaniverse/react/components'
import { Slider } from '@yaniverse/react/components'

export default function Example(props: SliderProps) {
  const [value, setValue] = useState([40])
  return (
    <>
      <Slider {...props} value={value} onValueChange={(details) => setValue(details.value)} className="w-64">
        <Slider.Label>音量</Slider.Label>
        <Slider.Control>
          <Slider.Track>
            <Slider.Range />
            <Slider.Thumb index={0} />
          </Slider.Track>
        </Slider.Control>
        <Slider.ValueText />
      </Slider>
      <output className="text-sm text-ink-dim">当前值：{value.join('、')}</output>
    </>
  )
}
