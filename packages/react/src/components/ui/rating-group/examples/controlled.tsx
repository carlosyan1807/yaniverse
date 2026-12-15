import { useState } from 'react'

import type { RatingGroupProps } from '@yaniverse/react/components'
import { RatingGroup, RatingGroupContext } from '@yaniverse/react/components'

export default function Example(props: RatingGroupProps) {
  const [value, setValue] = useState(3)
  return (
    <>
      <RatingGroup {...props} count={5} value={value} onValueChange={(details) => setValue(details.value)}>
        <RatingGroup.Label>评分</RatingGroup.Label>
        <RatingGroup.Control>
          <RatingGroupContext>
            {(api) =>
              api.items.map((index) => (
                <RatingGroup.Item key={index} index={index}>
                  ★
                </RatingGroup.Item>
              ))
            }
          </RatingGroupContext>
        </RatingGroup.Control>
      </RatingGroup>
      <output className="text-sm text-ink-dim">当前值：{value} 星</output>
    </>
  )
}
