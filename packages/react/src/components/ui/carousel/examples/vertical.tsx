import type { CarouselProps } from '@yaniverse/react/components'
import { Carousel } from '@yaniverse/react/components'

import { slides } from './shared.ts'

export default function Example(props: CarouselProps) {
  return (
    <Carousel {...props} orientation="vertical" className="w-72">
      <Carousel.ItemGroup>
        {slides.map((color, index) => (
          <Carousel.Item key={color} index={index}>
            <div className="h-40 w-full rounded-md" style={{ backgroundColor: color }} />
          </Carousel.Item>
        ))}
      </Carousel.ItemGroup>
      <Carousel.Control>
        <Carousel.PrevTrigger>‹</Carousel.PrevTrigger>
        <Carousel.IndicatorGroup>
          {slides.map((color, index) => (
            <Carousel.Indicator key={color} index={index} />
          ))}
        </Carousel.IndicatorGroup>
        <Carousel.NextTrigger>›</Carousel.NextTrigger>
      </Carousel.Control>
    </Carousel>
  )
}
