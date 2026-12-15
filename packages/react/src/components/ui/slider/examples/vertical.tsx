import type { SliderProps } from '@yaniverse/react/components'
import { Slider } from '@yaniverse/react/components'

export default function Example(props: SliderProps) {
  return (
    <Slider {...props} orientation="vertical" defaultValue={[40]} className="h-64">
      <Slider.Label>音量</Slider.Label>
      <Slider.Control>
        <Slider.Track>
          <Slider.Range />
          <Slider.Thumb index={0} />
        </Slider.Track>
      </Slider.Control>
      <Slider.ValueText />
    </Slider>
  )
}
