import type { MarqueeProps } from '@yaniverse/react/components'
import { Marquee } from '@yaniverse/react/components'

import { items } from './shared.tsx'

export default function Example(props: MarqueeProps) {
  return (
    <Marquee {...props} className="w-96">
      <Marquee.Viewport>
        <Marquee.Content>
          {items.map((item) => (
            <Marquee.Item key={item}>{item}</Marquee.Item>
          ))}
        </Marquee.Content>
      </Marquee.Viewport>
    </Marquee>
  )
}
