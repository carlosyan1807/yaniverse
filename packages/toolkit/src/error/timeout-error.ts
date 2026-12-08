/**
 * 操作超时抛出的错误。
 *
 * 继承自 Web 标准 `DOMException`，`name` 固定为 `'TimeoutError'`（`code` 为 `23`），
 * 与 `AbortSignal.timeout()` 等平台 API 抛出的错误形态一致。
 *
 * @remarks
 * 与 {@link AbortError} 共享同一套 `DOMException` 约束：
 * 不做 `DOMException` 存在性兜底；跨序列化边界需显式投影；
 * 平台原生错误跨来源判定用 {@link isDOMExceptionNamed}。
 *
 * @param message - 错误消息，默认 `'操作已超时。'`
 *
 * @example
 * ```ts
 * throw new TimeoutError(`请求超过 ${ms}ms 未响应`)
 * ```
 */
export class TimeoutError extends DOMException {
  constructor(message = '操作已超时。') {
    super(message, 'TimeoutError')
  }
}
