import type { DatePickerProps } from '@yaniverse/react/components'
import { parseDate } from '@yaniverse/react/components'

import { StoryRow, StorySection } from '#/stories/components/index.ts'

import { DayCalendar } from './shared.tsx'

export default function Example(props: DatePickerProps) {
  return (
    <StoryRow>
      <StorySection title="单选">
        <DayCalendar {...props} defaultOpen defaultValue={[parseDate('2026-09-22')]} />
      </StorySection>
      <StorySection title="多选">
        <DayCalendar
          {...props}
          defaultOpen
          selectionMode="multiple"
          defaultValue={[parseDate('2026-09-20'), parseDate('2026-09-22')]}
        />
      </StorySection>
      <StorySection title="区间">
        <DayCalendar
          {...props}
          defaultOpen
          selectionMode="range"
          defaultValue={[parseDate('2026-09-20'), parseDate('2026-09-25')]}
        />
      </StorySection>
    </StoryRow>
  )
}
