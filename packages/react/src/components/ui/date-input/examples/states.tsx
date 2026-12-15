import type { DateInputProps } from '@yaniverse/react/components'
import { DateInput, DateInputSegmentContext, parseDate } from '@yaniverse/react/components'

export default function Example(props: DateInputProps) {
  return (
    <>
      <DateInput {...props} defaultValue={[parseDate('2026-09-22')]} disabled>
        <DateInput.Label>日期（禁用）</DateInput.Label>
        <DateInput.Control>
          <DateInput.SegmentGroup>
            <DateInputSegmentContext>{(segment) => <DateInput.Segment segment={segment} />}</DateInputSegmentContext>
          </DateInput.SegmentGroup>
        </DateInput.Control>
      </DateInput>
      <DateInput {...props} defaultValue={[parseDate('2026-09-22')]} readOnly>
        <DateInput.Label>日期（只读）</DateInput.Label>
        <DateInput.Control>
          <DateInput.SegmentGroup>
            <DateInputSegmentContext>{(segment) => <DateInput.Segment segment={segment} />}</DateInputSegmentContext>
          </DateInput.SegmentGroup>
        </DateInput.Control>
      </DateInput>
    </>
  )
}
