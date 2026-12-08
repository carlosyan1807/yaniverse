'use client'

import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'

import type { ItemContentParts, ItemContentVariantProps } from '@yaniverse/design/recipes'
import { itemContentRecipe } from '@yaniverse/design/recipes'
import type { ClassValue } from '@yaniverse/design/styling'

import { partAttrs } from './primitives.ts'

/**
 * 布局解析的内容输入：`ItemContentProps` 的内容子集（`className` / `styles` / ref 由宿主自己透传）。
 * `children` 即标题，`description` 独立于标题。
 */
export interface ItemContentContentProps {
  before?: ReactNode
  leading?: ReactNode
  trailing?: ReactNode
  description?: ReactNode
  after?: ReactNode
  children?: ReactNode
}

/** 各 part 的内容（`title` 来自 `children`） */
export interface ItemContentLayoutParts {
  before: ReactNode
  leading: ReactNode
  title: ReactNode
  description: ReactNode
  trailing: ReactNode
  after: ReactNode
}

/** 各 part 是否有内容——渲染判据；缺道补偿与 `only` 塌缩都只依赖真实存在的 part */
export interface ItemContentLayoutHas {
  before: boolean
  leading: boolean
  description: boolean
  trailing: boolean
  after: boolean
}

export interface ItemContentLayout {
  parts: ItemContentLayoutParts
  has: ItemContentLayoutHas
}

/** 样式面入参：轴 + `classNames` / `styles` 两条按 part 的通道 */
export interface ItemContentStyleProps extends ItemContentVariantProps {
  classNames?: Partial<Record<ItemContentParts, ClassValue>> | undefined
  styles?: Partial<Record<ItemContentParts, CSSProperties>> | undefined
}

/**
 * 内容归一（纯函数）：把 `children` 映射到 `title`，并算出各边道的存在性。
 *
 * 这是组件形态与钩子形态**共用的唯一一份布局判据**——组件拿它决定渲染哪几个 part，
 * 钩子拿它决定宿主该铺哪几段。两种形态因此不会在「哪些边道该出现」上漂移。
 *
 * 判据用 `!= null`（二态内容槽约定）：`undefined` 与 `null` 同义不渲染；`0` / `''` 照样渲染。
 */
export function resolveItemContentLayout(props: ItemContentContentProps): ItemContentLayout {
  const { before, leading, trailing, description, after, children } = props
  return {
    parts: { before, leading, title: children, description, trailing, after },
    has: {
      before: before != null,
      leading: leading != null,
      description: description != null,
      trailing: trailing != null,
      after: after != null,
    },
  }
}

/** 单个 part 的节点 props（可直接铺到宿主自己的元素上） */
export interface ItemContentPartNodeProps extends HTMLAttributes<HTMLDivElement> {}

/** 每个 part 一份节点 props（键域与 recipe 的 part 联合一一对应） */
export interface ItemContentPartNodes extends Record<ItemContentParts, ItemContentPartNodeProps> {}

/** 钩子产物：内容 + 判据 + 每个 part 的节点 props + 交给 `ItemContent.Provider` 的样式面 */
export interface ItemContentHookResult extends ItemContentLayout {
  partProps: ItemContentPartNodes
  /**
   * 样式面的**唯一一份数据**：原样交给 `ItemContent.Provider`，
   * 子孙里的 part 组件（`ItemContent.Title` 等）就吃到同一套轴与通道。
   */
  providerProps: ItemContentStyleProps
}

/**
 * ItemContent 的无元素形态：只算 props，元素由调用方决定。
 *
 * **角色 = 创建者**（对齐 ark 的 `useXxx` → `<RootProvider value={api}>` 那一套）：它读入参、
 * 产出两份东西——`partProps` 给宿主自己铺元素，`providerProps` 交给 `ItemContent.Provider` 下发。
 *
 * **不读 context**：所以在 `Provider` 之上调用是自然的（宿主组件里先 `useItemContent(...)`、
 * 再渲染 `<ItemContent.Provider {...ic.providerProps}>`）。代价是类名合并要自己做一遍——就是
 * `usePartProps` 内部那段去掉 ctx 的版本（槽函数 + `classNames?.[part]`）。
 *
 * **为什么需要**：组件形态会在宿主里多套一层 `div`。单元素宿主（内容是 `<a>` / `<button>` /
 * `<label>` 本身，不能换成 div）要么忍受多一层，要么用 `asChild`——而 `asChild` 的类名合并走
 * ark 的 clsx 拼接（两套 recipe 并排，谁生效看 Tailwind 生成顺序）。钩子把 part 类名经同一个
 * twMerge 算好交给宿主，零多余 DOM、类冲突正常裁决。
 *
 * `useItemContentContext`（part 内消费 ctx 的名字）暂不导出：我们的 part 组件由 `withContext`
 * 承担消费，等应用层要写自定义 part 再放出来。
 *
 * @param props - 内容子集 + 样式面（轴 / `classNames` / `styles`）
 * @returns `{ parts, has, partProps, providerProps }`
 * @example
 * const ic = useItemContent({ children, description, size: 'sm' })
 * <ItemContent.Provider {...ic.providerProps}>
 *   <a {...ic.partProps.root}>
 *     <span {...ic.partProps.title}>{ic.parts.title}</span>
 *   </a>
 * </ItemContent.Provider>
 */
export function useItemContent(props: ItemContentContentProps & ItemContentStyleProps): ItemContentHookResult {
  const { classNames, styles, ...rest } = props
  const { before, leading, trailing, description, after, children, ...variantProps } = rest
  const layout = resolveItemContentLayout({ before, leading, trailing, description, after, children })

  const recipeParts = itemContentRecipe(variantProps)
  const nodeProps = (part: ItemContentParts): ItemContentPartNodeProps => {
    const className = (recipeParts[part] as (given?: { className?: ClassValue }) => string)({
      className: classNames?.[part],
    })
    const style = styles?.[part]
    return { ...partAttrs[part], className, ...(style ? { style } : {}) }
  }

  return {
    ...layout,
    partProps: {
      root: nodeProps('root'),
      before: nodeProps('before'),
      leading: nodeProps('leading'),
      content: nodeProps('content'),
      title: nodeProps('title'),
      description: nodeProps('description'),
      trailing: nodeProps('trailing'),
      after: nodeProps('after'),
    },
    providerProps: { ...variantProps, classNames, styles },
  }
}
