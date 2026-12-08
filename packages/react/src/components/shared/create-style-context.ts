'use client'

/**
 * 此代码修改自 (@ark-ui)[https://github.com/chakra-ui/ark/blob/5bf801cafcb10dfe5b427c8314eaff4441403bcd/website/src/lib/create-style-context.tsx]
 *
 * 配合 `@yaniverse/design` recipe + `@ark-ui/react`（或其他底层）的多 part 样式上下文工厂。
 * 与 `./styled.ts` 同一机制的两个形态：本文件**多 part**（见下），`styled` **单节点**。
 *
 * 模式要点：
 * - `withProvider(component, part)`：根节点。从 props 提取 variant，调用 recipe 生成 part classNames，
 *   把 part[当前 part] 注入到 component，同时向上提供 StyleContext（含 recipe、variant、parts、classNames、styles）。
 * - `withContext(component, part)`：子部。从 StyleContext 取 recipe 与 part map，
 *   允许子部接收局部 variantProps 覆盖（如 `<Card.Header variant="ghost">`），合并 classNames/styles 后注入。
 * - `withRootProvider(component)`：不接 part 的根包装。用于 ark B 模式下 `useXxx()` 钩子自建根节点的场景，
 *   仅提供 StyleContext，不注入 part className 到根（钩子调用方自己处理样式）。
 * - `usePartProps(part, props)`：手动消费 part 的样式解析器。输入完整或部分 props（含 recipe 轴），
 *   内部 splitProps 一次，合并 Root 变体/classNames/styles + 局部覆盖，返回 `{ partClassName, partStyle, ...rest }`。
 *   `rest` 只对传入的 props 负责（部分传入时不要指望它支撑完整渲染）。
 * - 四个产物统一经 `resolveAsChild`：asChild 成立时把 part 类名 twMerge 预合并进子元素（ark 侧
 *   clsx 纯拼接会丢数组类），非单元素时降级为默认元素渲染并给 dev 警告，绝不渲染空白。
 *
 * `packages/react` 不依赖 `tailwind-variants`；类型全部从 recipe 签名与 `variantKeys` 推导。
 */

import type { ComponentProps, CSSProperties, ElementType, FunctionComponent, ReactNode } from 'react'
import { createElement, useMemo } from 'react'

import type { RecipeFn, RecipePartMap, RecipeParts, RecipeVariantProps } from '@yaniverse/design/recipes'
import type { ClassValue } from '@yaniverse/design/styling'

import { createContext } from '#/utils/create-context.ts'
import { splitProps } from '#/utils/split-props.ts'

import { delegateAsChild, resolveAsChild } from './as-child.ts'
import type { PartClassName, RelaxClassName, WithPartChannels } from './styled-common.ts'
import { getComponentName } from './styled-common.ts'

/** StyleContext 内部值 */
type StyleContextValue<TRecipe extends RecipeFn> = {
  /** recipe 函数本身，用于子部推断 variantKeys */
  readonly recipe: TRecipe
  /** 根节点解构出的 variant props（消费者在 Root 传入的） */
  readonly variantProps: RecipeVariantProps<TRecipe>
  /** recipe 调用后的 part map：part → (...args) => string */
  readonly parts: RecipePartMap<TRecipe>
  /** 消费者在 Root 传入的 part 级 class 覆盖（仅根节点支持） */
  readonly classNames?: Partial<Record<RecipeParts<TRecipe>, ClassValue>>
  /** 消费者在 Root 传入的 part 级 inline style 覆盖（仅根节点支持） */
  readonly styles?: Partial<Record<RecipeParts<TRecipe>, CSSProperties>>
}

/** createStyleContext 选项 */
export interface CreateStyleContextOptions {
  /** Context 名，错误信息展示用；不传时回退为 'StyleContext' */
  name?: string
  strict?: boolean
}

/**
 * part 级 style 合并：Root 的 styles[part] 打底，局部 style 覆盖
 * （与 classNames 的 tailwind-merge 后者胜语义一致）。
 * 两者皆空时返回 undefined，调用方不注入 style 键——避免空对象覆盖底层组件（ark）内部计算的 inline style。
 */
function mergePartStyle(base: CSSProperties | undefined, local: CSSProperties | undefined): CSSProperties | undefined {
  if (!base) return local
  if (!local) return base
  return { ...base, ...local }
}

/**
 * 创建一组用于将样式上下文与组件的不同 part 关联起来的包装器。
 *
 * @param recipe - 用于生成样式规则的 recipe 函数（来自 `@yaniverse/design/recipes`）
 * @param options - 选项：name 用于 Context displayName / 错误信息
 * @returns `{ withRootProvider, withProvider, withContext, useStyleContext, usePartProps }`
 * @example
 * ```ts
 * const { withProvider, withContext, useStyleContext } = createStyleContext(progressRecipe, { name: 'Progress' });
 * const Root = withProvider(ArkProgress.Root, 'root');
 * const Track = withContext(ArkProgress.Track, 'track');
 * ```
 */
export function createStyleContext<TRecipe extends RecipeFn>(recipe: TRecipe, options?: CreateStyleContextOptions) {
  type Part = RecipeParts<TRecipe>
  type VProps = RecipeVariantProps<TRecipe>
  type ClassNames = Partial<Record<Part, ClassValue>>
  type Styles = Partial<Record<Part, CSSProperties>>
  /** 单 style 附加段（与 PartClassName 对称；style 本在 ComponentProps 中，仅为 split 后 cast 收窄） */
  type PartStyle = { style?: CSSProperties | undefined }

  const contextName = options?.name ?? 'StyleContext'

  const [StyleContext, useStyleContext] = createContext<StyleContextValue<TRecipe>>({
    name: contextName,
    strict: options?.strict ?? true,
  })

  function createStyleContextValue(
    variantProps: Record<string, unknown>,
    classNames: ClassNames | undefined,
    styles: Styles | undefined,
  ): StyleContextValue<TRecipe> {
    const parts = recipe(variantProps) as RecipePartMap<TRecipe>
    return {
      recipe,
      variantProps: variantProps as VProps,
      parts,
      ...(classNames ? { classNames } : {}),
      ...(styles ? { styles } : {}),
    }
  }

  /**
   * 仅提供 StyleContext，不注入 part className 到根。用于 B 模式（useXxx 钩子自建根）。
   *
   * `styledRoot`：Ark 的 RootProvider 分两类——**有 DOM**（d.ts `extends HTMLProps<…>`，
   * 如 ScrollArea.RootProvider 渲染 ark.div）与**无 DOM**（纯 service context，如 Menu /
   * Dialog / Popover 等浮层类）。有 DOM 时根节点即 recipe `root` 槽的载体，须注入根类
   * （与 `withProvider` 的 Root 路径对齐），否则 B 模式自建根会丢掉全部外观变量；
   * 无 DOM 时传 className 无意义。由生成器按 Ark d.ts 类型检测传入。
   */
  function withRootProvider<TComponent extends ElementType>(
    Component: TComponent,
    options?: { styledPart?: Part },
  ): FunctionComponent<RelaxClassName<ComponentProps<TComponent>> & VProps & WithPartChannels<Part>> {
    type CompProps = RelaxClassName<ComponentProps<TComponent>> & VProps & WithPartChannels<Part>
    const StyledComponent: FunctionComponent<CompProps> = (props) => {
      const [variantProps, partChannelProps, restProps] = splitProps(
        props,
        [...recipe.variantKeys] as Array<keyof CompProps>,
        ['classNames', 'styles', 'className', 'style'] as Array<keyof CompProps>,
      )
      const { className, classNames, style, styles } = partChannelProps as PartClassName &
        PartStyle &
        WithPartChannels<Part>
      const styleContextValue = useMemo(
        () => createStyleContextValue(variantProps, classNames, styles),
        [classNames, styles, variantProps],
      )
      const styledPart = options?.styledPart
      const delegated = restProps as { asChild?: boolean | undefined; children?: ReactNode }
      const resolved = resolveAsChild({
        asChild: delegated.asChild,
        children: delegated.children,
        className: '',
        name: `${contextName}.rootProvider`,
      })
      if (!styledPart) {
        return createElement(
          StyleContext,
          { value: styleContextValue },
          createElement(Component, {
            ...delegateAsChild(Component, restProps, resolved.asChild),
            children: resolved.children,
          }),
        )
      }
      const rootClassName = (styleContextValue.parts[styledPart] as (p?: unknown) => string)({
        ...variantProps,
        className: [classNames?.[styledPart], className],
      })
      const rootStyle = mergePartStyle(styles?.[styledPart], style)
      const styledResolved = resolveAsChild({
        asChild: delegated.asChild,
        children: delegated.children,
        className: rootClassName,
        name: `${contextName}.rootProvider`,
      })
      return createElement(
        StyleContext,
        { value: styleContextValue },
        createElement(Component, {
          ...delegateAsChild(Component, restProps, styledResolved.asChild),
          ...(styledResolved.className === undefined ? {} : { className: styledResolved.className }),
          children: styledResolved.children,
          ...(rootStyle ? { style: rootStyle } : {}),
        }),
      )
    }
    StyledComponent.displayName = getComponentName(Component)
    return StyledComponent as unknown as FunctionComponent<CompProps>
  }

  /**
   * 根节点：注入 part[当前 part] className/style，并向上提供 StyleContext。
   * 支持消费者传入 `classNames`/`styles` 覆盖子部 part 样式（注意这两个通道是给子部用的，
   * 当前根 part 的额外 class/style 走 `className`/`style`）。
   *
   * `omitKeys`：recipe 轴与宿主原生 props 同名冲突时（如 HTML input 的 `size`），
   * 传冲突键集把宿主声明摘除，recipe 轴接管该键（登记表见 scripts/primitives-registry.ts 的 collisions 字段）。
   */
  function withProvider<TComponent extends ElementType, TOmit extends PropertyKey = never>(
    Component: TComponent,
    part: Part,
    // biome-ignore lint/correctness/noUnusedFunctionParameters: 值仅驱动 TOmit 推导，摘键由类型完成
    omitKeys?: readonly TOmit[],
  ): FunctionComponent<Omit<RelaxClassName<ComponentProps<TComponent>>, TOmit> & VProps & WithPartChannels<Part>> {
    type CompProps = Omit<RelaxClassName<ComponentProps<TComponent>>, TOmit> & VProps & WithPartChannels<Part>
    const StyledComponent: FunctionComponent<CompProps> = (props) => {
      const [variantProps, partChannelProps, restProps] = splitProps(
        props,
        [...recipe.variantKeys] as Array<keyof CompProps>,
        ['classNames', 'styles', 'className', 'style'] as Array<keyof CompProps>,
      )
      const { className, classNames, style, styles } = partChannelProps as PartClassName &
        PartStyle &
        WithPartChannels<Part>
      const styleContextValue = useMemo(
        () => createStyleContextValue(variantProps, classNames, styles),
        [classNames, styles, variantProps],
      )
      const partClassName = (styleContextValue.parts[part] as (p?: unknown) => string)({
        ...variantProps,
        className: [classNames?.[part], className],
      })
      const partStyle = mergePartStyle(styles?.[part], style)
      const delegated = restProps as { asChild?: boolean | undefined; children?: ReactNode }
      const resolved = resolveAsChild({
        asChild: delegated.asChild,
        children: delegated.children,
        className: partClassName,
        name: `${contextName}.${part}`,
      })
      return createElement(
        StyleContext,
        { value: styleContextValue },
        createElement(Component, {
          ...delegateAsChild(Component, restProps, resolved.asChild),
          ...(resolved.className === undefined ? {} : { className: resolved.className }),
          children: resolved.children,
          ...(partStyle ? { style: partStyle } : {}),
        }),
      )
    }
    StyledComponent.displayName = getComponentName(Component)
    return StyledComponent as unknown as FunctionComponent<CompProps>
  }

  /**
   * 手动 part 样式解析（withContext 之外的消费入口：自定义转发壳 / 手动组合件）。
   *
   * 输入完整或部分组件 props（含 recipe 轴），内部做**唯一一次** splitProps：
   * - variant 键 → 局部 variant 覆盖（与 Root 变体合并后交给 part 函数）；
   * - `className` / `style` → 局部样式覆盖（classNames 走 twMerge，后者胜）；
   * - 其余 → `rest` 原样返回（只对传入的 props 负责）。
   *
   * 返回 `partClassName` / `partStyle`（避免与 props 的 className/style 撞名），
   * 调用约定：`<Comp {...rest} className={partClassName} style={partStyle} />`。
   *
   * @param part - recipe part 名
   * @param props - 组件 props（可完整/部分；若组件已有 recipe 轴，直接整包传入）
   * @returns `{ partClassName, partStyle?, ...rest }`
   */
  function usePartProps<P extends object>(
    part: Part,
    props: P & Partial<VProps>,
  ): Omit<P, keyof VProps | 'className' | 'style'> & {
    partClassName: string
    partStyle?: CSSProperties
  } {
    const ctx = useStyleContext()
    // splitProps 的键组要求 keyof T；recipe.variantKeys 是运行时常量，收窄为受控 cast
    const [localVariantProps, styleProps, rest] = splitProps(
      props,
      [...recipe.variantKeys] as Array<keyof P & string>,
      ['className', 'style'] as Array<keyof P & string>,
    ) as unknown as [
      Partial<VProps>,
      { className?: ClassValue | undefined; style?: CSSProperties | undefined },
      Omit<P, keyof VProps | 'className' | 'style'>,
    ]

    const parts = ctx?.parts ?? (recipe(localVariantProps as VProps) as RecipePartMap<TRecipe>)
    const partClassName = (parts[part] as (p?: unknown) => string)({
      ...(ctx?.variantProps ?? {}),
      ...(localVariantProps as Record<string, unknown>),
      className: [ctx?.classNames?.[part], styleProps.className],
    })
    const partStyle = mergePartStyle(ctx?.styles?.[part], styleProps.style)

    return {
      ...rest,
      partClassName,
      ...(partStyle ? { partStyle } : {}),
    }
  }

  /**
   * 子部：从 StyleContext 取 recipe + part map。允许子部接收局部 variantProps 覆盖
   * （类型层允许所有 variantKeys；design 层决定局部 variant 是否真作用于该 part）。
   * Root 级 `styles[part]` 打底、局部 `style` 覆盖后注入。
   *
   * `strict: false` 时子部可脱离 Root 独立使用（badge 首例）：无 Provider 时
   * useStyleContext 返回 undefined，用自身 variantProps 现场解析 recipe 取本槽样式。
   */
  function withContext<TComponent extends ElementType, TOmit extends PropertyKey = never>(
    Component: TComponent,
    part: Part,
    // biome-ignore lint/correctness/noUnusedFunctionParameters: 值仅驱动 TOmit 推导，摘键由类型完成
    omitKeys?: readonly TOmit[],
  ): FunctionComponent<Omit<RelaxClassName<ComponentProps<TComponent>>, TOmit> & VProps> {
    type CompProps = Omit<RelaxClassName<ComponentProps<TComponent>>, TOmit> & VProps
    const StyledPartComponent: FunctionComponent<CompProps> = (props) => {
      const ctx = useStyleContext()
      const [variantProps, classNameStyleProps, restProps] = splitProps(
        props,
        [...recipe.variantKeys] as Array<keyof CompProps>,
        ['className', 'style'] as Array<keyof CompProps>,
      )
      const { className, style } = classNameStyleProps as PartClassName & PartStyle
      const parts =
        ctx?.parts ?? (createStyleContextValue(variantProps, undefined, undefined) as StyleContextValue<TRecipe>).parts
      const partClassName = (parts[part] as (p?: unknown) => string)({
        ...variantProps,
        className: [ctx?.classNames?.[part], className],
      })
      const partStyle = mergePartStyle(ctx?.styles?.[part], style)
      const delegated = restProps as { asChild?: boolean | undefined; children?: ReactNode }
      const resolved = resolveAsChild({
        asChild: delegated.asChild,
        children: delegated.children,
        className: partClassName,
        name: `${contextName}.${part}`,
      })
      return createElement(Component, {
        ...delegateAsChild(Component, restProps, resolved.asChild),
        ...(resolved.className === undefined ? {} : { className: resolved.className }),
        children: resolved.children,
        ...(partStyle ? { style: partStyle } : {}),
      })
    }
    StyledPartComponent.displayName = getComponentName(Component)
    return StyledPartComponent as unknown as FunctionComponent<CompProps>
  }

  return { withRootProvider, withProvider, withContext, useStyleContext, usePartProps }
}
