import { useState } from 'react'

import type { DatePickerProps } from '@yaniverse/react/components'
import { parseDate } from '@yaniverse/react/components'

import { DayCalendar } from './shared.tsx'

export default function Example(props: DatePickerProps) {
  const [value, setValue] = useState([parseDate('2026-09-22')])
  return (
    <>
      <DayCalendar {...props} defaultOpen value={value} onValueChange={(details) => setValue(details.value)} />
      <output className="text-sm text-ink-dim">当前值：{value.map(String).join('、') || '无'}</output>
    </>
  )
}
