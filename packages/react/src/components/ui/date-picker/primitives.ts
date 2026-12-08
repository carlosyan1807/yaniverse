'use client'

import { DatePicker } from '@ark-ui/react/date-picker'
import type { ComponentProps } from 'react'

import { datePickerRecipe } from '@yaniverse/design/recipes'

import { createPartAttrs, createStyleContext, withTranslations } from '#/components/shared/index.ts'

import { datePickerTranslations } from './translations.ts'

export {
  DatePickerContext,
  type DatePickerContextProps,
  type DatePickerDateRangePreset,
  type DatePickerDateView,
  type DatePickerFocusChangeDetails,
  type DatePickerOpenChangeDetails,
  type DatePickerSelectionMode,
  type DatePickerValueChangeDetails,
  type DatePickerViewChangeDetails,
  type DatePickerVisibleRangeChangeDetails,
  type DateValue,
  parseDate,
  type UseDatePickerContext,
  type UseDatePickerProps,
  type UseDatePickerReturn,
  useDatePicker,
  useDatePickerContext,
} from '@ark-ui/react/date-picker'

const { withRootProvider, withProvider, withContext, useStyleContext, usePartProps } =
  createStyleContext(datePickerRecipe)

export { usePartProps, useStyleContext }

/** @element none */
export const RootProvider = withRootProvider(DatePicker.RootProvider, { styledPart: 'root' })
/** @element div */
export const Root = withTranslations(withProvider(DatePicker.Root, 'root'), 'datePicker', datePickerTranslations)
/** @element button */
export const ClearTrigger = withContext(DatePicker.ClearTrigger, 'clearTrigger')
export const Content = withContext(DatePicker.Content, 'content')
/** @element div */
export const Control = withContext(DatePicker.Control, 'control')
/** @element input */
export const Input = withContext(DatePicker.Input, 'input')
/** @element label */
export const Label = withContext(DatePicker.Label, 'label')
/** @element select */
export const MonthSelect = withContext(DatePicker.MonthSelect, 'monthSelect')
/** @element button */
export const NextTrigger = withContext(DatePicker.NextTrigger, 'nextTrigger')
export const Positioner = withContext(DatePicker.Positioner, 'positioner')
/** @element button */
export const PresetTrigger = withContext(DatePicker.PresetTrigger, 'presetTrigger')
/** @element button */
export const PrevTrigger = withContext(DatePicker.PrevTrigger, 'prevTrigger')
/** @element div */
export const RangeText = withContext(DatePicker.RangeText, 'rangeText')
/** @element table */
export const Table = withContext(DatePicker.Table, 'table')
/** @element tbody */
export const TableBody = withContext(DatePicker.TableBody, 'tableBody')
/** @element td */
export const TableCell = withContext(DatePicker.TableCell, 'tableCell')
/** @element div */
export const TableCellTrigger = withContext(DatePicker.TableCellTrigger, 'tableCellTrigger')
/** @element thead */
export const TableHead = withContext(DatePicker.TableHead, 'tableHead')
/** @element th */
export const TableHeader = withContext(DatePicker.TableHeader, 'tableHeader')
/** @element tr */
export const TableRow = withContext(DatePicker.TableRow, 'tableRow')
/** @element button */
export const Trigger = withContext(DatePicker.Trigger, 'trigger')
/** @element span */
export const ValueText = withContext(DatePicker.ValueText, 'valueText')
/** @element div */
export const View = withContext(DatePicker.View, 'view')
/** @element div */
export const ViewControl = withContext(DatePicker.ViewControl, 'viewControl')
/** @element button */
export const ViewTrigger = withContext(DatePicker.ViewTrigger, 'viewTrigger')
/** @element td */
export const WeekNumberCell = withContext(DatePicker.WeekNumberCell, 'weekNumberCell')
/** @element th */
export const WeekNumberHeaderCell = withContext(DatePicker.WeekNumberHeaderCell, 'weekNumberHeaderCell')
/** @element select */
export const YearSelect = withContext(DatePicker.YearSelect, 'yearSelect')

export interface RootProviderProps extends ComponentProps<typeof RootProvider> {}
export interface RootProps extends ComponentProps<typeof Root> {}
export interface ClearTriggerProps extends ComponentProps<typeof ClearTrigger> {}
export interface ContentProps extends ComponentProps<typeof Content> {}
export interface ControlProps extends ComponentProps<typeof Control> {}
export interface InputProps extends ComponentProps<typeof Input> {}
export interface LabelProps extends ComponentProps<typeof Label> {}
export interface MonthSelectProps extends ComponentProps<typeof MonthSelect> {}
export interface NextTriggerProps extends ComponentProps<typeof NextTrigger> {}
export interface PositionerProps extends ComponentProps<typeof Positioner> {}
export interface PresetTriggerProps extends ComponentProps<typeof PresetTrigger> {}
export interface PrevTriggerProps extends ComponentProps<typeof PrevTrigger> {}
export interface RangeTextProps extends ComponentProps<typeof RangeText> {}
export interface TableProps extends ComponentProps<typeof Table> {}
export interface TableBodyProps extends ComponentProps<typeof TableBody> {}
export interface TableCellProps extends ComponentProps<typeof TableCell> {}
export interface TableCellTriggerProps extends ComponentProps<typeof TableCellTrigger> {}
export interface TableHeadProps extends ComponentProps<typeof TableHead> {}
export interface TableHeaderProps extends ComponentProps<typeof TableHeader> {}
export interface TableRowProps extends ComponentProps<typeof TableRow> {}
export interface TriggerProps extends ComponentProps<typeof Trigger> {}
export interface ValueTextProps extends ComponentProps<typeof ValueText> {}
export interface ViewProps extends ComponentProps<typeof View> {}
export interface ViewControlProps extends ComponentProps<typeof ViewControl> {}
export interface ViewTriggerProps extends ComponentProps<typeof ViewTrigger> {}
export interface WeekNumberCellProps extends ComponentProps<typeof WeekNumberCell> {}
export interface WeekNumberHeaderCellProps extends ComponentProps<typeof WeekNumberHeaderCell> {}
export interface YearSelectProps extends ComponentProps<typeof YearSelect> {}

export const partAttrs = createPartAttrs(datePickerRecipe, 'date-picker')

export type Translations = NonNullable<ComponentProps<typeof DatePicker.Root>['translations']>
