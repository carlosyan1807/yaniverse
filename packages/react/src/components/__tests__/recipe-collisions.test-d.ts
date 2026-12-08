/**
 * 冲突键 + 推导面活性 type-test（tsc --noEmit 裁决，vitest 不收集）。
 *
 * 防线背景：withContext 第三参 omitKeys（如 `['size'] as const`）把 Ark 原生同名键
 * 从推导面 Omit 掉、让 recipe 轴接管。TS 对普通 interface extends 的交叉冲突静默坍缩，
 * 若 omitKeys 丢失，`size` 会坍成 `number & ('sm'|'md'|'lg')` = never（消费侧无报错），
 * 所以这里把每件冲突的推导面单独断言死。
 *
 * asChild / PolymorphicProps：原子化组件库核心能力（ark v6 起改名为 render），
 * 生成模板与手写件统一走推导面后由这里保活。
 */

import type { ItemTriggerProps } from '#/components/ui/accordion/primitives.ts'
import type { TitleProps } from '#/components/ui/callout/primitives.ts'
import type { InputProps as ComboboxInputProps } from '#/components/ui/combobox/primitives.ts'
import type { InputProps } from '#/components/ui/input/primitives.ts'
import type { InputProps as ListboxInputProps } from '#/components/ui/listbox/primitives.ts'
import type { InputProps as NumberInputProps } from '#/components/ui/number-input/primitives.ts'
import type { InputProps as PasswordInputProps } from '#/components/ui/password-input/primitives.ts'
import type { NodeRenameInputProps } from '#/components/ui/tree-view/primitives.ts'

type Equals<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

type SizeAxis = 'sm' | 'md' | 'lg'

type Assert<T extends true> = T

/** 冲突键防线：resolution: 'recipe' 后 size 必须是 recipe 轴（any 污染会假绿，Equals 可挡） */
type AssertSizeIsRecipeAxis<TProps extends { size?: unknown }> = Equals<NonNullable<TProps['size']>, SizeAxis>

/** asChild / PolymorphicProps 通道活性（推导交叉不得把通道挤掉） */
type AssertAsChildAlive<TProps extends { asChild?: unknown }> = 'asChild' extends keyof TProps ? true : false

/** 推导面非退化：原生宿主属性仍在（推导面没坍缩成纯轴+通道的裸面） */
type AssertNativePropsAlive<TProps> = 'value' extends keyof TProps ? true : false

type _InputSizeIsRecipeAxis = Assert<AssertSizeIsRecipeAxis<InputProps>>
type _ComboboxInputSizeIsRecipeAxis = Assert<AssertSizeIsRecipeAxis<ComboboxInputProps>>
type _ListboxInputSizeIsRecipeAxis = Assert<AssertSizeIsRecipeAxis<ListboxInputProps>>
type _NumberInputSizeIsRecipeAxis = Assert<AssertSizeIsRecipeAxis<NumberInputProps>>
type _PasswordInputSizeIsRecipeAxis = Assert<AssertSizeIsRecipeAxis<PasswordInputProps>>
type _TreeViewNodeRenameInputSizeIsRecipeAxis = Assert<AssertSizeIsRecipeAxis<NodeRenameInputProps>>

type _InputAsChildAlive = Assert<AssertAsChildAlive<InputProps>>
type _AccordionItemTriggerAsChildAlive = Assert<AssertAsChildAlive<ItemTriggerProps>>
type _CalloutTitleAsChildAlive = Assert<AssertAsChildAlive<TitleProps>>

type _InputNativePropsAlive = Assert<AssertNativePropsAlive<InputProps>>
