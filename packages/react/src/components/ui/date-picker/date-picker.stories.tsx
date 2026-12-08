import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import type { DatePickerRootProps } from '#/components/index.ts'
import { DatePicker, DatePickerContext, parseDate } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'

const meta = {
  component: DatePicker,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof DatePicker>

export default meta
type Story = StoryObj<typeof meta>

/**
 * 日历网格必须经 `DatePickerContext` 从 machine api 渲染（`weekDays`/`weeks`，
 * month/year 视图走 `getMonthsGrid`/`getYearsGrid`）——写死单个 TableCell 只会
 * 得到孤零零的格子；`RangeText` 须包在 `ViewTrigger` 内视图切换才可用。
 */
export const Default = {
  name: '基础用法',
  render: (args) => (
    <DatePicker defaultOpen defaultValue={[parseDate('2026-09-22')]} {...args}>
      <DatePicker.Label>日期</DatePicker.Label>
      <DatePicker.Control>
        <DatePicker.Input />
        <DatePicker.Trigger>📅</DatePicker.Trigger>
      </DatePicker.Control>
      <DatePicker.Content>
        <DatePicker.View view="day">
          <DatePickerContext>
            {(datePicker) => (
              <>
                <DatePicker.ViewControl>
                  <DatePicker.PrevTrigger>‹</DatePicker.PrevTrigger>
                  <DatePicker.ViewTrigger>
                    <DatePicker.RangeText />
                  </DatePicker.ViewTrigger>
                  <DatePicker.NextTrigger>›</DatePicker.NextTrigger>
                </DatePicker.ViewControl>
                <DatePicker.Table>
                  <DatePicker.TableHead>
                    <DatePicker.TableRow>
                      {datePicker.weekDays.map((weekDay) => (
                        <DatePicker.TableHeader key={weekDay.short}>{weekDay.short}</DatePicker.TableHeader>
                      ))}
                    </DatePicker.TableRow>
                  </DatePicker.TableHead>
                  <DatePicker.TableBody>
                    {datePicker.weeks.map((week) => (
                      <DatePicker.TableRow key={String(week[0])}>
                        {week.map((day) => (
                          <DatePicker.TableCell key={String(day)} value={day}>
                            <DatePicker.TableCellTrigger>{day.day}</DatePicker.TableCellTrigger>
                          </DatePicker.TableCell>
                        ))}
                      </DatePicker.TableRow>
                    ))}
                  </DatePicker.TableBody>
                </DatePicker.Table>
              </>
            )}
          </DatePickerContext>
        </DatePicker.View>
        <DatePicker.View view="month">
          <DatePickerContext>
            {(datePicker) => (
              <>
                <DatePicker.ViewControl>
                  <DatePicker.PrevTrigger>‹</DatePicker.PrevTrigger>
                  <DatePicker.ViewTrigger>
                    <DatePicker.RangeText />
                  </DatePicker.ViewTrigger>
                  <DatePicker.NextTrigger>›</DatePicker.NextTrigger>
                </DatePicker.ViewControl>
                <DatePicker.Table>
                  <DatePicker.TableBody>
                    {datePicker.getMonthsGrid({ columns: 4, format: 'short' }).map((months) => (
                      <DatePicker.TableRow key={String(months[0]?.value)}>
                        {months.map((month) => (
                          <DatePicker.TableCell key={String(month.value)} value={month.value}>
                            <DatePicker.TableCellTrigger>{month.label}</DatePicker.TableCellTrigger>
                          </DatePicker.TableCell>
                        ))}
                      </DatePicker.TableRow>
                    ))}
                  </DatePicker.TableBody>
                </DatePicker.Table>
              </>
            )}
          </DatePickerContext>
        </DatePicker.View>
        <DatePicker.View view="year">
          <DatePickerContext>
            {(datePicker) => (
              <>
                <DatePicker.ViewControl>
                  <DatePicker.PrevTrigger>‹</DatePicker.PrevTrigger>
                  <DatePicker.ViewTrigger>
                    <DatePicker.RangeText />
                  </DatePicker.ViewTrigger>
                  <DatePicker.NextTrigger>›</DatePicker.NextTrigger>
                </DatePicker.ViewControl>
                <DatePicker.Table>
                  <DatePicker.TableBody>
                    {datePicker.getYearsGrid({ columns: 4 }).map((years) => (
                      <DatePicker.TableRow key={String(years[0]?.value)}>
                        {years.map((year) => (
                          <DatePicker.TableCell key={String(year.value)} value={year.value}>
                            <DatePicker.TableCellTrigger>{year.label}</DatePicker.TableCellTrigger>
                          </DatePicker.TableCell>
                        ))}
                      </DatePicker.TableRow>
                    ))}
                  </DatePicker.TableBody>
                </DatePicker.Table>
              </>
            )}
          </DatePickerContext>
        </DatePicker.View>
      </DatePicker.Content>
    </DatePicker>
  ),
} satisfies Story

// 日历网格须经 Context 从 machine api 渲染（weekDays/weeks），单摆 TableCell 只是孤格子——
// 三视图完整体见 Default，此处日视图 helper 供 Modes/Controlled 复用。
function DayCalendar(props: DatePickerRootProps) {
  return (
    <DatePicker {...props}>
      <DatePicker.Control>
        <DatePicker.Input />
        <DatePicker.Trigger>📅</DatePicker.Trigger>
      </DatePicker.Control>
      <DatePicker.Content>
        <DatePicker.View view="day">
          <DatePickerContext>
            {(datePicker) => (
              <>
                <DatePicker.ViewControl>
                  <DatePicker.PrevTrigger>‹</DatePicker.PrevTrigger>
                  <DatePicker.ViewTrigger>
                    <DatePicker.RangeText />
                  </DatePicker.ViewTrigger>
                  <DatePicker.NextTrigger>›</DatePicker.NextTrigger>
                </DatePicker.ViewControl>
                <DatePicker.Table>
                  <DatePicker.TableHead>
                    <DatePicker.TableRow>
                      {datePicker.weekDays.map((weekDay) => (
                        <DatePicker.TableHeader key={weekDay.short}>{weekDay.short}</DatePicker.TableHeader>
                      ))}
                    </DatePicker.TableRow>
                  </DatePicker.TableHead>
                  <DatePicker.TableBody>
                    {datePicker.weeks.map((week) => (
                      <DatePicker.TableRow key={String(week[0])}>
                        {week.map((day) => (
                          <DatePicker.TableCell key={String(day)} value={day}>
                            <DatePicker.TableCellTrigger>{day.day}</DatePicker.TableCellTrigger>
                          </DatePicker.TableCell>
                        ))}
                      </DatePicker.TableRow>
                    ))}
                  </DatePicker.TableBody>
                </DatePicker.Table>
              </>
            )}
          </DatePickerContext>
        </DatePicker.View>
      </DatePicker.Content>
    </DatePicker>
  )
}

export const Modes = {
  name: '选择模式',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="单选 / 多选 / 区间（内容就地渲染，三格横排对照）">
      <StoryRow>
        <StorySection title="单选">
          <DayCalendar {...args} defaultOpen defaultValue={[parseDate('2026-09-22')]} />
        </StorySection>
        <StorySection title="多选">
          <DayCalendar
            {...args}
            defaultOpen
            selectionMode="multiple"
            defaultValue={[parseDate('2026-09-20'), parseDate('2026-09-22')]}
          />
        </StorySection>
        <StorySection title="区间">
          <DayCalendar
            {...args}
            defaultOpen
            selectionMode="range"
            defaultValue={[parseDate('2026-09-20'), parseDate('2026-09-25')]}
          />
        </StorySection>
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [value, setValue] = useState([parseDate('2026-09-22')])
    return (
      <StorySection description="value + onValueChange 外部持有日期数组">
        <DayCalendar {...args} defaultOpen value={value} onValueChange={(details) => setValue(details.value)} />
        <output className="text-sm text-ink-dim">当前值：{value.map(String).join('、') || '无'}</output>
      </StorySection>
    )
  },
} satisfies Story
