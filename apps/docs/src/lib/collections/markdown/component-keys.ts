/**
 * markdown collection 中组件条目的字段 key 约定。
 *
 * collection 本身只承诺通用的 `Record<string, string>` HTML 映射，不让 env.d.ts
 * 知道组件结构；生成 Markdown fragments 与页面模型读取 HTML 时共用同一批 key。
 */
export function partDescriptionKey(part: string): `parts.${string}.description` {
  return `parts.${part}.description`
}

export function propDescriptionKey(part: string, prop: string): `parts.${string}.props.${string}.description` {
  return `parts.${part}.props.${prop}.description`
}

export function variantDescriptionKey(axis: string): `variants.${string}.description` {
  return `variants.${axis}.description`
}

export function dataAttrDescriptionKey(part: string, index: number): `parts.${string}.dataAttrs.${number}.description` {
  return `parts.${part}.dataAttrs.${index}.description`
}
