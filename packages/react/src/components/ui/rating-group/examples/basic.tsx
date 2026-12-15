import type { RatingGroupProps } from '@yaniverse/react/components'
import { RatingGroup, RatingGroupContext } from '@yaniverse/react/components'

export default function Example(props: RatingGroupProps) {
  return (
    <RatingGroup count={5} defaultValue={3} {...props}>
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
  )
}
