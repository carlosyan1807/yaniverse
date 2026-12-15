import type { SegmentGroupProps } from '@yaniverse/react/components'
import { SegmentGroup } from '@yaniverse/react/components'

import { IconCheck } from '#/components/icons/index.ts'

/** 图标由 story 自备（内置生成组件），验证 SegmentGroupItem 与 Icon 体系解耦 */
const checkIcon = <IconCheck />

const items = ['日', '周', '月']

export default function Example(props: SegmentGroupProps) {
  return (
    <SegmentGroup {...props} defaultValue="日">
      <SegmentGroup.List>
        {items.map((item) => (
          <SegmentGroup.Item key={item} value={item}>
            {checkIcon}
            <SegmentGroup.ItemText>{item}</SegmentGroup.ItemText>
          </SegmentGroup.Item>
        ))}
      </SegmentGroup.List>
    </SegmentGroup>
  )
}
