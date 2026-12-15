import type { SegmentGroupProps } from '@yaniverse/react/components'
import { SegmentGroup } from '@yaniverse/react/components'

const items = ['日', '周', '月']

export default function Example(props: SegmentGroupProps) {
  return (
    <SegmentGroup {...props} defaultValue="日">
      <SegmentGroup.List indicator={false}>
        <SegmentGroup.Indicator asChild>
          <span className="bg-linear-to-r from-primary to-info" />
        </SegmentGroup.Indicator>
        {items.map((item) => (
          <SegmentGroup.Item key={item} value={item}>
            <SegmentGroup.ItemText>{item}</SegmentGroup.ItemText>
          </SegmentGroup.Item>
        ))}
      </SegmentGroup.List>
    </SegmentGroup>
  )
}
