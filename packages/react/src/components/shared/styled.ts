import type { ComponentProps, ElementType, FunctionComponent, ReactNode } from 'react'
import { createElement } from 'react'

import type { RecipeFn, RecipeVariantProps } from '@yaniverse/design/recipes'

import { splitProps } from '#/utils/split-props.ts'

import { delegateAsChild, resolveAsChild } from './as-child.ts'
import type { PartClassName, RelaxClassName } from './styled-common.ts'
import { getComponentName } from './styled-common.ts'

/** 从 recipe 推导出的带样式组件类型 */
type StyledComponent<T extends ElementType, TRecipe extends RecipeFn> = FunctionComponent<
  RelaxClassName<ComponentProps<T>> & RecipeVariantProps<TRecipe>
>

/**
 * 将单节点原语组件与 recipe 函数绑定，生成带样式的组件。
 *
 * 与 {@link ./create-style-context.ts 的 `createStyleContext`} 同一机制的两个形态：
 * 本文件**单节点**（产物即 React 组件），`createStyleContext` **多 part**
 * （产出 withProvider/withContext/withRootProvider + StyleContext）。
 *
 * 从 props 中分离出变体属性和 className，调用 recipe 函数生成合并后的 className，
 * 再传递给原语组件渲染。类型层从 `recipe.variantKeys` 与 `Parameters<recipe>[0]` 自动
 * 推导出真实 Variant Props。
 *
 * **类型提示**：消费侧统一用 `ComponentProps<typeof styled(...)>` 反推公共面
 * （`interface XxxProps extends ComponentProps<typeof Xxx> {}`），推导面含宿主
 * 完整 props（含 PolymorphicProps 的 asChild）与 recipe 轴，emit 时引用式写型，
 * 不会把 recipe 函数或 zag 内部类型泄漏进 d.ts。
 *
 * @template TComponent - 原语组件类型
 * @template TRecipe - recipe 函数类型（任意带 variantKeys 的函数）
 * @param Component - 原语组件（如 ark.button）
 * @param recipe - 样式生成函数（如 buttonRecipe）
 * @returns 带样式的组件
 * @example
 * ```ts
 * const ButtonPrimitive = styled(ark.button, buttonRecipe)
 * ```
 */
export function styled<TComponent extends ElementType, TRecipe extends RecipeFn>(
  Component: TComponent,
  recipe: TRecipe,
): StyledComponent<TComponent, TRecipe> {
  type CompProps = RelaxClassName<ComponentProps<TComponent>> & RecipeVariantProps<TRecipe>
  const StyledComponent: FunctionComponent<CompProps> = (props) => {
    const [variantProps, classNameProps, restProps] = splitProps(
      props,
      [...recipe.variantKeys] as Array<keyof CompProps>,
      ['className'] as Array<keyof CompProps>,
    )
    const { className } = classNameProps as PartClassName
    const classNameMerged = recipe({
      ...variantProps,
      className,
    }) as string
    const delegated = restProps as { asChild?: boolean | undefined; children?: ReactNode }
    const resolved = resolveAsChild({
      asChild: delegated.asChild,
      children: delegated.children,
      className: classNameMerged,
      name: getComponentName(Component),
    })
    return createElement(Component, {
      ...delegateAsChild(Component, restProps, resolved.asChild),
      ...(resolved.className === undefined ? {} : { className: resolved.className }),
      children: resolved.children,
    })
  }
  StyledComponent.displayName = getComponentName(Component)
  return StyledComponent as unknown as StyledComponent<TComponent, TRecipe>
}
