import type { Entry } from '@yaniverse/toolkit/object'
import { entries, fromEntries } from '@yaniverse/toolkit/object'

import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { ButtonVariantProps } from './button.ts'
import { buttonRecipe } from './button.ts'
import type { RecipeParts } from './types.ts'

export type PaginationVariantProps = VariantProps<typeof paginationRecipe>
export type PaginationParts = RecipeParts<typeof paginationRecipe>

/**
 * button 值域镜像（类置空）：视觉归 guest 的 button recipe，本 recipe
 * 只做值域声明；menu `size` 空轴先例。程序化而非手写——button
 * 加字符串轴即跟进（类型经 mapped、运行经 `Object.keys`），零同步成本；
 * 特化到 button（唯一的消费源），不用泛型——泛型是为不存在的第二个调用方准备的。
 * `entries`/`fromEntries` 定型往返（负测钉死），与手写镜像同等精度；
 * 内层刻意保留原生 `Object.keys`——此处 values 是三轴值对象的**联合类型**，
 * toolkit 定型 `keys()` 取 `keyof` 交集会塌成 `never`（三轴值键互不重叠）。
 *
 * 除外名单（单点控制）：`intent`（pagination 恒 neutral，见 react context pin；
 * 选中态走 data-selected primary，不进轴）、`fullWidth`（页码触发器语义正交）。
 * `uppercase` 保留——trigger 可按需大写（缺省关，同见 context pin）。
 * 布尔轴不断言：内层 `Extract<…, string | boolean>` 保留 `true/false` 键
 * （`Extract<…, string>` 会把布尔塌成 never 键空对象，与 withContext 推导的
 * boolean 打架 TS2320）；`filter` 与类型同名单，两边一致。
 *
 * 覆盖架子：值覆盖走调用点 ownVariants → guest Button 套真类
 * （叶子空占位）；缺省覆盖走下式 defaults + react context；轴覆盖改上式名单。
 */
const OMITTED_AXES = ['intent', 'fullWidth'] as const satisfies typeof buttonRecipe.variantKeys

/** 镜像保留轴（除外后剩余）：filter 谓词与下式映射同源，单点控制。 */
type MirroredAxis = Exclude<keyof ButtonVariantProps, (typeof OMITTED_AXES)[number]>

type MirroredButtonVariants = {
  // 外层 `-?` 不可省：同态映射会原样抄写源属性的可选修饰符，不去则
  // `M['size']` 实为 `Inner | undefined`，`keyof` 遇 `undefined` 归 `never`，
  // 层层传导成 tv 全 `undefined`；
  // 内层迭代的是裸联合（非 `keyof` 同态），无修饰符可抄，无需处理。
  [K in Exclude<keyof ButtonVariantProps, (typeof OMITTED_AXES)[number]>]-?: {
    [V in Extract<ButtonVariantProps[K], string | boolean> as `${V}`]: Record<string, never>
  }
}

/** "无类"占位：镜像叶子值（空对象字面量推不出 `Record<string, never>`，断言不可省）。 */
const EMPTY_VARIANT_VALUE = {} as Record<string, never>

// `.map` 抹掉逐轴对应（fromEntries 只见并集）：末端断言恢复（运行时 pairs 本来逐轴；
// 去之即报 `Record<string,…>` 不可赋逐字面槽）。
// 先 `filter` 除外轴（与上式类型同名单）：除外轴不进 withContext 推导，
// 触发器接口（`Partial<Mirror>`）同源缺席——同名异构无从发生（TS2320 根治）。
/** filter 谓词专名：更新 `entries` 的逐键配对后，谓词必须逐键写实（并集谓词已不成立）。 */
type MirroredEntry = Extract<Entry<typeof buttonRecipe.variants>, [MirroredAxis, unknown]>

/** 单轴值域镜像：内层键序与「键→空类占位」一步到位。 */
const mirrorLeaf = (values: object): Record<string, Record<string, never>> =>
  fromEntries(Object.keys(values).map((value) => [value, EMPTY_VARIANT_VALUE] as const))

const mirroredButtonVariants: MirroredButtonVariants = fromEntries(
  entries(buttonRecipe.variants)
    .filter((entry): entry is MirroredEntry => !(OMITTED_AXES as readonly string[]).includes(entry[0]))
    .map(([axis, values]) => [axis, mirrorLeaf(values)] as const),
) as MirroredButtonVariants

export const paginationRecipe = tv({
  // `intent` 不进轴（恒 neutral，见 react context pin，此处不设缺省——tv 不认无轴缺省）；
  // `uppercase` 缺省关（同见 context pin，trigger 可按实例开）。
  defaultVariants: { variant: 'outline', size: 'sm', rounded: 'md' },
  slots: {
    root: 'flex items-center gap-1',
    // 页码与导航键外观归裸按钮壳（button recipe，经 root context 下发，缺省
    // neutral/outline/sm）；本 recipe 只留 pagination 域状态——选中态底色。
    // 单元素单视觉 owner：trigger 槽零外观类（hover/focus/disabled 全归 button）。
    // 选中态 data-selected 由机器注入合并元素，button outline 底色承接；
    // 过渡收窄（瞬移根治）：button 基 `transition-all` 会让选中底色/边框跨 300ms
    // 互串，叠加窗口滚动的 DOM 跳位即"紫块瞬移"；此处摘掉背景与边框，只留
    // 文本/阴影/变换/透明度——选中切换瞬间落定，hover/focus/按压反馈不受影响。
    item: [
      'transition-[color,box-shadow,transform,opacity]',
      'data-selected:border-primary data-selected:bg-primary data-selected:text-on-primary',
    ],
    ellipsis: 'flex h-8 min-w-8 items-center justify-center text-ink-dim',
    prevTrigger: '',
    nextTrigger: '',
    firstTrigger: '',
    lastTrigger: '',
  },
  /** 按钮视觉轴（外观、尺寸、圆角等），值域镜像自 button recipe。 */
  variants: mirroredButtonVariants,
})
