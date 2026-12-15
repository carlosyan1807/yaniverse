import { useState } from 'react'

import { splitterRecipe } from '@yaniverse/design/recipes'
import type { SplitterProps } from '@yaniverse/react/components'
import { SegmentGroup, Splitter } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(splitterRecipe.variants.variant)
const intentOptions = getKeys(splitterRecipe.variants.intent)
const orientationOptions = ['horizontal', 'vertical'] as const

export default function Example(props: SplitterProps) {
  const [variant, setVariant] = useState<(typeof variantOptions)[number]>('subtle')
  const [intent, setIntent] = useState<(typeof intentOptions)[number]>('neutral')
  const [orientation, setOrientation] = useState<(typeof orientationOptions)[number]>('horizontal')

  return (
    <>
      <div className="flex flex-col items-start justify-center gap-2">
        <SegmentGroup
          value={variant}
          onValueChange={(e) => setVariant((e.value ?? 'subtle') as (typeof variantOptions)[number])}
          intent="primary">
          <SegmentGroup.Label>variant</SegmentGroup.Label>
          <SegmentGroup.List>
            {variantOptions.map((variant) => (
              <SegmentGroup.Item key={variant} value={variant}>
                <SegmentGroup.ItemText>{variant}</SegmentGroup.ItemText>
              </SegmentGroup.Item>
            ))}
          </SegmentGroup.List>
        </SegmentGroup>
        <SegmentGroup
          value={intent}
          onValueChange={(e) => setIntent((e.value ?? 'neutral') as (typeof intentOptions)[number])}
          intent="primary">
          <SegmentGroup.Label>intent</SegmentGroup.Label>
          <SegmentGroup.List>
            {intentOptions.map((intent) => (
              <SegmentGroup.Item key={intent} value={intent}>
                <SegmentGroup.ItemText>{intent}</SegmentGroup.ItemText>
              </SegmentGroup.Item>
            ))}
          </SegmentGroup.List>
        </SegmentGroup>
        <SegmentGroup
          value={orientation}
          onValueChange={(e) => setOrientation((e.value ?? 'horizontal') as (typeof orientationOptions)[number])}
          intent="primary">
          <SegmentGroup.Label>orientation</SegmentGroup.Label>
          <SegmentGroup.List>
            {orientationOptions.map((orientation) => (
              <SegmentGroup.Item key={orientation} value={orientation}>
                <SegmentGroup.ItemText>{orientation}</SegmentGroup.ItemText>
              </SegmentGroup.Item>
            ))}
          </SegmentGroup.List>
        </SegmentGroup>
      </div>
      <div className="h-64 w-96">
        <Splitter {...props} variant={variant} intent={intent} orientation={orientation}>
          <Splitter.Panel id="a" className="grid place-items-center border border-seam">
            面板 A
          </Splitter.Panel>
          <Splitter.ResizeTrigger id="a:b" aria-label="调整大小" />
          <Splitter.Panel id="b" className="grid place-items-center border border-seam">
            面板 B
          </Splitter.Panel>
        </Splitter>
      </div>
    </>
  )
}
