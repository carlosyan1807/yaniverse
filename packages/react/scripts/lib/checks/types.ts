/** 检查模块统一契约：check.ts 负责编排、捕获错误并设置退出码。 */
export interface Check {
  /** CLI 标识（kebab-case）：`check.ts <id>` 与 package.json 脚本后缀共用 */
  id: string
  /** 简短说明，`--list` 展示 */
  description: string
  /** 是否进入默认门禁集；缺省 true，诊断型检查设 false */
  gate?: boolean
  /** 执行检查；失败直接 throw（message 可多行），不直接设置 process.exitCode */
  run(args: readonly string[]): void | Promise<void>
}

/** 检查参数/用法错误：check.ts 以退出码 2 结束 */
export class CheckUsageError extends Error {}
