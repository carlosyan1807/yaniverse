import { entries } from '@yaniverse/toolkit/object'

/** 各分组键数组：每组键名必须是 `keyof T`（字面量补全与打错即错的来源） */
type PropKeyGroups<T extends object> = ReadonlyArray<ReadonlyArray<keyof T>>

/**
+ * 各分组子集（与组数一一对应）。
+ * 用 `Pick` 而非手写 `{ [Q in keyof T as …] }` 映射：`Pick` 是同态映射，
+ * 保留 `?`/`readonly` 修饰符；带 `as` 重映射的非同态映射会丢修饰符。
 */
type SplitPropsGroups<T extends object, TGroups extends PropKeyGroups<T>> = {
  [I in keyof TGroups]: Pick<T, TGroups[I][number]>
}

/**
+ * 未被分组的剩余属性。`& keyof T` 防卫多余（约束已保证 `keyof T`），
+ * 与裸 `Omit<T, TGroups[number][number]>` 等价，留裸写法。
 */
type SplitPropsRest<T extends object, TGroups extends PropKeyGroups<T>> = Omit<T, TGroups[number][number]>

/** SplitProps 函数的返回结果类型，包含所有分组和剩余属性 */
type SplitPropsResult<T extends object, TGroups extends PropKeyGroups<T>> = [
  ...SplitPropsGroups<T, TGroups>,
  SplitPropsRest<T, TGroups>,
]

/**
 * 拆分 props 对象，按任意数量的键集合将属性分组，同时保留未匹配的属性。
 *
 * - 实现方式为单次遍历，避免了多次处理和属性删除操作。
 * - 若同一个 key 出现在多个分组中，以最先出现的分组为准。
 *
 * @template T - 输入的 props 对象类型
 * @template TGroups - 键集合的只读数组类型
 * @param props - 需要拆分的 props 对象
 * @param keys - 包含多组键名的数组
 * @returns 包含所有分组和剩余属性的元组
 * @example
 * ```ts
 * const [styles, events, variants, others] = splitProps(
 *   { className: 'btn', onClick: () => {}, variant: 'primary', id: 'my-btn' },
 *   ['className'],
 *   ['onClick'],
 *   ['variant']
 * );
 * ```
 */
export function splitProps<T extends object, const TGroups extends PropKeyGroups<T>>(
  props: T,
  ...keys: TGroups
): SplitPropsResult<T, TGroups> {
  const groups: Partial<T>[] = keys.map(() => ({}))
  const rest: Partial<T> = {}
  const groupLookup: Record<PropertyKey, number> = Object.create(null)

  for (const [index, group] of keys.entries()) {
    for (const key of group) {
      if (!(key in groupLookup)) {
        groupLookup[key] = index
      }
    }
  }

  for (const [key, value] of entries(props)) {
    const groupIndex = groupLookup[key]
    // biome-ignore lint/style/noNonNullAssertion: groupLookup 中的索引均由 keys.entries() 生成，不会越界。
    const target = groupIndex === undefined ? rest : groups[groupIndex]!
    target[key] = value
  }

  return [...groups, rest] as unknown as SplitPropsResult<T, TGroups>
}
