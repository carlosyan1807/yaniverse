import { sliderRecipe } from '@yaniverse/design/recipes'
import type { SliderProps } from '@yaniverse/react/components'
import { Slider } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(sliderRecipe.variants.intent)

export default function Example(props: SliderProps) {
  return (
    <>
      {intentOptions.map((intent) => (
        <Slider key={intent} {...props} intent={intent} defaultValue={[40]} className="w-64">
          <Slider.Control>
            <Slider.Track>
              <Slider.Range />
              <Slider.Thumb index={0} />
            </Slider.Track>
          </Slider.Control>
        </Slider>
      ))}
    </>
  )
}
