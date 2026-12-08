/** 命名转换与排序契约（gen-primitives 及其 lib 模块共用）。 */

export const kebabToPascal = (s: string) =>
  s
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join('')
export const kebabToCamel = (s: string) => s.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase())
export const camelToKebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

// biome organizeImports 按大小写不敏感字母序排列导出项，生成器必须产出一致形态
export const byName = (a: { name: string }, b: { name: string }) => {
  const an = a.name.toLowerCase()
  const bn = b.name.toLowerCase()
  return an < bn ? -1 : an > bn ? 1 : 0
}
