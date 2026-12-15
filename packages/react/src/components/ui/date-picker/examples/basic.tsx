import type { DatePickerProps } from '@yaniverse/react/components'
import { DatePicker, DatePickerContext, parseDate } from '@yaniverse/react/components'

/**
 * 日历网格必须经 `DatePickerContext` 从 machine api 渲染（`weekDays`/`weeks`，
 * month/year 视图走 `getMonthsGrid`/`getYearsGrid`）——写死单个 TableCell 只会
 * 得到孤零零的格子；`RangeText` 须包在 `ViewTrigger` 内视图切换才可用。
 */
export default function Example(props: DatePickerProps) {
  return (
    <DatePicker defaultOpen defaultValue={[parseDate('2026-09-22')]} {...props}>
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
  )
}
