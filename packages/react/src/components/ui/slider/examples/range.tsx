import type { SliderProps } from '@yaniverse/react/components'
import { Slider } from '@yaniverse/react/components'

export default function Example(props: SliderProps) {
  return (
    <Slider {...props} defaultValue={[30, 60]} minStepsBetweenThumbs={5} className="w-64">
      <Slider.Label>价格区间</Slider.Label>
      <Slider.Control>
        <Slider.Track>
          <Slider.Range />
          <Slider.Thumb index={0} aria-label="最低价" />
          <Slider.Thumb index={1} aria-label="最高价" />
        </Slider.Track>
      </Slider.Control>
      <Slider.ValueText />
    </Slider>
  )
}
