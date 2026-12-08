import { labelBase } from './base.ts'
import { focusRing } from './focus.ts'

/**
 * 表单域共享预设。
 *
 * 只放无上下文外观（颜色/边框/尺寸 token），按能力拆而非按 slots/variants 整坨
 * （select 只要盒外观不要 input 槽，textarea 只要盒+字不要 control 整槽）：
 * - `box`：单盒外观核（outline/subtle；select/listbox/combobox/input/textarea 同吃）
 * - `decor`：盒内静态位共用段（leading/trailing/trigger 的 shrink/色/不可选；各家再加自家布局）
 * - `text`：裸输入字（input/textarea 共用；textarea 自加 resize-y/pe-10/pb-6/min-h）
 * - `trigger`：触发器形（clear/copy/visibility 同形；各家按槽名展开）
 * - `inGroup`：组内去框（`input-group:` 变体；组内禁用/无效由 Group 统一，host 不重复）
 * - `baseSlots`/`baseVariants`：输入框基座 fragments（input/password；
 *   listbox optionRowSlots 同构；tv `extend` 在多 slot 下污染变体推导，故展开复用）
 */
export const box = {
  outline: 'border border-edge bg-canvas text-ink',
  subtle: 'bg-ui text-ink',
} as const

export const boxState = [
  'outline-2 outline-transparent -outline-offset-1',
  'has-[input:disabled]:dimmed',
  'has-[input:focus-visible]:outline-edge-hover',
  'has-[input[aria-invalid=true]]:outline-danger',
  'has-[input[aria-invalid=true]]:outline-1',
  'has-[input[aria-invalid=true]:focus-visible]:outline-2',
] as const

/** 盒内静态位共用段 */
export const decor = 'shrink-0 text-ink-dim select-none flex items-center gap-0.5 px-2'

/**
 * 裸输入字（light 下 seam 偏淡暂升阶 edge-hover，随时可调）。
 */
export const text =
  'w-full min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-edge-hover read-only:cursor-default'

export const faceState = [
  'outline-2 outline-transparent -outline-offset-1',
  'disabled:dimmed',
  'focus-visible:outline-solid',
  'focus-visible:outline-edge-hover',
] as const

/** 触发器形（clear/copy/visibility 同形） */
export const trigger = [
  'flex shrink-0 items-center justify-center',
  'rounded-full transition-all min-w-6 min-h-6 size-[1.625em]',
  'text-ink-dim not-disabled:hover:text-ink',
  'not-disabled:hover:bg-ui-a',
  'disabled:dimmed data-disabled:dimmed',
  'last:me-1.5',
  focusRing.pseudo.tight,
] as const

/**
 * 组内去框：host 在 `InputGroup` 内时毙掉自身外观（边框/描边/圆角/底），由 Group 持框。
 * `disabled:opacity-100` 提权：组内禁用 dim 由 Group 统一（`has-[:disabled]:opacity-42`），host 不重复；
 * `has-[input[aria-invalid=true]]:outline-0`：组内无效描边由 Group 统一染红，host 不重复。
 */
export const inGroup =
  'input-group:border-0 input-group:outline-0 input-group:rounded-none input-group:bg-transparent input-group:has-[:is(input,textarea):disabled]:opacity-100 input-group:has-[:is(input,textarea)[aria-invalid=true]]:outline-0'

/** 基座槽名骨架（input/password） */
type BaseSlotName = 'root' | 'label' | 'leading' | 'control' | 'input' | 'clearTrigger' | 'copyTrigger' | 'trailing'
/** 槽值形态：tv ClassValue 的子集（字面串 + 可嵌套数组） */
type BaseSlotValue = string | BaseSlotValue[] | ReadonlyArray<BaseSlotValue>

export const baseSlots = {
  root: 'flex w-full flex-col',
  label: labelBase,
  leading: decor,
  trailing: decor,
  control: ['flex items-center transition-colors', boxState, inGroup],
  input: [text, 'not-first:ps-0 not-last:pe-0'],
  clearTrigger: trigger,
  copyTrigger: trigger,
} as const satisfies Record<BaseSlotName, BaseSlotValue>

export const baseVariants = {
  /** 外框外观，控制背景与边框的组合。 */
  variant: {
    outline: { control: box.outline },
    subtle: { control: box.subtle },
  },
  /** 尺寸，控制控件高度、字号与内边距。 */
  size: {
    sm: { root: 'text-sm', control: 'h-8', input: 'text-sm px-1.5' },
    md: { root: 'text-sm', control: 'h-9', input: 'text-sm px-2' },
    lg: { root: 'text-base', control: 'h-10', input: 'text-base px-2.5' },
  },
  /** 外框圆角。 */
  rounded: {
    none: { control: 'rounded-none' },
    xs: { control: 'rounded-xs' },
    sm: { control: 'rounded-sm' },
    md: { control: 'rounded-md' },
    lg: { control: 'rounded-lg' },
    xl: { control: 'rounded-xl' },
    full: { control: 'rounded-full' },
  },
} as const
