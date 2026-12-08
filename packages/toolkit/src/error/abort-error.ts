/**
 * 操作被中止（`AbortSignal` 取消）时抛出的错误。
 *
 * 继承自 Web 标准 `DOMException`，`name` 固定为 `'AbortError'`（`code` 为 `20`），
 * 与 `AbortSignal` / `AbortController` / `fetch` 等平台 API 抛出的错误形态一致：
 * 既有的 `err instanceof DOMException && err.name === 'AbortError'` 判断保持成立。
 *
 * @remarks
 * - `DOMException` 是 WHATWG 标准内置对象（Node 17+ / 浏览器 / Deno / Bun / Workers 均提供），
 *   本包按该运行时基线直接继承，不做存在性兜底。
 * - `name` / `message` 不是可枚举自有属性：`JSON.stringify` 或跨 RPC 边界会丢失，
 *   进程间传递需显式投影（不要把错误类实例直接序列化）。
 * - 平台原生抛出的 `AbortError` 是 `DOMException` 而非本类实例，跨来源判定请用
 *   {@link isDOMExceptionNamed}。
 *
 * @param message - 错误消息，默认 `'操作已被中止。'`
 *
 * @example
 * ```ts
 * throw new AbortError('用户取消了上传')
 *
 * if (error instanceof AbortError) return // 主动取消，静默处理
 * ```
 */
export class AbortError extends DOMException {
  constructor(message = '操作已被中止。') {
    super(message, 'AbortError')
  }
}
