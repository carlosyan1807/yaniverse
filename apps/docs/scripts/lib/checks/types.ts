/** 文档站构建前检查的统一接口：`check-docs.ts` 只负责编排与退出码。 */
export interface DocsCheck {
  name: string
  run(): void | Promise<void>
}
