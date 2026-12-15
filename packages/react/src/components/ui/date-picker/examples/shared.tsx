import type { DatePickerRootProps } from '@yaniverse/react/components'
import { DatePicker, DatePickerContext } from '@yaniverse/react/components'

// 日历网格须经 Context 从 machine api 渲染（weekDays/weeks），单摆 TableCell 只是孤格子——
// 三视图完整体见 Default，此处日视图 helper 供 Modes/Controlled 复用。
export function DayCalendar(props: DatePickerRootProps) {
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
