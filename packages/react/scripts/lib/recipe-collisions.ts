import { detectArkPartProps } from './ark-dts.ts'

/**
 * recipe 轴与宿主 props 同名冲突的集中策略：键为 recipe variant key。
 * 仅登记已确认安全、可由 recipe 轴覆盖的宿主属性；其余冲突一律红灯，要求改轴名或评审后加入。
 */
export const RECIPE_COLLISION_POLICY: Readonly<Record<string, string>> = {
  size: 'HTML 表单 size 是表现层属性（number），宽度由 width 控制，machine 不消费',
}

export interface PartCollision {
  /** Ark 命名空间导出名（part alias），如 Input / NodeRenameInput */
  part: string
  keys: string[]
}

export interface RecipeCollisionReport {
  /** 集中策略放行：recipe 胜出，生成器织入 omitKeys */
  allowed: PartCollision[]
  /** 不在集中策略内的冲突：生成/检查红灯，须改 recipe 轴名或评审后加入策略 */
  blocked: PartCollision[]
}

/**
 * 从 recipe variant keys 与 Ark 组件宿主 props 的静态类型自动发现冲突键。
 * 生成器与 `check-recipe-collisions` 共用这一份探测，结果按 part alias 归组。
 */
export function detectRecipeCollisions(
  arkDist: string,
  component: string,
  variantKeys: readonly string[],
): RecipeCollisionReport {
  const propsByPart = detectArkPartProps(arkDist, component)
  const allowed: PartCollision[] = []
  const blocked: PartCollision[] = []
  // HiddenInput / HiddenSelect / ItemHiddenInput 不进 recipe 包装面，不参与冲突判定
  const hiddenPartPattern = /Hidden(?:Input|Select)$/
  for (const [part, props] of propsByPart) {
    if (hiddenPartPattern.test(part)) continue
    const keys = variantKeys.filter((key) => props.has(key)).sort()
    if (keys.length === 0) continue
    const allowedKeys = keys.filter((key) => Object.hasOwn(RECIPE_COLLISION_POLICY, key))
    const blockedKeys = keys.filter((key) => !Object.hasOwn(RECIPE_COLLISION_POLICY, key))
    if (allowedKeys.length > 0) allowed.push({ part, keys: allowedKeys })
    if (blockedKeys.length > 0) blocked.push({ part, keys: blockedKeys })
  }
  return { allowed, blocked }
}
