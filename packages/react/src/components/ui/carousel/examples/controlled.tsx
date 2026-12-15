import { useState } from 'react'

import type { CarouselProps } from '@yaniverse/react/components'
import { Carousel } from '@yaniverse/react/components'

import { slides } from './shared.ts'

export default function Example(props: CarouselProps) {
  const [page, setPage] = useState(0)
  return (
    <>
      <Carousel {...props} page={page} onPageChange={(details) => setPage(details.page)} className="w-72">
        <Carousel.ItemGroup>
          {slides.map((color, index) => (
            <Carousel.Item key={color} index={index}>
              <div className="h-40 w-full rounded-md" style={{ backgroundColor: color }} />
            </Carousel.Item>
          ))}
        </Carousel.ItemGroup>
        <Carousel.Control>
          <Carousel.PrevTrigger>‹</Carousel.PrevTrigger>
          <Carousel.ProgressText />
          <Carousel.NextTrigger>›</Carousel.NextTrigger>
        </Carousel.Control>
      </Carousel>
      <output className="text-sm text-ink-dim">当前第 {page + 1} 页</output>
    </>
  )
}
