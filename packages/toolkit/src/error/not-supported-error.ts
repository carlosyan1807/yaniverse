/**
 * 当前环境不支持所请求的能力时抛出的错误。
 *
 * 继承自 Web 标准 `DOMException`，`name` 固定为 `'NotSupportedError'`（`code` 为 `9`）。
 *
 * @remarks
 * 与 {@link AbortError} 共享同一套 `DOMException` 约束：
 * 不做 `DOMException` 存在性兜底；跨序列化边界需显式投影；
 * 平台原生错误跨来源判定用 {@link isDOMExceptionNamed}。
 *
 * @param message - 错误消息，默认 `'当前环境不支持该操作。'`
 *
 * @example
 * ```ts
 * if (!getWindow()?.matchMedia) throw new NotSupportedError('缺少 matchMedia 支持')
 * ```
 */
export class NotSupportedError extends DOMException {
  constructor(message = '当前环境不支持该操作。') {
    super(message, 'NotSupportedError')
  }
}
