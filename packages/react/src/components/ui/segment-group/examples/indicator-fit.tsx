import { segmentGroupRecipe } from '@yaniverse/design/recipes'
import type { SegmentGroupProps } from '@yaniverse/react/components'
import { SegmentGroup } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const indicatorFitOptions = getKeys(segmentGroupRecipe.variants.indicatorFit)

const items = ['日', '周', '月']

export default function Example(props: SegmentGroupProps) {
  return (
    <>
      {indicatorFitOptions.map((indicatorFit) => (
        <SegmentGroup key={indicatorFit} {...props} indicatorFit={indicatorFit} defaultValue="日">
          <SegmentGroup.Label>{indicatorFit}</SegmentGroup.Label>
          <SegmentGroup.List>
            {items.map((item) => (
              <SegmentGroup.Item key={item} value={item}>
                <SegmentGroup.ItemText>{item}</SegmentGroup.ItemText>
              </SegmentGroup.Item>
            ))}
          </SegmentGroup.List>
        </SegmentGroup>
      ))}
    </>
  )
}
