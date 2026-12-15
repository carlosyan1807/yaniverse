import type { CarouselProps } from '@yaniverse/react/components'
import { Carousel } from '@yaniverse/react/components'

import { slides } from './shared.ts'

export default function Example(props: CarouselProps) {
  return (
    <Carousel {...props} autoplay loop className="w-72">
      <Carousel.ItemGroup>
        {slides.map((color, index) => (
          <Carousel.Item key={color} index={index}>
            <div className="h-40 w-full rounded-md" style={{ backgroundColor: color }} />
          </Carousel.Item>
        ))}
      </Carousel.ItemGroup>
      <Carousel.Control>
        <Carousel.PrevTrigger>‹</Carousel.PrevTrigger>
        <Carousel.AutoplayTrigger aria-label="自动播放开关">
          <Carousel.AutoplayIndicator fallback="播放">暂停</Carousel.AutoplayIndicator>
        </Carousel.AutoplayTrigger>
        <Carousel.NextTrigger>›</Carousel.NextTrigger>
      </Carousel.Control>
    </Carousel>
  )
}
