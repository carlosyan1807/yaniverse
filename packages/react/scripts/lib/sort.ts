/** 生成器导出排序契约：与 biome organizeImports 的大小写不敏感字母序一致。 */

export const byName = (a: { name: string }, b: { name: string }) => {
  const an = a.name.toLowerCase()
  const bn = b.name.toLowerCase()
  return an < bn ? -1 : an > bn ? 1 : 0
}
