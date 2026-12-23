import timestamps from '#/catalog/timestamps.gen.json'

/** 页面 lastUpdated 清单（`generate-timestamps.ts` 生成，构建只读）。 */
export interface TimestampManifest {
  version: number
  pages: Record<string, string>
}

const manifest = timestamps as TimestampManifest

/** 按页面 id（`route.entry.id`）取最后更新时间；没有记录时返回 undefined。 */
export function pageUpdatedAt(pageId: string): Date | undefined {
  const value = manifest.pages[pageId]
  if (!value) return undefined

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? undefined : date
}
