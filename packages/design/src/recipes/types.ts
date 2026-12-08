/**
 * recipe 相关推导类型（tv 形状的 owner 侧定义；react 经桶导入）。
 *
 * 不直接依赖 `tailwind-variants`，所有类型从 recipe 函数签名与 `variantKeys`
 * 字段反推，让消费侧保持与底层样式库解耦。
 *
 * `tailwind-variants` 实际定义（`Omit<Parameters<Component>[0], 'class' | 'className'>`）
 * 与此处推导在语义上一致：`variantKeys` 决定允许的字段，`Parameters[0]` 决定字段类型。
 */

/** 兜底类型：当 recipe 不提供 variantKeys 时退化为宽松键值对 */
export type VariantProps = Record<string, unknown>

/**
 * recipe 函数的最小契约：可调用 + 含 variantKeys 静态字段
 * （维度名内联，不另立 interface——唯一消费者即本契约）。
 */
// `unknown[]` 在 strictFunctionTypes 下方法位双变失效导致全仓 RecipeFn 拒收（886 错），any 保持可赋值。
// biome-ignore lint/suspicious/noExplicitAny: tv recipe 签名 `(props?: TVProps) => …` 对 rest 逆变接受 any
export type RecipeFn = ((...args: any[]) => unknown) & {
  /** 列出允许的 variant 维度名 */
  readonly variantKeys: ReadonlyArray<PropertyKey>
  /** tv 的 slots 配置对象（单节点 recipe 为 undefined）；createPartAttrs 借此推导 part 列表 */
  // 必选 + undefined 联合：tv 单节点 recipe 的 slots 类型即为 `slots: undefined`，
  // exactOptionalPropertyTypes 下 optional 写法会拒绝显式 undefined
  readonly slots: Record<string, unknown> | undefined
}

/**
 * 从 recipe 重构 VariantProps（含键名与值联合，不含 class/className）。
 *
 * 键集改从 `variantKeys`（extend 正确的那条）而非 `keyof variants`；
 * `variants` 只做值查。不走 Parameters（调用签名 props）：tv 的 ClassProp
 * 是判别式 union（class XOR className），签名 props 实为分布 union
 * （X & A | X & B，显示折叠成单交叉）——任何 mapped/Pick 对 union 逐成员
 * 分布产出同构 union，污染下游 spread（exactOptional TS2375）；
 * UnionToIntersection 在泛型域内延迟求值退化为 never，不可用。
 * 产出恒单对象（同态 mapped）：`interface X extends` 合法；
 * boolean variant（键 'true'/'false'）对齐 tv VariantValue 的 StringToBoolean
 * 语义出 boolean。无轴 recipe（variantKeys 空）得 `Record<never,never>`
 * （`keyof` 为 never，无索引签名；空壳 recipe 在打磨出 variants 前类型自动收紧，primitives 零改）。
 */
export type RecipeVariantProps<TRecipe extends RecipeFn> = TRecipe extends RecipeFn & {
  readonly variants: infer V
  readonly variantKeys: ReadonlyArray<infer Key>
}
  ? [Key] extends [never]
    ? Record<never, never>
    : {
        [P in Key as P extends PropertyKey ? P : never]?:
          | (P extends keyof V ? (keyof V[P] extends 'true' | 'false' ? boolean : keyof V[P]) : never)
          | undefined
      }
  : VariantProps

/** recipe 返回值类型——多 part recipe 调用后得到的 part map */
export type RecipePartMap<TRecipe extends RecipeFn> = ReturnType<TRecipe>

/**
 * recipe 的部件名联合：多 slot recipe 排除 tv 类型层注入的 'base'（TVBaseName）；
 * 单节点 recipe（调用返回 className 字符串）固定 'root'。
 *
 * 从具体 recipe 函数签名 infer 返回类型，不依赖 `ReturnType` 标准库（其约束含 any）。
 */
export type RecipeParts<TRecipe> = TRecipe extends (...args: infer _Args) => infer R
  ? R extends string
    ? 'root'
    : Exclude<keyof R, 'base'>
  : never
