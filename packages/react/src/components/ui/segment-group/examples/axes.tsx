import { segmentGroupRecipe } from '@yaniverse/design/recipes'
import type { SegmentGroupProps } from '@yaniverse/react/components'
import { SegmentGroup } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(segmentGroupRecipe.variants.intent)
const sizeOptions = getKeys(segmentGroupRecipe.variants.size)

const items = ['日', '周', '月']

export default function Example(props: SegmentGroupProps) {
  return (
    <>
      {intentOptions.map((intent) =>
        sizeOptions.map((size) => (
          <SegmentGroup key={`${intent}-${size}`} {...props} intent={intent} size={size} defaultValue="日">
            <SegmentGroup.Label>
              {intent}/{size}
            </SegmentGroup.Label>
            <SegmentGroup.List>
              {items.map((item) => (
                <SegmentGroup.Item key={item} value={item}>
                  <SegmentGroup.ItemText>{item}</SegmentGroup.ItemText>
                </SegmentGroup.Item>
              ))}
            </SegmentGroup.List>
          </SegmentGroup>
        )),
      )}
    </>
  )
}
