import type { SliderProps } from '@yaniverse/react/components'
import { Slider } from '@yaniverse/react/components'

export default function Example(props: SliderProps) {
  return (
    <Slider {...props} defaultValue={[50]} className="w-64">
      <Slider.Label>音量</Slider.Label>
      <Slider.Control>
        <Slider.Track>
          <Slider.Range />
          <Slider.Thumb index={0} />
        </Slider.Track>
      </Slider.Control>
      <Slider.MarkerGroup>
        {[0, 25, 50, 75, 100].map((value) => (
          <Slider.Marker key={value} value={value}>
            {value}
          </Slider.Marker>
        ))}
      </Slider.MarkerGroup>
    </Slider>
  )
}
