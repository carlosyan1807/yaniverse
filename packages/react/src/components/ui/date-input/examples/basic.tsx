import type { DateInputProps } from '@yaniverse/react/components'
import { DateInput, DateInputSegmentContext, parseDate } from '@yaniverse/react/components'

export default function Example(props: DateInputProps) {
  return (
    <DateInput defaultValue={[parseDate('2026-09-22')]} {...props}>
      <DateInput.Label>日期</DateInput.Label>
      <DateInput.Control>
        <DateInput.SegmentGroup>
          <DateInputSegmentContext>{(segment) => <DateInput.Segment segment={segment} />}</DateInputSegmentContext>
        </DateInput.SegmentGroup>
      </DateInput.Control>
    </DateInput>
  )
}
