import { useState } from 'react'

import type { DateInputProps } from '@yaniverse/react/components'
import { DateInput, DateInputSegmentContext, parseDate } from '@yaniverse/react/components'

export default function Example(props: DateInputProps) {
  const [value, setValue] = useState([parseDate('2026-09-22')])
  return (
    <>
      <DateInput {...props} value={value} onValueChange={(details) => setValue(details.value)}>
        <DateInput.Label>日期</DateInput.Label>
        <DateInput.Control>
          <DateInput.SegmentGroup>
            <DateInputSegmentContext>{(segment) => <DateInput.Segment segment={segment} />}</DateInputSegmentContext>
          </DateInput.SegmentGroup>
        </DateInput.Control>
      </DateInput>
      <output className="text-sm text-ink-dim">当前值：{value.map(String).join('、') || '无'}</output>
    </>
  )
}
